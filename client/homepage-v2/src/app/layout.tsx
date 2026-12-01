import type { Metadata, Viewport } from 'next';
import { Inter, Montserrat, Permanent_Marker } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-montserrat', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
/** hand-lettered accent (footer "Scroll to top" ring) */
const marker = Permanent_Marker({ subsets: ['latin'], weight: '400', variable: '--font-marker', display: 'swap' });

export const metadata: Metadata = {
  title: 'Digital Marketing Agency for Growing Businesses | Chooli',
  description:
    'No-fluff digital marketing agency rooted in Indiana. SEO, PPC, web design & e-commerce services for businesses nationwide, plus white label for agencies.',
  openGraph: {
    title: 'Digital Marketing Agency for Growing Businesses | Chooli',
    description:
      'No-fluff digital marketing agency rooted in Indiana. SEO, PPC, web design & e-commerce services for businesses nationwide, plus white label for agencies.',
  },
  // keep this page out of search engines: <meta name="robots" content="noindex, nofollow">
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#041A35' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable} ${marker.variable}`}>
      <body>{children}</body>
    </html>
  );
}
