import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'AirlinerWatch - Aviation News Aggregator',
    template: '%s | AirlinerWatch',
  },
  description:
    'Stay updated with the latest aviation and airline industry news from 50+ trusted sources. AirlinerWatch aggregates breaking news, analysis, and insights.',
  keywords: [
    'aviation news',
    'airline news',
    'flight news',
    'aviation industry',
    'airline updates',
    'aviation aggregator',
  ],
  authors: [{ name: 'AirlinerWatch' }],
  creator: 'AirlinerWatch',
  metadataBase: new URL('https://airlinerwatch.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://airlinerwatch.com',
    siteName: 'AirlinerWatch',
    title: 'AirlinerWatch - Aviation News Aggregator',
    description:
      'Stay updated with the latest aviation and airline industry news from 50+ trusted sources.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'AirlinerWatch',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AirlinerWatch - Aviation News Aggregator',
    description:
      'Stay updated with the latest aviation and airline industry news from 50+ trusted sources.',
    images: ['/og-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.svg" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
