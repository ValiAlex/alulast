import Link from 'next/link';
import type { ComponentProps } from 'react';
import styles from './Button.module.css';

type Variant = 'dark' | 'light';

export const buttonClass = (variant: Variant = 'dark', extra?: string) =>
  [styles.button, styles[variant], extra].filter(Boolean).join(' ');

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
