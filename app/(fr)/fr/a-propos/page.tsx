import { AboutPage } from '@/components/pages/AboutPage';
import { plainText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('fr');

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'about',
  title: plainText(t.about.title),
  description: t.about.subtitle,
  image: '/images/heroes/about.jpg',
});

export default function Page() {
  return <AboutPage locale="fr" />;
}
