import type { Metadata } from 'next';
import { PixIcon } from '@/components/icons/pix-icon';
import { MagicButton } from '@/components/ui/magic-button';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Release history for create-scaflow.',
};

export default function ChangelogPage() {
  return (
    <div className="px-4 py-10 sm:px-6 sm:py-12">
      <div className="border-b border-dotted border-app-border pb-6">
        <p className="mono text-xs uppercase tracking-wider text-accent">
          Release history
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-app-text sm:text-3xl">
          Changelog
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Updates and releases for the <code className="mono text-app-text">create-scaflow</code> CLI package.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <article className="dotted-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dotted border-app-border pb-3">
            <div className="flex items-center gap-2">
              <PixIcon name="terminal" className="h-4 w-4 text-accent" />
              <h2 className="mono text-base font-semibold text-app-text">
                v0.1.0
              </h2>
            </div>
            <span className="mono rounded-md border border-dotted border-app-border px-2 py-0.5 text-xs text-success">
              Initial MVP
            </span>
          </div>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-text-secondary">
            <li>
              Interactive CLI powered by{' '}
              <code className="mono text-app-text">@clack/prompts</code> with{' '}
              <code className="mono text-app-text">--help</code> and{' '}
              <code className="mono text-app-text">--version</code> flags.
            </li>
            <li>
              Frontend options: Next.js App Router, React + Vite, or None.
            </li>
            <li>Backend options: Express.js or None.</li>
            <li>
              Database options: PostgreSQL (<code className="mono text-app-text">pg</code>{' '}
              connection pool + starter <code className="mono text-app-text">schema.sql</code>) or None.
            </li>
            <li>
              Language &amp; styling: TypeScript or JavaScript, Tailwind CSS or
              Default CSS.
            </li>
            <li>
              Automatic <code className="mono text-app-text">.env.example</code>,{' '}
              <code className="mono text-app-text">.gitignore</code>,{' '}
              <code className="mono text-app-text">README.md</code>, and root{' '}
              <code className="mono text-app-text">npm run dev</code> workspace
              wiring.
            </li>
          </ul>
        </article>
      </div>

      <div className="mt-8">
        <MagicButton href="/docs/getting-started">
          <span>Get started with v0.1.0</span>
          <PixIcon name="right-arrow" className="h-4 w-4 text-accent" />
        </MagicButton>
      </div>
    </div>
  );
}
