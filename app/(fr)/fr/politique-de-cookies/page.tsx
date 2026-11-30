import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/fr/cookie-policy.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'cookies',
  title: getDictionary('fr').legal.cookies,
});

export default function Page() {
  return <LegalPage locale="fr" document="cookies" Content={Content} />;
}
