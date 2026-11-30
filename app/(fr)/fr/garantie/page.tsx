import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/fr/warranty.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'warranty',
  title: getDictionary('fr').legal.warranty,
});

export default function Page() {
  return <LegalPage locale="fr" document="warranty" Content={Content} />;
}
