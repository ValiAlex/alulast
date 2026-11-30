import type { Metadata } from 'next';
import { RootDocument } from '@/components/layout/RootDocument';
import { rootMetadata } from '@/lib/metadata';

export const metadata: Metadata = rootMetadata('fr');

export default function FrenchLayout({ children }: LayoutProps<'/'>) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
