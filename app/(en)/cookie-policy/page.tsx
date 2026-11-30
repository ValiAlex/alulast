import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/en/cookie-policy.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'en',
  page: 'cookies',
  title: getDictionary('en').legal.cookies,
});

export default function Page() {
  return <LegalPage locale="en" document="cookies" Content={Content} />;
}
