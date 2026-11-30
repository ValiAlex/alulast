import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/en/warranty.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'en',
  page: 'warranty',
  title: getDictionary('en').legal.warranty,
});

export default function Page() {
  return <LegalPage locale="en" document="warranty" Content={Content} />;
}
