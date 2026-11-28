import { Resend } from 'resend';
import { collectRows, formKind, getForm, renderEmail, type FormKind } from '@/lib/forms';

// Elementor Pro forms post here (same contract as WordPress' admin-ajax.php), so the
// original front-end validation, spinner and success/error messages keep working.

const MAX_ATTACHMENTS_BYTES = 10 * 1024 * 1024;

const MESSAGES = {
  en: { success: 'Your submission was successful.', error: 'An error occurred.', email: 'Please enter a valid email address.', size: 'The file is too large.' },
  fr: { success: 'Votre envoi a réussi.', error: 'Une erreur s’est produite.', email: 'Veuillez saisir une adresse e-mail valide.', size: 'Le fichier est trop volumineux.' },
};

const SUBJECTS: Record<FormKind, string> = {
  newsletter: 'New newsletter subscriber',
  careers: 'New job application',
  dealer: 'New dealer application',
  contact: 'New contact request',
};

const reply = (success: boolean, message: string, errors: Record<string, string> = {}) =>
  Response.json({ success, data: success ? { message, data: [] } : { message, errors, data: [] } });

const recipients = (kind: FormKind) => {
  const specific = { careers: process.env.RESEND_TO_CAREERS, dealer: process.env.RESEND_TO_DEALERS }[kind as string];
  return (specific || process.env.RESEND_TO || '').split(',').map((s) => s.trim()).filter(Boolean);
};

export async function POST(request: Request) {
  const data = await request.formData();
  if (data.get('action') !== 'elementor_pro_forms_send_form') return new Response('0', { status: 400 });

  const referrer = String(data.get('referrer') ?? '');
  const t = /\/fr(\/|$)/.test(new URL(referrer || 'http://x/', 'http://x').pathname) ? MESSAGES.fr : MESSAGES.en;

  const form = getForm(String(data.get('post_id')), String(data.get('form_id')));
  if (!form) return reply(false, t.error);

  const kind = formKind(form);
  const { rows, files, replyTo } = collectRows(form, data);

  if (!replyTo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) return reply(false, t.email, { email: t.email });
  if (files.reduce((n, f) => n + f.size, 0) > MAX_ATTACHMENTS_BYTES) return reply(false, t.size);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = recipients(kind);
  if (!apiKey || !from || !to.length) {
    console.error('[forms] RESEND_API_KEY, RESEND_FROM and RESEND_TO must be set');
    return reply(false, t.error);
  }
  const resend = new Resend(apiKey);

  try {
    if (kind === 'newsletter' && process.env.RESEND_SEGMENT_ID) {
      const { error } = await resend.contacts.create({
        email: replyTo,
        unsubscribed: false,
        segments: [{ id: process.env.RESEND_SEGMENT_ID }],
      });
      // Re-subscribing an existing contact is not an error for the visitor.
      if (error && !/already exists/i.test(error.message)) throw new Error(error.message);
    }

    const page = String(data.get('referer_title') ?? '');
    const { html, text } = renderEmail(SUBJECTS[kind], rows, [
      { label: 'Page', value: page },
      { label: 'URL', value: referrer },
      { label: 'Submitted', value: new Date().toISOString() },
    ]);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo,
      subject: `${SUBJECTS[kind]} – ${page || 'alulast.com'}`,
      html,
      text,
      attachments: await Promise.all(
        files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) })),
      ),
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('[forms] send failed', err);
    return reply(false, t.error);
  }

  return reply(true, t.success);
}
