import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeetLock — Turn distracting sites into coding gates',
  description:
    'A Chrome extension for programmers. Solve a coding problem, earn timed access. Fail, the tab closes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="bg-bg text-text font-sans antialiased">{children}</body>
    </html>
  );
}
