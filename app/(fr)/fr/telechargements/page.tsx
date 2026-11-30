import { DownloadsPage } from '@/components/pages/DownloadsPage';
import { getDictionary } from '@/content/dictionaries';
import { pageMetadata } from '@/lib/metadata';

const t = getDictionary('fr');

export const metadata = pageMetadata({
  locale: 'fr',
  page: 'downloads',
  title: t.downloads.title,
});

export default function Page() {
  return <DownloadsPage locale="fr" />;
}
