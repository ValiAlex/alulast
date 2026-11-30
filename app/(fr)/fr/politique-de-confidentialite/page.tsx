import { LegalPage } from '@/components/pages/LegalPage';
import { getDictionary } from '@/content/dictionaries';
import Content from '@/content/legal/fr/privacy-policy.mdx';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'privacy',
  title: getDictionary('fr').legal.privacy,
});

export default function Page() {
  return <LegalPage locale="fr" document="privacy" Content={Content} />;
}
