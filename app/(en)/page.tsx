import { HomePage } from '@/components/pages/HomePage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ locale: 'en', page: 'home' });

export default function Page() {
  return <HomePage locale="en" />;
}
