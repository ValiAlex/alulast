import { CareersPage } from '@/components/pages/CareersPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('fr');

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'careers',
  title: t.careers.title,
  description: t.careers.intro,
  image: '/images/heroes/careers.jpg',
});

export default function Page() {
  return <CareersPage locale="fr" />;
}
