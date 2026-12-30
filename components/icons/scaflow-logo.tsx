import { cn } from '@/lib/utils';

interface ScaflowLogoProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
  className?: string;
}

/**
 * ScaFlow brand mark: smooth interlocking vector ribbons forming a modern S-flow emblem.
 */
export function ScaflowLogo({
  size = 'md',
  showWordmark = true,
  className,
}: ScaflowLogoProps) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const svgSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-xl border border-app-border bg-surface text-app-text',
          boxSize
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={svgSize}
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
            stroke="var(--accent)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {showWordmark && (
        <span
          className={cn(
            'font-semibold tracking-tight text-app-text',
            size === 'sm' ? 'text-base' : 'text-base sm:text-lg'
          )}
        >
          Sca<span className="text-accent">Flow</span>
        </span>
      )}
    </span>
  );
}
