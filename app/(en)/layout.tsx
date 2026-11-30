import type { Metadata } from 'next';
import { RootDocument } from '@/components/layout/RootDocument';
import { rootMetadata } from '@/lib/metadata';

export const metadata: Metadata = rootMetadata('en');

export default function EnglishLayout({ children }: LayoutProps<'/'>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
