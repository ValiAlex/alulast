import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // WordPress URLs end with a slash (/about-alulast/).
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
    agentUpgrade: 'security',
  },
  async rewrites() {
    return [
      // TranslatePress prefixes AJAX/REST calls with the language on French pages.
      { source: '/fr/wp-json/:path*', destination: '/wp-json/:path*' },
      { source: '/fr/wp-admin/admin-ajax.php', destination: '/wp-admin/admin-ajax.php' },
    ];
  },
};

export default nextConfig;
