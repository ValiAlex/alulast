import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/en/privacy-policy.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'en',
  page: 'privacy',
  title: getDictionary('en').legal.privacy,
});

export default function Page() {
  return <LegalPage locale="en" document="privacy" Content={Content} />;
}
