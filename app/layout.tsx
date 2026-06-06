import type { Metadata } from 'next';
import { GeistMono } from 'geist/font/mono';
import { Shantell_Sans } from 'next/font/google';
import './globals.css';

const hand = Shantell_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://leetmeow.vercel.app'),
  title: 'LeetMeow — Earn your distractions',
  description:
    'A Chrome extension for programmers. Every blocked site costs one coding problem. Solve it, earn timed access. Fail, the tab closes.',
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
