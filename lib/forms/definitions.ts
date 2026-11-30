/**
 * Form fields, shared by the client (rendering, native validation) and the server
 * (validation, email). Field names double as keys of the matching `forms.*` dictionary entry.
 */
export type FieldType = 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'file' | 'checkboxes';

export type FieldDef = {
  name: string;
  type: FieldType;
  required?: boolean;
  autoComplete?: string;
  options?: readonly string[];
  /** Spans both columns of the form grid. */
  wide?: boolean;
};

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_FILES =
  '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
export const ACCEPTED_FILE_EXTENSIONS = /\.(pdf|docx?)$/i;

export const formFields = {
  dealer: [
    { name: 'owner', type: 'text', autoComplete: 'name' },
    { name: 'businessName', type: 'text', required: true, autoComplete: 'organization' },
    { name: 'address', type: 'text', autoComplete: 'street-address' },
    { name: 'phone', type: 'tel', required: true, autoComplete: 'tel' },
    { name: 'contactName', type: 'text', autoComplete: 'name' },
    { name: 'email', type: 'email', required: true, autoComplete: 'email' },
    { name: 'website', type: 'url', autoComplete: 'url' },
    { name: 'products', type: 'checkboxes', options: ['SL550', 'SL400', 'SL300', 'SL100'] },
  ],
  application: [
    { name: 'firstName', type: 'text', required: true, autoComplete: 'given-name' },
    { name: 'lastName', type: 'text', required: true, autoComplete: 'family-name' },
    { name: 'email', type: 'email', required: true, autoComplete: 'email' },
    { name: 'phone', type: 'tel', autoComplete: 'tel' },
    { name: 'position', type: 'text', required: true },
    { name: 'resume', type: 'file', required: true },
    { name: 'message', type: 'textarea', wide: true },
  ],
  contact: [
    { name: 'company', type: 'text', autoComplete: 'organization' },
    { name: 'name', type: 'text', required: true, autoComplete: 'name' },
    { name: 'email', type: 'email', required: true, autoComplete: 'email' },
    { name: 'phone', type: 'tel', required: true, autoComplete: 'tel' },
    { name: 'message', type: 'textarea', wide: true },
  ],
  newsletter: [{ name: 'email', type: 'email', required: true, autoComplete: 'email' }],
} as const satisfies Record<string, readonly FieldDef[]>;

export type FormKind = keyof typeof formFields;

/** Hidden anti-spam field: people never see it, bots tend to fill it in. */
export const HONEYPOT = 'company_fax';

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  errors?: Record<string, string>;
  /** Submitted values, so the form keeps them after a failed submission. */
  values?: Record<string, string | string[]>;
};

export const initialFormState: FormState = { status: 'idle' };
