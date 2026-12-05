import './globals.css';
import { Inter } from 'next/font/google';
import Providers from './providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const metadata = { title: 'Best Practice Portal | Amber Group', robots: 'noindex,nofollow' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans"><Providers>{children}</Providers></body>
    </html>
  );
}
