import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagicButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
}

/**
 * Pushable 3D MagicButton: lifts on hover and dips into its layered 3D base on press.
 */
export function MagicButton({
  children,
  variant = 'secondary',
  href,
  external,
  onClick,
  type = 'button',
  className,
  ariaLabel,
  ariaExpanded,
}: MagicButtonProps) {
  const isPrimary = variant === 'primary';

  const outerClasses = cn(
    'group relative inline-flex cursor-pointer select-none rounded-xl p-[1px] transition-colors duration-150',
    isPrimary
      ? 'bg-[#1d4ed8] hover:bg-[#3b82f6]/80'
      : 'bg-app-border hover:bg-accent/50',
    className
  );

  const innerContent = (
    <>
      {/* 3D layered base */}
      <span
        className={cn(
          'pointer-events-none absolute inset-0 translate-y-[3px] rounded-xl transition-colors duration-150',
          isPrimary
            ? 'bg-[#1e3a8a] group-hover:bg-[#1e40af]'
            : 'bg-app-border/80 group-hover:bg-accent/40'
        )}
        aria-hidden="true"
      />
      {/* Pushable top face */}
      <span
        className={cn(
          'relative inline-flex w-full items-center justify-center gap-2 rounded-[11px] px-5 py-2.5 text-sm font-medium transition-[transform,background-color] duration-150 -translate-y-[2px] group-hover:-translate-y-[3px] group-active:translate-y-[1px]',
          isPrimary
            ? 'bg-[#2563eb] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:bg-[#1d4ed8]'
            : 'bg-surface text-app-text shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group-hover:bg-surface-subtle'
        )}
      >
        {children}
      </span>
    </>
  );

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={outerClasses}
      >
        {innerContent}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={outerClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      className={outerClasses}
    >
      {innerContent}
    </button>
  );
}
