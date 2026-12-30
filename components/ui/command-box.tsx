'use client';

import { useState } from 'react';
import { PixIcon } from '@/components/icons/pix-icon';
import { cn } from '@/lib/utils';

interface CommandBoxProps {
  command: string;
  className?: string;
}

export function CommandBox({ command, className }: CommandBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy command: ${command}`}
      className={cn(
        'dotted-card flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-surface-subtle',
        className
      )}
    >
      <span className="mono min-w-0 truncate text-xs text-app-text sm:text-sm">
        <span className="mr-2 select-none text-accent">$</span>
        {command}
      </span>
      <span className="mono inline-flex shrink-0 items-center gap-1.5 text-xs text-text-muted">
        <PixIcon
          name={copied ? 'check' : 'copy'}
          className={cn('h-3.5 w-3.5', copied && 'text-success')}
        />
        <span className={cn('hidden sm:inline', copied && 'text-success')}>
          {copied ? 'copied' : 'copy'}
        </span>
      </span>
    </button>
  );
}
