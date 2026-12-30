'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PixIcon } from '@/components/icons/pix-icon';
import { DOC_PAGES } from '@/content/docs/registry';

export function DocsSearch({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const matches = q
    ? DOC_PAGES.filter(
        (page) =>
          page.title.toLowerCase().includes(q) ||
          page.description.toLowerCase().includes(q) ||
          page.keywords.some((k) => k.toLowerCase().includes(q))
      )
    : [];

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <PixIcon
          name="search"
          className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-text-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search docs..."
          aria-label="Search documentation"
          className="mono w-full rounded-lg border border-dotted border-app-border bg-surface py-1.5 pr-3 pl-8 text-xs text-app-text placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {q && (
        <div className="mt-2 rounded-xl border border-dotted border-app-border bg-surface p-2 shadow-sm">
          {matches.length === 0 ? (
            <p className="px-2 py-1.5 text-xs text-text-muted">
              No matching docs for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {matches.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    onClick={() => {
                      setQuery('');
                      onNavigate?.();
                    }}
                    className="block rounded-lg px-2.5 py-1.5 transition-colors hover:bg-surface-subtle"
                  >
                    <p className="text-xs font-medium text-app-text">
                      {page.title}
                    </p>
                    <p className="truncate text-[11px] text-text-muted">
                      {page.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
