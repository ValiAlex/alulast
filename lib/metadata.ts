import type { Metadata } from 'next';
import { getDictionary } from '@/content/dictionaries';
import { localeTags, ogLocales, routes, type Locale, type LocalizedPaths, type RouteKey } from './i18n';
import { site } from './site';

type PageMetaInput = {
  locale: Locale;
  /** A known route, or explicit paths for dynamic pages (e.g. job postings). */
  page: RouteKey | LocalizedPaths;
  /** Omit for the home page, which uses the site title as-is. */
  title?: string;
  description?: string;
  image?: string;
};

export function pageMetadata({ locale, page, title, description, image }: PageMetaInput): Metadata {
  const t = getDictionary(locale);
  const paths = typeof page === 'string' ? routes[page] : page;
  const desc = description ?? t.meta.siteDescription;
  const ogTitle = title ? `${title} - ${site.name}` : t.meta.siteTitle;

  return {
    title: title ?? { absolute: t.meta.siteTitle },
    description: desc,
    alternates: {
      canonical: paths[locale],
      languages: {
        [localeTags.en]: paths.en,
        [localeTags.fr]: paths.fr,
        'x-default': paths.en,
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: ogLocales[locale],
      url: paths[locale],
      title: ogTitle,
      description: desc,
      ...(image && { images: [{ url: image }] }),
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: desc },
  };
}

/** Defaults shared by every page of a language (title template, base URL). */
export function rootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: `%s - ${site.name}` },
    description: t.meta.siteDescription,
    applicationName: site.name,
    openGraph: { siteName: site.name, locale: ogLocales[locale], type: 'website' },
  };
}
