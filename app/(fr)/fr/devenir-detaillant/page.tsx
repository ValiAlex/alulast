import { DealerPage } from '@/components/pages/DealerPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('fr');

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'dealer',
  title: t.nav.dealer,
  description: t.dealer.subtitle,
  image: '/images/heroes/become-a-dealer.jpg',
});

export default function Page() {
  return <DealerPage locale="fr" />;
}
