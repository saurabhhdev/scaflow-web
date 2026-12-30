import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { GeistPixelSquare } from 'geist/font/pixel';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SITE_CONFIG } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Scaffold your next project in seconds`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: '/icon.svg',
  },
  keywords: [
    'scaflow',
    'create-scaflow',
    'cli',
    'full-stack',
    'nextjs',
    'vite',
    'express',
    'postgresql',
    'typescript',
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} — Scaffold your next project in seconds`,
    description: SITE_CONFIG.description,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable}`}
    >
      <body>
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col items-center px-2 sm:px-4">
            <div className="rail-frame relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col border-x border-app-border bg-app-bg">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
