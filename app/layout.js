import './globals.css';
export const metadata = {
  metadataBase: new URL('https://tanadewaubud.vercel.app'),
  title: 'TanaDewa Resort Ubud | Suites and pool villas in the Ubud forest',
  description: 'A hilltop resort ten minutes from Ubud town. Compare six suites and private pool villas, see spa and restaurant menus, and plan your stay by WhatsApp.',
  openGraph: { images: ['/img/h3.webp'] },
};
export const viewport = { themeColor: '#432613' };
export default function Layout({ children }) {
  return <html lang="en"><head>
    <link rel="preload" href="/fonts/rosarivo-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
    <link rel="preload" href="/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head><body>{children}</body></html>;
}
