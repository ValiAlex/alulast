import { DownloadsPage } from '@/components/pages/DownloadsPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('en');

export const metadata = pageMetadata({
  locale: 'en',
  page: 'downloads',
  title: t.downloads.title,
});

export default function Page() {
  return <DownloadsPage locale="en" />;
}
