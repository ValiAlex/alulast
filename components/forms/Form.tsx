'use client';

import { useActionState, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/Button';
import type { Dictionary } from '@/content/dictionaries';
import { submitApplication, submitContact, submitDealer } from '@/lib/forms/actions';
import {
  ACCEPTED_FILES,
  HONEYPOT,
  formFields,
  initialFormState,
  type FieldDef,
  type FormState,
} from '@/lib/forms/definitions';
import type { Locale } from '@/lib/i18n';
import styles from './Form.module.css';

const actions = {
  dealer: submitDealer,
  application: submitApplication,
  contact: submitContact,
};

type Props = {
  kind: keyof typeof actions;
  locale: Locale;
  t: Dictionary['forms'];
  /** Field labels, keyed by field name. */
  labels: Record<string, string>;
  /** Placeholder overrides (defaults to the label). */
  placeholders?: Record<string, string>;
  /** Pre-filled values, e.g. the job title on a job posting. */
  defaults?: Record<string, string>;
  /** Extra values sent with the form (e.g. which contact topic). */
  hidden?: Record<string, string>;
  submitLabel: string;
  tone?: 'light' | 'dark';
};

export function Form({ kind, locale, t, labels, placeholders, defaults, hidden, submitLabel, tone = 'light' }: Props) {
  const [state, action, pending] = useActionState(actions[kind], initialFormState);
  const id = useId();

  return (
    <form action={action} className={styles.form} data-tone={tone}>
      <input type="hidden" name="locale" value={locale} />
      {Object.entries(hidden ?? {}).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <div className={styles.honeypot} aria-hidden="true">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.grid}>
        {formFields[kind].map((field) => (
          <Field
            key={field.name}
            id={`${id}-${field.name}`}
            field={field}
            label={labels[field.name] ?? field.name}
            placeholder={placeholders?.[field.name]}
            value={state.values?.[field.name] ?? defaults?.[field.name]}
            error={state.errors?.[field.name]}
            fileLabels={t}
          />
        ))}
      </div>

      <div className={styles.footer}>
        <button type="submit" className={buttonClass(tone === 'dark' ? 'light' : 'dark')} disabled={pending}>
          {pending ? t.sending : submitLabel}
        </button>
        <Status state={state} />
      </div>
    </form>
  );
}

export function Status({ state }: { state: FormState }) {
  return (
    <p role="status" aria-live="polite" className={styles.status} data-status={state.status}>
      {state.status !== 'idle' && state.message}
    </p>
  );
}

type FieldProps = {
  id: string;
  field: FieldDef;
  label: string;
  placeholder?: string;
  value?: string | string[];
  error?: string;
  fileLabels: { chooseFile: string; noFile: string };
};

function Field({ id, field, label, placeholder, value, error, fileLabels }: FieldProps) {
  const required = Boolean(field.required);
  const marked = `${label}${required ? '*' : ''}`;
  const errorId = `${id}-error`;
  const a11y = {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  } as const;
  const errorText = error && (
    <span id={errorId} className={styles.error}>
      {error}
    </span>
  );

  if (field.type === 'checkboxes') {
    const checked = new Set(Array.isArray(value) ? value : []);
    return (
      <fieldset className={styles.choices}>
        <legend className={styles.legend}>{label}</legend>
        <div className={styles.options}>
          {field.options?.map((option) => (
            <label key={option} className={styles.option}>
              <input type="checkbox" name={field.name} value={option} defaultChecked={checked.has(option)} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === 'file') {
    return (
      <FileField id={id} name={field.name} label={marked} required={required} labels={fileLabels} a11y={a11y}>
        {errorText}
      </FileField>
    );
  }

  const common = {
    id,
    name: field.name,
    required,
    placeholder: placeholder ?? marked,
    autoComplete: field.autoComplete,
    defaultValue: typeof value === 'string' ? value : undefined,
    ...a11y,
  };

  return (
    <div className={field.type === 'textarea' || field.wide ? `${styles.field} ${styles.wide}` : styles.field}>
      <label htmlFor={id} className="visually-hidden">
        {marked}
      </label>
      {field.type === 'textarea' ? (
        <textarea rows={5} className={styles.input} {...common} />
      ) : (
        <input type={field.type} className={styles.input} {...common} />
      )}
      {errorText}
    </div>
  );
}

type FileFieldProps = {
  id: string;
  name: string;
  label: string;
  required: boolean;
  labels: { chooseFile: string; noFile: string };
  a11y: { 'aria-invalid'?: true; 'aria-describedby'?: string };
  children?: ReactNode;
};

/** File input with translated button text (the native one follows the browser language). */
function FileField({ id, name, label, required, labels, a11y, children }: FileFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');

  // React resets the form after a successful submission; clear the file name with it.
  useEffect(() => {
    const form = input.current?.form;
    const clear = () => setFileName('');
    form?.addEventListener('reset', clear);
    return () => form?.removeEventListener('reset', clear);
  }, []);

  return (
    <div className={styles.file}>
      <span id={`${id}-label`}>{label}:</span>
      <label className={styles.fileButton}>
        <input
          ref={input}
          id={id}
          type="file"
          name={name}
          accept={ACCEPTED_FILES}
          required={required}
          className="visually-hidden"
          aria-labelledby={`${id}-label`}
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
          {...a11y}
        />
        {labels.chooseFile}
      </label>
      <span className={styles.fileName}>{fileName || labels.noFile}</span>
      {children}
    </div>
  );
}
