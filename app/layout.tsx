import type { Metadata } from 'next';
import { Prompt, Sarabun } from 'next/font/google';
import './globals.css';

// Root layout: loads shared fonts and global styles for every page.
const prompt = Prompt({
  subsets: ['latin', 'thai'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-prompt',
});

const sarabun = Sarabun({
  subsets: ['latin', 'thai'],
  weight: ['400', '500', '700'],
  variable: '--font-sarabun',
});

export const metadata: Metadata = {
  title: 'LOOK LOOK PET',
  description: 'Warm, playful pet shop experience for LOOK LOOK PET',
};

// Wraps the whole app so all pages use the same HTML shell.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${prompt.variable} ${sarabun.variable}`}>
      <body>{children}</body>
    </html>
  );
}