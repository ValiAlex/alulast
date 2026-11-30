export const site = {
  name: 'Alulast',
  legalName: 'ALULAST INC.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://alulast.com',
  email: 'info@alulast.com',
  phone: '1-855-793-1400',
  address: {
    street: '100 Stinson',
    city: 'Montréal',
    region: 'QC',
    postalCode: 'H4N 2E7',
    country: 'CA',
    display: '100 Stinson, Montréal, Qc, H4N 2E7',
  },
  linkedin: 'https://www.linkedin.com/company/alulast-inc/',
} as const;

/** Third-party integrations carried over from the previous site. Set an env var to "" to disable one. */
export const integrations = {
  googleTagId: process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? 'GT-KVHBLZ47',
  cookieYesId: process.env.NEXT_PUBLIC_COOKIEYES_ID ?? '0a316c1fdf2a49c8c30dda6a',
};
