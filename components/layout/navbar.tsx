'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PixIcon } from '@/components/icons/pix-icon';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

const NAV_LINKS = [{ href: '/docs', label: 'Documentation' }] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-2 z-40 px-2.5 pt-2.5 pb-2 sm:top-3 sm:px-6 sm:pt-3">
      <div className="mx-auto flex w-fit max-w-full flex-col items-center">
        <div className="flex items-center gap-1 rounded-2xl border border-app-border bg-surface/95 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:backdrop-blur-md dark:shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
          {/* Left accent brand mark tile */}
          <Link
            href="/"
            aria-label="ScaFlow home"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-fg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M17.5 6H10a4 4 0 0 0 0 8h4"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 18H14a4 4 0 0 0 0-8h-4"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.72"
              />
            </svg>
          </Link>

          {/* Desktop segmented links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 sm:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === '/docs' || pathname.startsWith('/docs/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'font-sans rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors md:text-sm',
                    isActive
                      ? 'border-accent/60 bg-accent-soft/40 text-app-text'
                      : 'border-app-border/70 bg-surface-subtle/80 text-text-secondary hover:border-accent/50 hover:text-app-text'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-app-border/70 bg-surface-subtle/80 text-text-secondary transition-colors hover:border-accent/50 hover:text-app-text"
            >
              <PixIcon name="github" className="h-4 w-4" />
            </a>
          </nav>

          {/* Theme toggle */}
          <div className="flex items-center [&_button]:h-9 [&_button]:w-9 [&_button]:rounded-xl [&_button]:border-app-border/70 [&_button]:bg-surface-subtle/80 [&_button]:text-text-secondary [&_button]:shadow-none [&_button:hover]:border-accent/50 [&_button:hover]:text-app-text">
            <ThemeToggle />
          </div>

          {/* Right npm pill */}
          <a
            href={SITE_CONFIG.npmUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ScaFlow on npm"
            className="font-sans inline-flex h-9 items-center gap-1.5 rounded-xl border border-app-border/70 bg-surface-subtle/80 px-3 text-xs font-medium text-text-secondary transition-colors hover:border-accent/50 hover:text-app-text"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            >
              <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
            </svg>
            <span>npm</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-app-border/70 bg-surface-subtle/80 text-text-secondary transition-colors hover:border-accent/50 hover:text-app-text sm:hidden"
          >
            <PixIcon name={mobileOpen ? 'close' : 'menu'} className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile dropdown drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 w-full min-w-[240px] rounded-2xl border border-app-border bg-surface p-2 shadow-lg sm:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-xl px-3 py-2 text-sm transition-colors',
                      isActive
                        ? 'bg-surface-muted font-medium text-app-text'
                        : 'text-text-secondary hover:bg-surface-subtle hover:text-app-text'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-text-secondary hover:bg-surface-subtle hover:text-app-text"
              >
                <PixIcon name="github" className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
