'use client';

import { useEffect, useState } from 'react';
import { PixIcon } from '@/components/icons/pix-icon';
import { CopyButton } from '@/components/ui/copy-button';
import { MagicButton } from '@/components/ui/magic-button';
import { cn } from '@/lib/utils';

interface TerminalStep {
  id: number;
  line: string;
  kind: 'prompt' | 'info' | 'success';
}

interface Preset {
  id: string;
  label: string;
  command: string;
  steps: TerminalStep[];
}

const PRESETS: Preset[] = [
  {
    id: 'fullstack',
    label: 'Next.js + Express + PG',
    command: 'npx create-scaflow my-project',
    steps: [
      { id: 0, line: '$ npx create-scaflow my-project', kind: 'prompt' },
      { id: 1, line: '◆  Project name: my-project', kind: 'info' },
      { id: 2, line: '◇  Frontend: Next.js App Router', kind: 'info' },
      { id: 3, line: '◇  Backend: Express.js', kind: 'info' },
      { id: 4, line: '◇  Database: PostgreSQL', kind: 'info' },
      { id: 5, line: '◇  Language: TypeScript · Styling: Tailwind CSS', kind: 'info' },
      { id: 6, line: '✔  Generated 20 files in my-project/', kind: 'success' },
      { id: 7, line: '└  Done! Run `cd my-project && npm run dev`', kind: 'success' },
    ],
  },
  {
    id: 'vite',
    label: 'React + Vite + Express',
    command: 'npx create-scaflow vite-app',
    steps: [
      { id: 0, line: '$ npx create-scaflow vite-app', kind: 'prompt' },
      { id: 1, line: '◆  Project name: vite-app', kind: 'info' },
      { id: 2, line: '◇  Frontend: React + Vite', kind: 'info' },
      { id: 3, line: '◇  Backend: Express.js', kind: 'info' },
      { id: 4, line: '◇  Database: None', kind: 'info' },
      { id: 5, line: '◇  Language: TypeScript · Styling: Tailwind CSS', kind: 'info' },
      { id: 6, line: '✔  Generated 17 files in vite-app/', kind: 'success' },
      { id: 7, line: '└  Done! Run `cd vite-app && npm run dev`', kind: 'success' },
    ],
  },
  {
    id: 'api',
    label: 'Express API only',
    command: 'npx create-scaflow api-service',
    steps: [
      { id: 0, line: '$ npx create-scaflow api-service', kind: 'prompt' },
      { id: 1, line: '◆  Project name: api-service', kind: 'info' },
      { id: 2, line: '◇  Frontend: None', kind: 'info' },
      { id: 3, line: '◇  Backend: Express.js', kind: 'info' },
      { id: 4, line: '◇  Database: PostgreSQL', kind: 'info' },
      { id: 5, line: '◇  Language: TypeScript', kind: 'info' },
      { id: 6, line: '✔  Generated 9 files in api-service/', kind: 'success' },
      { id: 7, line: '└  Done! Run `cd api-service && npm run dev`', kind: 'success' },
    ],
  },
];

export function TerminalPreview() {
  const [presetId, setPresetId] = useState<string>('fullstack');
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const [visibleCount, setVisibleCount] = useState(activePreset.steps.length);
  const [typedChars, setTypedChars] = useState(activePreset.steps[0].line.length);
  const [isReplaying, setIsReplaying] = useState(false);

  useEffect(() => {
    if (!isReplaying) return;

    if (visibleCount === 1 && typedChars < activePreset.steps[0].line.length) {
      const timer = setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, 24);
      return () => clearTimeout(timer);
    }

    if (visibleCount < activePreset.steps.length) {
      const timer = setTimeout(() => {
        setVisibleCount((v) => v + 1);
      }, 360);
      return () => clearTimeout(timer);
    }

    setIsReplaying(false);
  }, [isReplaying, visibleCount, typedChars, activePreset]);

  const handleReplay = () => {
    setVisibleCount(1);
    setTypedChars(0);
    setIsReplaying(true);
  };

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    setVisibleCount(1);
    setTypedChars(0);
    setIsReplaying(true);
  };

  return (
    <section
      id="demo"
      className="border-b border-app-border px-4 py-10 sm:px-6"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
            CLI Walkthrough
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Preview the interactive prompts across supported stack presets.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <MagicButton onClick={handleReplay} variant="secondary">
            <PixIcon name="repeat" className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs">{isReplaying ? 'Playing...' : 'Replay'}</span>
          </MagicButton>
          <CopyButton text={activePreset.command} />
        </div>
      </div>

      {/* Preset tabs */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handlePresetChange(preset.id)}
            className={cn(
              'mono cursor-pointer rounded-lg border border-dotted px-2.5 py-1.5 text-[11px] transition-colors sm:px-3 sm:text-xs',
              presetId === preset.id
                ? 'border-accent bg-accent-soft/40 font-medium text-app-text'
                : 'border-app-border bg-surface text-text-secondary hover:border-accent hover:text-app-text'
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-dotted border-app-border bg-surface shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-dotted border-app-border bg-surface-muted/70 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-app-border" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-app-border" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-app-border" />
            <span className="mono ml-1 truncate text-[11px] text-text-muted sm:ml-2 sm:text-xs">
              zsh — create-scaflow
            </span>
          </div>
          <span className="mono shrink-0 text-[11px] text-text-muted">
            step {visibleCount}/{activePreset.steps.length}
          </span>
        </div>

        <div className="mono min-h-[212px] space-y-2 overflow-x-auto bg-[#050507] p-3.5 text-[11px] leading-relaxed text-zinc-200 sm:min-h-[244px] sm:p-5 sm:text-sm">
          {activePreset.steps.slice(0, visibleCount).map((step, index) => {
            const text =
              index === 0 && isReplaying && visibleCount === 1
                ? step.line.slice(0, typedChars)
                : step.line;
            const showCursor =
              index === visibleCount - 1 &&
              (isReplaying || index === activePreset.steps.length - 1);

            return (
              <div
                key={`${activePreset.id}-${step.id}`}
                className={cn(
                  'whitespace-pre',
                  step.kind === 'prompt' && 'text-blue-400',
                  step.kind === 'info' && 'text-zinc-300',
                  step.kind === 'success' && 'text-emerald-400'
                )}
              >
                {text}
                {showCursor && (
                  <span
                    className="ml-1 inline-block h-3.5 w-2 animate-pulse bg-blue-400 align-middle"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
