import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/public-sans';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { site } from '../lib/site';

const url = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata = {
  ...(url && { metadataBase: new URL(url) }),
  title: { default: 'Surakshagrid Security | Security Guards & Manpower Agency in Surat', template: '%s | Surakshagrid Security' },
  description: 'PSARA-licensed, ISO 9001:2015 certified security, facility management and skilled manpower agency in Surat, Gujarat.',
  openGraph: { siteName: site.name, type: 'website', locale: 'en_IN', ...(url && { images: ['/images/og.jpg'] }) },
};
export const viewport = { themeColor: '#0a1f3f' };

const ld = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, email: site.email,
  telephone: site.phones.map((p) => p.tel), areaServed: 'Gujarat',
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: 'Surat', addressRegion: 'Gujarat', postalCode: '394210', addressCountry: 'IN' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
