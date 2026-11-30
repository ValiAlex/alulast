import { jobs, type Job } from '@/content/jobs';
import { routes, type LocalizedPaths } from './i18n';

export const jobPaths = (job: Job): LocalizedPaths => ({
  en: `${routes.careers.en}${job.slug.en}/`,
  fr: `${routes.careers.fr}${job.slug.fr}/`,
});

/** Every page in both languages: used by the language switcher and the sitemap. */
export const allPages: LocalizedPaths[] = [...Object.values(routes), ...jobs.map(jobPaths)];
