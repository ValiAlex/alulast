import { notFound } from 'next/navigation';
import { loadPage, WpBody } from '@/lib/pages';

export default async function Page({ params }: PageProps<'/[[...slug]]'>) {
  const { slug } = await params;
  const page = loadPage(slug);
  if (!page) notFound();
  return <WpBody page={page} />;
}
