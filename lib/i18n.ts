export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];

/** BCP 47 tags used for `<html lang>` and hreflang. */
export const localeTags: Record<Locale, string> = { en: 'en-CA', fr: 'fr-CA' };
export const ogLocales: Record<Locale, string> = { en: 'en_CA', fr: 'fr_CA' };

/** Every page, with its URL in each language. URLs match the previous site so links and rankings carry over. */
export const routes = {
  home: { en: '/', fr: '/fr/' },
  about: { en: '/about-alulast/', fr: '/fr/a-propos/' },
  sl550: { en: '/sl550/', fr: '/fr/sl550/' },
  dealer: { en: '/become-a-dealer/', fr: '/fr/devenir-detaillant/' },
  contact: { en: '/contact-us/', fr: '/fr/nous-joindre/' },
  careers: { en: '/careers/', fr: '/fr/carriere/' },
  retailers: { en: '/find-a-retailer/', fr: '/fr/trouver-un-detaillant/' },
  downloads: { en: '/downloads/', fr: '/fr/telechargements/' },
  warranty: { en: '/warranty/', fr: '/fr/garantie/' },
  privacy: { en: '/privacy-policy/', fr: '/fr/politique-de-confidentialite/' },
  cookies: { en: '/cookie-policy/', fr: '/fr/politique-de-cookies/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;
export type LocalizedPaths = Record<Locale, string>;

export const href = (route: RouteKey, locale: Locale) => routes[route][locale];

/** The same page in the other language (falls back to that language's home page). */
export function switchLocalePath(pathname: string, to: Locale, pages: LocalizedPaths[]): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const page = pages.find((p) => p.en === path || p.fr === path);
  return page ? page[to] : routes.home[to];
}

export const localeFromPath = (pathname: string): Locale =>
  pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en';
