import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import { Shantell_Sans } from 'next/font/google';
import './globals.css';

const hand = Shantell_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-hand',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#fbfaf6',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://leetmeow.vercel.app'),
  title: 'LeetMeow — Earn your distractions',
  description:
    'A Chrome extension for programmers. Every blocked site costs one coding problem. Solve it, earn timed access. Fail, the tab closes.',
  icons: {
    icon: [
      { url: '/brand/logo.svg', type: 'image/svg+xml' },
      { url: '/brand/leetmeow.png', type: 'image/png' },
    ],
    apple: '/brand/leetmeow.png',
  },
  openGraph: {
    title: 'LeetMeow — Earn your distractions',
    description:
      'Every blocked site costs one coding problem. Solve it, earn timed access.',
    url: '/',
    siteName: 'LeetMeow',
    type: 'website',
    images: [{ url: '/og.png', width: 1232, height: 647, alt: 'The LeetMeow challenge gate intercepting youtube.com' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LeetMeow — Earn your distractions',
    description:
      'Every blocked site costs one coding problem. Solve it, earn timed access.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${hand.variable} ${GeistMono.variable}`}>
      <body className="bg-bg text-text font-hand antialiased">{children}</body>
    </html>
  );
}
