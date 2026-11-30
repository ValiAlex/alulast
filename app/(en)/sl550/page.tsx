import { Sl550Page } from '@/components/pages/Sl550Page';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('en');

export const metadata = pageMetadata({
  locale: 'en',
  page: 'sl550',
  title: t.sl550.title,
  description: t.sl550.overview[0],
  image: '/images/sl550/exterior.png',
});

export default function Page() {
  return <Sl550Page locale="en" />;
}
