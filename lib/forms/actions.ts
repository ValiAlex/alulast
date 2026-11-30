'use server';

import en from '@/content/dictionaries/en';
import { getDictionary } from '@/content/dictionaries';
import { addSubscriber, sendSubmission, type EmailRow, type Inbox } from '@/lib/email';
import { locales, type Locale } from '@/lib/i18n';
import { HONEYPOT, formFields, type FieldDef, type FormKind, type FormState } from './definitions';
import { validate, type Submission } from './validate';

const readLocale = (data: FormData): Locale => {
  const value = data.get('locale');
  return locales.includes(value as Locale) ? (value as Locale) : 'en';
};

/** Email rows labelled in English, for the team. */
function rows(fields: readonly FieldDef[], labels: Record<string, string>, { values, files }: Submission): EmailRow[] {
  return fields.map((field) => {
    const value = field.type === 'file' ? files[field.name]?.name : values[field.name];
    return { label: labels[field.name] ?? field.name, value: Array.isArray(value) ? value.join(', ') : (value ?? '') };
  });
}

type Options = {
  kind: FormKind;
  inbox: Inbox;
  subject: (data: FormData) => string;
  labels: Record<string, string>;
};

async function handle({ kind, inbox, subject, labels }: Options, data: FormData): Promise<FormState> {
  const locale = readLocale(data);
  const t = getDictionary(locale).forms;

  // Bots fill every field; quietly accept and drop the submission.
  if (data.get(HONEYPOT)) return { status: 'success', message: t.success };

  const fields = formFields[kind];
  const submission = validate(fields, data, t);
  if (Object.keys(submission.errors).length) {
    return { status: 'error', message: t.invalid, errors: submission.errors, values: submission.values };
  }

  const email = String(submission.values.email ?? '');
  try {
    if (kind === 'newsletter') await addSubscriber(email);
    await sendSubmission({
      inbox,
      subject: subject(data),
      replyTo: email || undefined,
      attachments: Object.values(submission.files),
      rows: [
        ...rows(fields, labels, submission),
        { label: 'Page', value: String(data.get('page') ?? '') },
        { label: 'Language', value: locale.toUpperCase() },
      ],
    });
  } catch (error) {
    console.error(`[forms:${kind}] submission failed`, error);
    return { status: 'error', message: t.error, values: submission.values };
  }

  return { status: 'success', message: kind === 'newsletter' ? getDictionary(locale).newsletter.success : t.success };
}

export async function submitDealer(_: FormState, data: FormData) {
  return handle(
    { kind: 'dealer', inbox: 'dealers', subject: () => 'New dealer application', labels: en.forms.dealer },
    data,
  );
}

export async function submitApplication(_: FormState, data: FormData) {
  return handle(
    {
      kind: 'application',
      inbox: 'careers',
      subject: (d) => `New job application – ${String(d.get('position') ?? '').trim() || 'spontaneous'}`,
      labels: en.forms.application,
    },
    data,
  );
}

export async function submitContact(_: FormState, data: FormData) {
  const sales = data.get('topic') === 'sales';
  return handle(
    {
      kind: 'contact',
      inbox: 'general',
      subject: () => (sales ? 'New sales inquiry' : 'New contact request'),
      labels: en.forms.contact,
    },
    data,
  );
}

export async function submitNewsletter(_: FormState, data: FormData) {
  return handle(
    { kind: 'newsletter', inbox: 'general', subject: () => 'New newsletter subscriber', labels: { email: 'Email' } },
    data,
  );
}
