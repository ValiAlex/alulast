import type { ReactNode } from 'react';
import { libreFranklin, sofiaPro } from '@/app/fonts';
import { getDictionary } from '@/content/dictionaries';
import { localeTags, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import { Analytics } from './Analytics';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import '@/app/globals.css';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/icon.png`,
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  sameAs: [site.linkedin],
};

/** `<html>` and `<body>` shared by the English and French root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);

  return (
    <html lang={localeTags[locale]} className={`${sofiaPro.variable} ${libreFranklin.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {t.a11y.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main">{children}</main>
        <SiteFooter locale={locale} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <Analytics />
      </body>
    </html>
  );
}
