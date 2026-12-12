import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './ClientLayout';
import { createPageMetadata, SITE_URL } from '@/lib/seo-metadata';

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SecurePal',
  url: SITE_URL,
  logo: `${SITE_URL}/logos/png/securepal-logo-light-bg-1200.png`,
  description:
    'Managed IT support and cybersecurity services for Australian businesses.',
};

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Managed IT & Cybersecurity for Australian Businesses',
    description:
      'Australian small businesses can get practical managed IT support and cybersecurity services from SecurePal, including Microsoft 365, cloud, and business continuity support.',
    path: '/',
  }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Managed IT & Cybersecurity for Australian Businesses | SecurePal',
    template: '%s | SecurePal',
  },
  creator: 'SecurePal',
  openGraph: {
    title: 'Managed IT & Cybersecurity for Australian Businesses | SecurePal',
    description:
      'Practical managed IT support and cybersecurity services for Australian small businesses.',
    url: SITE_URL,
    siteName: 'SecurePal',
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'SecurePal - Managed IT Services',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1676326383327587&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
