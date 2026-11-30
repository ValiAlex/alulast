import type { Metadata } from 'next';
import { RootDocument } from '@/components/layout/RootDocument';
import { NotFoundPage } from '@/components/pages/NotFoundPage';
import { getDictionary } from '@/content/dictionaries';

// Unmatched URLs. There is no single root layout (English and French each have one), so this
// page renders the full document itself.
export const metadata: Metadata = {
  title: `${getDictionary('en').notFound.title} - Alulast`,
};

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <NotFoundPage locale="en" />
    </RootDocument>
  );
}
