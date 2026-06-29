import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { APP_CONSTANTS } from '@/constants/app.constants';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: `${APP_CONSTANTS.name} | ${APP_CONSTANTS.tagline}`,
  description: 'Enterprise AI-powered investment research platform providing automated fundamental analysis, financial modeling, and market synthesis.',
  keywords: ['AI investment', 'financial research', 'stock analysis', 'InvestIQ AI'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
