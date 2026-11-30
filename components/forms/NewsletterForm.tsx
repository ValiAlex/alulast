'use client';

import { useActionState, useId } from 'react';
import { ArrowRightIcon } from '@/components/ui/icons';
import { submitNewsletter } from '@/lib/forms/actions';
import { HONEYPOT, initialFormState } from '@/lib/forms/definitions';
import type { Locale } from '@/lib/i18n';
import { Status } from './Form';
import formStyles from './Form.module.css';
import styles from './NewsletterForm.module.css';

type Props = {
  locale: Locale;
  labels: { label: string; placeholder: string; submit: string };
};

export function NewsletterForm({ locale, labels }: Props) {
  const [state, action, pending] = useActionState(submitNewsletter, initialFormState);
  const id = useId();
  const value = state.values?.email;

  return (
    <form action={action} className={styles.form}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="page" value="Footer newsletter" />
      <div className={formStyles.honeypot} aria-hidden="true">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.row}>
        <label htmlFor={id} className="visually-hidden">
          {labels.label}
        </label>
        <input
          id={id}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={labels.placeholder}
          defaultValue={typeof value === 'string' ? value : undefined}
          aria-invalid={state.errors?.email ? true : undefined}
          className={styles.input}
        />
        <button type="submit" className={styles.submit} disabled={pending} aria-label={labels.submit}>
          <ArrowRightIcon width={22} height={22} />
        </button>
      </div>
      <Status state={state.errors?.email ? { ...state, message: state.errors.email } : state} />
    </form>
  );
}
