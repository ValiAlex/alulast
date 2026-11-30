import { RetailersPage } from '@/components/pages/RetailersPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('fr');

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'retailers',
  title: t.retailers.title,
  description: t.retailers.subtitle,
});

export default function Page() {
  return <RetailersPage locale="fr" />;
}
