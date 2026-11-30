import { Fragment } from 'react';

/** Renders copy where `**text**` marks bold emphasis, e.g. "Our **products**". */
export function RichText({ text }: { text: string }) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

/** Plain-text version for attributes and metadata. */
export const plainText = (text: string) => text.replace(/\*\*/g, '');
