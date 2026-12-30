import Link from 'next/link';
import { PixIcon } from '@/components/icons/pix-icon';
import { CommandBox } from '@/components/ui/command-box';

const STEPS = [
  {
    num: '1',
    title: 'Run Scaflow',
    description: 'Launch the interactive CLI and choose your stack.',
    command: 'npx create-scaflow my-project',
  },
  {
    num: '2',
    title: 'Configure your project',
    description: 'Copy .env.example to .env and adjust database or port settings.',
    command: 'cd my-project && cp .env.example .env',
  },
  {
    num: '3',
    title: 'Start developing',
    description: 'Run frontend and backend together with a single command.',
    command: 'npm run dev',
  },
] as const;

const COMMAND_OPTIONS = [
  {
    command: 'npx create-scaflow',
    caption: 'interactive setup',
    recommended: true,
  },
  {
    command: 'npx create-scaflow my-project',
    caption: 'custom project name',
    recommended: false,
  },
  {
    command: 'npx create-scaflow --help',
    caption: 'show usage and flags (-h)',
    recommended: false,
  },
  {
    command: 'npx create-scaflow --version',
    caption: 'print CLI version (-v)',
    recommended: false,
  },
] as const;

export function QuickStartSection() {
  return (
    <section className="border-b border-app-border">
      <div className="flex flex-col gap-3 border-b border-app-border px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
            Quick Start
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Three commands from an empty directory to a running local environment.
          </p>
        </div>

        <Link
          href="/docs/getting-started"
          className="mono inline-flex items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-accent"
        >
          <span>Full getting started guide</span>
          <PixIcon name="arrow-up-right" className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 3 Numbered Step Rows */}
      <div className="divide-y divide-app-border">
        {STEPS.map((step) => (
          <div key={step.num} className="px-4 py-5 sm:px-6">
            <div className="flex items-start gap-3.5">
              <span className="mono flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-app-border bg-surface-subtle text-base font-semibold text-app-text">
                {step.num}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-app-text sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-sm text-text-secondary">
                  {step.description}
                </p>
              </div>
            </div>
            <div className="mt-3.5">
              <CommandBox command={step.command} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom 2-Column Split: Command Options + Build */}
      <div className="grid divide-y divide-app-border border-t border-app-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="mono mb-4 text-xs uppercase tracking-wider text-text-muted">
            Command options
          </h3>
          <ul className="space-y-3">
            {COMMAND_OPTIONS.map((item) => (
              <li
                key={item.command}
                className="flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="mono break-words text-[11px] text-app-text sm:text-[13px]">
                    <span className="mr-1.5 text-accent">$</span>
                    {item.command}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {item.caption}
                  </p>
                </div>
                {item.recommended && (
                  <span className="mono shrink-0 rounded-md border border-app-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-accent">
                    recommended
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="px-4 py-5 sm:px-6">
          <h3 className="mono mb-3 text-xs uppercase tracking-wider text-text-muted">
            Build
          </h3>
          <p className="mb-4 text-sm leading-6 text-text-secondary">
            Includes <code className="mono text-app-text">.env.example</code>,{' '}
            <code className="mono text-app-text">.gitignore</code>, and root
            workspace scripts. Build for production with one command.
          </p>
          <CommandBox command="npm run build" />
        </div>
      </div>
    </section>
  );
}
