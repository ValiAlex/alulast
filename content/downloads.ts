import type { Locale } from '@/lib/i18n';

type Document = {
  id: 'warranty' | 'techSheet' | 'profile';
  image: string;
  file: Record<Locale, string>;
};

export const documents: Document[] = [
  {
    id: 'warranty',
    image: '/images/downloads/warranty.png',
    file: { en: '/documents/alulast-limited-warranty.pdf', fr: '/documents/alulast-garantie-limitee.pdf' },
  },
  {
    id: 'techSheet',
    image: '/images/downloads/sl550-technical-sheet.png',
    file: { en: '/documents/alulast-sl550-technical-sheet.pdf', fr: '/documents/alulast-sl550-fiche-technique.pdf' },
  },
  {
    id: 'profile',
    image: '/images/downloads/corporate-profile.png',
    file: { en: '/documents/alulast-corporate-profile.pdf', fr: '/documents/alulast-profil-corporatif.pdf' },
  },
];

export const sl550ConfigurationsPdf = '/documents/alulast-sl550-configurations.pdf';
