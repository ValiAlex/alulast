import type { Dictionary } from '@/content/dictionaries';
import { ACCEPTED_FILE_EXTENSIONS, MAX_FILE_BYTES, type FieldDef } from './definitions';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_TEXT = 5000;

export type Submission = {
  values: Record<string, string | string[]>;
  files: Record<string, File>;
  errors: Record<string, string>;
};

const isUrl = (value: string) => {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return url.hostname.includes('.');
  } catch {
    return false;
  }
};

export function validate(fields: readonly FieldDef[], data: FormData, t: Dictionary['forms']): Submission {
  const values: Submission['values'] = {};
  const files: Submission['files'] = {};
  const errors: Submission['errors'] = {};

  for (const field of fields) {
    if (field.type === 'file') {
      const file = data.get(field.name);
      const present = file instanceof File && file.size > 0;
      if (!present) {
        if (field.required) errors[field.name] = t.fieldRequired;
      } else if (file.size > MAX_FILE_BYTES) errors[field.name] = t.fileTooLarge;
      else if (!ACCEPTED_FILE_EXTENSIONS.test(file.name)) errors[field.name] = t.fileType;
      else files[field.name] = file;
      continue;
    }

    if (field.type === 'checkboxes') {
      const allowed = new Set<string>(field.options ?? []);
      values[field.name] = data
        .getAll(field.name)
        .map(String)
        .filter((v) => allowed.has(v));
      continue;
    }

    const value = String(data.get(field.name) ?? '')
      .trim()
      .slice(0, MAX_TEXT);
    values[field.name] = value;
    if (!value) {
      if (field.required) errors[field.name] = t.fieldRequired;
    } else if (field.type === 'email' && !EMAIL.test(value)) errors[field.name] = t.invalidEmail;
    else if (field.type === 'url' && !isUrl(value)) errors[field.name] = t.invalidUrl;
  }

  return { values, files, errors };
}
