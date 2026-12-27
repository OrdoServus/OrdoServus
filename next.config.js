/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
  // Das Wiki nicht in den Offline-Cache der App aufnehmen
  publicExcludes: ['!wiki/**/*'],
});

const nextConfig = {
  reactStrictMode: true,
  turbopack: {},
  // Das gebaute Wiki liegt als statische Dateien in public/wiki
  async rewrites() {
    return [
      { source: '/wiki', destination: '/wiki/index.html' },
      { source: '/wiki/:path*', destination: '/wiki/:path*.html' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Permissions-Policy', value: 'layout-animations=(self)' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

module.exports = withPWA(nextConfig);
