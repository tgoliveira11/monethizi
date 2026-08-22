import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'monethizi.vercel.app'}`;

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Monethizi — Domain Reserved',
  description: 'Monethizi is taking shape. This domain is reserved.',
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    title: 'Monethizi — Domain Reserved',
    description: 'Something is taking shape.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Monethizi',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Monethizi — Something is taking shape.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Monethizi — Domain Reserved',
    description: 'Something is taking shape.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
