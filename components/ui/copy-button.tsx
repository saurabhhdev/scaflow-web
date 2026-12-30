'use client';

import { useState } from 'react';
import { PixIcon } from '@/components/icons/pix-icon';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  label = 'copy',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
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
      aria-label={`Copy ${label}`}
      className={cn(
        'mono inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-app-border bg-surface px-2.5 py-1 text-xs text-text-secondary transition-colors hover:border-accent hover:text-app-text',
        className
      )}
    >
      <PixIcon
        name={copied ? 'check' : 'copy'}
        className={cn('h-3.5 w-3.5', copied && 'text-success')}
      />
      <span className={cn(copied && 'text-success')}>
        {copied ? 'copied' : label}
      </span>
    </button>
  );
}
