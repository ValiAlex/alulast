import formsJson from '@/content/forms.json';

type FieldDef = { name: string; label: string; type: string };
type FormDef = { name: string; page: string; fields: FieldDef[] };

const forms = formsJson as Record<string, FormDef>;

export type FormKind = 'newsletter' | 'careers' | 'dealer' | 'contact';
export type Row = { label: string; value: string };

export function getForm(postId: string, formId: string): FormDef | undefined {
  return forms[`${postId}:${formId}`];
}

export function formKind(form: FormDef): FormKind {
  if (form.fields.length === 1 && form.fields[0].type === 'email') return 'newsletter';
  if (form.fields.some((f) => f.type === 'file')) return 'careers';
  if (/dealer|detaillant/.test(form.page)) return 'dealer';
  return 'contact';
}

/**
 * Pairs submitted values with their labels in field order. Several fields on the original
 * site share a name (e.g. two `form_fields[email]`), so values are consumed in DOM order.
 */
export function collectRows(form: FormDef, data: FormData) {
  const queues = new Map<string, FormDataEntryValue[]>();
  const take = (name: string) => {
    if (!queues.has(name)) queues.set(name, data.getAll(name));
    return queues.get(name)!.shift();
  };

  const rows: Row[] = [];
  const files: File[] = [];
  let replyTo: string | undefined;

  for (const field of form.fields) {
    if (field.type === 'file') {
      const file = take(field.name) ?? take(`${field.name}[]`);
      if (file instanceof File && file.size > 0) files.push(file);
      rows.push({ label: field.label, value: file instanceof File && file.size > 0 ? file.name : '' });
      continue;
    }
    if (field.type === 'checkbox') {
      rows.push({ label: field.label, value: data.getAll(`${field.name}[]`).map(String).join(', ') });
      continue;
    }
    const value = String(take(field.name) ?? '').trim();
    if (field.type === 'email' && value && !replyTo) replyTo = value;
    rows.push({ label: field.label.replace(/\*$/, ''), value });
  }
  return { rows, files, replyTo };
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function renderEmail(title: string, rows: Row[], meta: Row[]) {
  const tr = ({ label, value }: Row) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#555;white-space:nowrap;vertical-align:top"><strong>${escape(label)}</strong></td>` +
    `<td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${escape(value || '—')}</td></tr>`;
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">` +
    `<h2 style="margin:0 0 16px">${escape(title)}</h2>` +
    `<table style="border-collapse:collapse;width:100%;max-width:640px">${rows.map(tr).join('')}</table>` +
    `<p style="margin-top:24px;color:#888;font-size:12px">${meta.map((m) => `${escape(m.label)}: ${escape(m.value)}`).join('<br>')}</p>` +
    `</div>`;
  const text = [title, '', ...rows.map((r) => `${r.label}: ${r.value || '—'}`), '', ...meta.map((m) => `${m.label}: ${m.value}`)].join('\n');
  return { html, text };
}
