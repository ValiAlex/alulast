import type { MetadataRoute } from 'next';
import { localeTags } from '@/lib/i18n';
import { allPages } from '@/lib/pages';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  return allPages.flatMap((page) =>
    (['en', 'fr'] as const).map((locale) => ({
      url: url(page[locale]),
      alternates: { languages: { [localeTags.en]: url(page.en), [localeTags.fr]: url(page.fr) } },
    })),
  );
}
