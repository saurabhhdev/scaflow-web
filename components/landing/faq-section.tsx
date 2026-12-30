'use client';

import { useState } from 'react';
import { PixIcon } from '@/components/icons/pix-icon';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    q: 'Does Scaflow overwrite existing files?',
    a: 'No. Scaflow validates the target directory before writing and refuses to overwrite an existing non-empty folder.',
  },
  {
    q: 'Can I generate only a frontend or only a backend?',
    a: 'Yes. Both Frontend and Backend prompts include a None option, so you can scaffold a standalone Next.js, React + Vite, or Express.js project.',
  },
  {
    q: 'How are frontend and backend connected when both are selected?',
    a: 'Express exposes GET /api/health and GET /api/hello with CORS configured, and the generated frontend fetches the API directly using NEXT_PUBLIC_API_URL or VITE_API_URL.',
  },
  {
    q: 'Do I have to install dependencies during CLI prompts?',
    a: 'No. The final prompt asks whether to run npm install immediately. If you decline, all files are still written and you can run npm install later.',
  },
  {
    q: 'Which package managers are supported?',
    a: 'Scaflow uses npm and npm workspaces for full-stack apps.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-app-border px-4 py-10 sm:px-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-2.5">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="dotted-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
              >
                <span className="text-sm font-medium text-app-text sm:text-base">
                  {item.q}
                </span>
                <PixIcon
                  name="chevron-down"
                  className={cn(
                    'h-4 w-4 shrink-0 text-text-muted transition-transform',
                    isOpen && 'rotate-180 text-accent'
                  )}
                />
              </button>
              {isOpen && (
                <div className="border-t border-dotted border-app-border px-4 py-3 text-sm leading-6 text-text-secondary">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
