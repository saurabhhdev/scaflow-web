'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PixIcon } from '@/components/icons/pix-icon';
import { DocsSearch } from '@/components/docs/docs-search';
import { DOC_PAGES, getPrevNextDocs } from '@/content/docs/registry';
import { cn } from '@/lib/utils';

export interface TocItem {
  id: string;
  label: string;
}

interface DocsLayoutProps {
  title: string;
  description: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export function DocsLayout({
  title,
  description,
  toc,
  children,
}: DocsLayoutProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { prev, next } = getPrevNextDocs(pathname);

  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8">
      {/* Mobile drawer trigger */}
      <div className="mb-6 flex items-center justify-between gap-3 border-b border-dotted border-app-border pb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen((o) => !o)}
          aria-expanded={drawerOpen}
          className="tactile-btn gap-2 px-3 py-1.5 text-xs font-medium"
        >
          <PixIcon name={drawerOpen ? 'close' : 'menu'} className="h-3.5 w-3.5" />
          <span>Docs menu</span>
        </button>

        <span className="mono text-xs text-text-muted">{title}</span>
      </div>

      {/* Mobile collapsible sidebar */}
      {drawerOpen && (
        <div className="mb-6 rounded-xl border border-dotted border-app-border bg-surface p-4 lg:hidden">
          <DocsSearch onNavigate={() => setDrawerOpen(false)} />
          <nav aria-label="Mobile docs sidebar" className="mt-4 space-y-1">
            {DOC_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  'block rounded-lg px-3 py-1.5 text-sm transition-colors',
                  pathname === page.href
                    ? 'bg-accent-soft/60 font-medium text-app-text'
                    : 'text-text-secondary hover:bg-surface-subtle hover:text-app-text'
                )}
              >
                {page.title}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[190px_minmax(0,1fr)_160px]">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden lg:block" aria-label="Documentation sidebar">
          <div className="sticky top-20 space-y-5">
            <DocsSearch />

            <div>
              <p className="mono mb-2 text-[11px] uppercase tracking-wider text-text-muted">
                Documentation
              </p>
              <nav className="space-y-1">
                {DOC_PAGES.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className={cn(
                      'block rounded-lg px-2.5 py-1.5 text-sm transition-colors',
                      pathname === page.href
                        ? 'bg-accent-soft/60 font-medium text-app-text'
                        : 'text-text-secondary hover:bg-surface-subtle hover:text-app-text'
                    )}
                  >
                    {page.title}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Center Content */}
        <article className="min-w-0">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mono mb-4 flex items-center gap-1.5 text-xs text-text-muted"
          >
            <Link href="/" className="hover:text-app-text">
              Home
            </Link>
            <PixIcon name="chevron-right" className="h-3 w-3" />
            <Link href="/docs" className="hover:text-app-text">
              Docs
            </Link>
            {pathname !== '/docs' && (
              <>
                <PixIcon name="chevron-right" className="h-3 w-3" />
                <span className="text-app-text">{title}</span>
              </>
            )}
          </nav>

          <header className="border-b border-dotted border-app-border pb-6">
            <h1 className="text-2xl font-bold tracking-tight text-app-text sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-text-secondary sm:text-base">
              {description}
            </p>
          </header>

          <div className="mt-6 space-y-8">{children}</div>

          {/* Prev / Next Navigation */}
          <div className="mt-12 grid grid-cols-1 gap-3 border-t border-dotted border-app-border pt-6 sm:grid-cols-2">
            {prev ? (
              <Link
                href={prev.href}
                className="dotted-card flex flex-col p-3.5 text-left"
              >
                <span className="mono inline-flex items-center gap-1 text-[11px] text-text-muted">
                  <PixIcon name="left-arrow" className="h-3 w-3" />
                  Previous
                </span>
                <span className="mt-1 text-sm font-medium text-app-text">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={next.href}
                className="dotted-card flex flex-col items-end p-3.5 text-right"
              >
                <span className="mono inline-flex items-center gap-1 text-[11px] text-text-muted">
                  Next
                  <PixIcon name="right-arrow" className="h-3 w-3" />
                </span>
                <span className="mt-1 text-sm font-medium text-app-text">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </article>

        {/* Right Table of Contents (Desktop) */}
        <aside className="hidden lg:block" aria-label="On this page">
          {toc.length > 0 && (
            <div className="sticky top-20">
              <p className="mono mb-2.5 text-[11px] uppercase tracking-wider text-text-muted">
                On this page
              </p>
              <ul className="space-y-2 border-l border-dotted border-app-border pl-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-xs leading-5 text-text-secondary transition-colors hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
