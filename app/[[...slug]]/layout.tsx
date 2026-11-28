import { notFound } from 'next/navigation';
import { allRoutes, loadPage, WpDocument } from '@/lib/pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return allRoutes().map((route) => ({ slug: route ? route.split('/') : [] }));
}

export default async function RootLayout({ children, params }: LayoutProps<'/[[...slug]]'>) {
  const { slug } = await params;
  const page = loadPage(slug);
  if (!page) notFound();
  return <WpDocument page={page}>{children}</WpDocument>;
}
