import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JobPage } from '@/components/pages/JobPage';
import { jobs } from '@/content/jobs';
import { pageMetadata } from '@/lib/metadata';
import { jobPaths } from '@/lib/pages';

const locale = 'fr';
const findJob = (slug: string) => jobs.find((job) => job.slug[locale] === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map((job) => ({ job: job.slug[locale] }));
}

export async function generateMetadata({ params }: PageProps<'/fr/carriere/[job]'>): Promise<Metadata> {
  const job = findJob((await params).job);
  if (!job) return {};
  return pageMetadata({
    locale,
    page: jobPaths(job),
    title: job.title[locale],
    description: job.description[locale][0],
    image: '/images/heroes/careers.jpg',
  });
}

export default async function Page({ params }: PageProps<'/fr/carriere/[job]'>) {
  const job = findJob((await params).job);
  if (!job) notFound();
  return <JobPage job={job} locale={locale} />;
}
