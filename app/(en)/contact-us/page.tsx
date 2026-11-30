import { ContactPage } from '@/components/pages/ContactPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('en');

export const metadata = pageMetadata({
  locale: 'en',
  page: 'contact',
  title: t.footer.links.contact,
  description: t.contact.subtitle,
  image: '/images/heroes/contact.jpg',
});

export default function Page() {
  return <ContactPage locale="en" />;
}
