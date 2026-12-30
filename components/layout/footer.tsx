'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from 'pix-icons-lib';
import { ScaflowLogo } from '@/components/icons/scaflow-logo';
import { SITE_CONFIG } from '@/lib/constants';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wordmarkRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-app-border bg-app-bg"
    >
      <div
        className="footer-blue-glow pointer-events-none absolute inset-x-0 bottom-0 h-56"
        aria-hidden="true"
      />

      {/* Unified Links & Copyright + Edge-to-Edge Wordmark Canvas */}
      <div className="relative z-10 grid grid-cols-1 gap-8 px-4 pt-10 pb-6 sm:grid-cols-[1.2fr_0.9fr_0.9fr] sm:px-6">
        <div className="flex flex-col justify-between gap-3">
          <div>
            <Link href="/" aria-label="ScaFlow home">
              <ScaflowLogo size="sm" showWordmark />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-text-secondary">
              Lightweight CLI for scaffolding full-stack web applications
              without boilerplate.
            </p>
          </div>
          <p className="mono text-xs text-text-muted">
            © 2026 {SITE_CONFIG.name} · v{SITE_CONFIG.version} ·{' '}
            {SITE_CONFIG.license} License
          </p>
        </div>

        <div>
          <p className="mono mb-3 text-[11px] uppercase tracking-wider text-text-muted">
            Documentation
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <Link
                href="/docs"
                className="transition-colors hover:text-accent"
              >
                Overview
              </Link>
            </li>
            <li>
              <Link
                href="/docs/getting-started"
                className="transition-colors hover:text-accent"
              >
                Getting Started
              </Link>
            </li>
            <li>
              <Link
                href="/docs/commands"
                className="transition-colors hover:text-accent"
              >
                CLI Commands
              </Link>
            </li>
            <li>
              <Link
                href="/changelog"
                className="transition-colors hover:text-accent"
              >
                Changelog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mono mb-3 text-[11px] uppercase tracking-wider text-text-muted">
            Connect
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Icon
                  name="github"
                  variant="mono"
                  animated={false}
                  color="currentColor"
                  className="size-4"
                />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Icon
                  name="package"
                  variant="mono"
                  animated={false}
                  color="currentColor"
                  className="size-4"
                />
                <span>npm</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Icon
                  name="linkedin"
                  variant="mono"
                  animated={false}
                  color="currentColor"
                  className="size-4"
                />
                <span>LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Seamless edge-to-edge interactive wordmark merged into the same footer canvas */}
      <div
        ref={wordmarkRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
        className="relative z-10 overflow-hidden px-2 pt-4 pb-1 text-center select-none sm:px-4"
      >
        <p
          className="text-[clamp(3.6rem,16vw,9.5rem)] leading-[0.84] font-bold tracking-tight text-app-border/65 dark:text-app-border/75"
          aria-hidden="true"
        >
          ScaFlow
        </p>

        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-4 text-center text-[clamp(3.6rem,16vw,9.5rem)] leading-[0.84] font-bold tracking-tight text-accent transition-opacity duration-200"
          style={{
            opacity: pointer.active ? 1 : 0,
            WebkitMaskImage: `radial-gradient(240px circle at ${pointer.x}px ${pointer.y}px, #000 0%, transparent 75%)`,
            maskImage: `radial-gradient(240px circle at ${pointer.x}px ${pointer.y}px, #000 0%, transparent 75%)`,
          }}
        >
          ScaFlow
        </p>
      </div>
    </footer>
  );
}
