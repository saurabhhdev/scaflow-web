import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { GeistPixelSquare } from 'geist/font/pixel';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SITE_CONFIG } from '@/lib/constants';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://scaflow.dev');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Scaffold your stack, skip the setup`,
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
    title: `${SITE_CONFIG.name} — Scaffold your stack, skip the setup`,
    description: SITE_CONFIG.description,
    type: 'website',
    images: [
      {
        url: '/preview.png',
        width: 1248,
        height: 805,
        alt: `${SITE_CONFIG.name} — Scaffold your stack, skip the setup`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Scaffold your stack, skip the setup`,
    description: SITE_CONFIG.description,
    images: ['/preview.png'],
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
