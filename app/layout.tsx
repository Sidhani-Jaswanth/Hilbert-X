import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hilbert-X - Advanced AI Platform',
  description: 'Hilbert-X: The next generation AI platform for intelligent computing and innovation.',
  keywords: ['AI', 'Platform', 'Technology', 'Innovation'],
  authors: [{ name: 'Hilbert-X Team' }],
  creator: 'Hilbert-X',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hilbert-x.com',
    title: 'Hilbert-X - Advanced AI Platform',
    description: 'The next generation AI platform for intelligent computing.',
    siteName: 'Hilbert-X',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hilbert-X - Advanced AI Platform',
    description: 'The next generation AI platform for intelligent computing.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
