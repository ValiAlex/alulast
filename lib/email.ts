import 'server-only';
import { Resend } from 'resend';

export type EmailRow = { label: string; value: string };
export type Inbox = 'general' | 'careers' | 'dealers';

function client() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not set');
  return new Resend(apiKey);
}

function recipients(inbox: Inbox): string[] {
  const specific = {
    general: undefined,
    careers: process.env.RESEND_TO_CAREERS,
    dealers: process.env.RESEND_TO_DEALERS,
  }[inbox];
  const list = (specific || process.env.RESEND_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!list.length) throw new Error('RESEND_TO is not set');
  return list;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function render(title: string, rows: EmailRow[]) {
  const tr = ({ label, value }: EmailRow) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#555;white-space:nowrap;vertical-align:top"><strong>${escapeHtml(label)}</strong></td>` +
    `<td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value || '—')}</td></tr>`;
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">` +
    `<h2 style="margin:0 0 16px">${escapeHtml(title)}</h2>` +
    `<table style="border-collapse:collapse;width:100%;max-width:640px">${rows.map(tr).join('')}</table></div>`;
  const text = [title, '', ...rows.map((r) => `${r.label}: ${r.value || '—'}`)].join('\n');
  return { html, text };
}

/** Sends a form submission to the team's inbox. */
export async function sendSubmission(input: {
  inbox: Inbox;
  subject: string;
  rows: EmailRow[];
  replyTo?: string;
  attachments?: File[];
}) {
  const from = process.env.RESEND_FROM;
  if (!from) throw new Error('RESEND_FROM is not set');

  const { html, text } = render(input.subject, input.rows);
  const { error } = await client().emails.send({
    from,
    to: recipients(input.inbox),
    replyTo: input.replyTo,
    subject: input.subject,
    html,
    text,
    attachments: await Promise.all(
      (input.attachments ?? []).map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      })),
    ),
  });
  if (error) throw new Error(error.message);
}

/** Adds a newsletter subscriber to the Resend segment, if one is configured. */
export async function addSubscriber(email: string) {
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (!segmentId) return;
  const { error } = await client().contacts.create({ email, unsubscribed: false, segments: [{ id: segmentId }] });
  // Signing up twice is not an error for the visitor.
  if (error && !/already exists/i.test(error.message)) throw new Error(error.message);
}
