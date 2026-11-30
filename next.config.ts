import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

// Documents were previously served from WordPress upload folders; keep old links working.
const legacyDocuments: Record<string, string> = {
  '2025/01/ALULAST_LIMITEDNON-TRANSFERABLE-WARRANTY.pdf': 'alulast-limited-warranty.pdf',
  '2025/02/ALULAST_LIMITEDNON-TRANSFERABLE-WARRANTY-2.pdf': 'alulast-limited-warranty.pdf',
  '2025/01/ALULAST_GARANTIE-LIMITEe-NON-TRANSFEeRABLE.pdf': 'alulast-garantie-limitee.pdf',
  '2025/01/ALULAST_SL550-TECH-SHEET.pdf': 'alulast-sl550-technical-sheet.pdf',
  '2025/01/ALULAST_SL550-FICHE-TECHNIQUE.pdf': 'alulast-sl550-fiche-technique.pdf',
  '2025/01/Alulast_Corporate-Profile.pdf': 'alulast-corporate-profile.pdf',
  '2025/01/Alulast_Profil-Corporatif.pdf': 'alulast-profil-corporatif.pdf',
  '2025/02/WEB_ALULAST-SL550-MIN-MAX.pdf': 'alulast-sl550-configurations.pdf',
};

const nextConfig: NextConfig = {
  // Page URLs end with a slash (/about-alulast/), as on the previous site.
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    // Two root layouts (English and French), so the 404 page is defined globally.
    globalNotFound: true,
    agentUpgrade: 'security',
    serverActions: {
      // Job applications include a résumé of up to 10 MB.
      bodySizeLimit: '11mb',
    },
  },
  async redirects() {
    return [
      ...Object.entries(legacyDocuments).map(([from, to]) => ({
        source: `/wp-content/uploads/${from}`,
        destination: `/documents/${to}`,
        permanent: true,
      })),
      // The blog only ever contained placeholder posts.
      { source: '/blog', destination: '/', permanent: true },
      { source: '/fr/blog', destination: '/fr/', permanent: true },
    ];
  },
};

export default createMDX()(nextConfig);
