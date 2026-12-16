const forever = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
// Photos and fonts are cached for a year: give a file a new name whenever it changes.
export default {
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  headers: async () => [{ source: '/img/:path*', headers: forever }, { source: '/fonts/:path*', headers: forever }],
};
