'use client';

import { Icon as PixLibIcon, type IconName as PixLibIconName } from 'pix-icons-lib';
import { cn } from '@/lib/utils';

export type PixIconName =
  | 'terminal'
  | 'folder'
  | 'folder-open'
  | 'file'
  | 'file-code'
  | 'database'
  | 'check'
  | 'copy'
  | 'search'
  | 'sun'
  | 'moon'
  | 'book'
  | 'layers'
  | 'zap'
  | 'info'
  | 'alert'
  | 'github'
  | 'npm'
  | 'menu'
  | 'close'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'external-link'
  | 'repeat'
  | 'setting'
  | 'right-arrow'
  | 'left-arrow'
  | 'arrow-up-right'
  | 'nextjs'
  | 'react'
  | 'express'
  | 'typescript'
  | 'javascript'
  | 'tailwindcss'
  | 'css3'
  | 'nodejs';

const ICON_MAP: Record<PixIconName, PixLibIconName> = {
  terminal: 'terminal',
  folder: 'folder',
  'folder-open': 'folder-open',
  file: 'file',
  'file-code': 'file-code',
  database: 'database',
  check: 'check',
  copy: 'copy',
  search: 'search',
  sun: 'sun',
  moon: 'moon',
  book: 'book-open',
  layers: 'layers',
  zap: 'bolt',
  info: 'info',
  alert: 'alert-triangle',
  github: 'github',
  npm: 'npm',
  menu: 'menu',
  close: 'close',
  'chevron-right': 'chevron-right',
  'chevron-left': 'chevron-left',
  'chevron-down': 'chevron-down',
  'external-link': 'external-link',
  repeat: 'repeat',
  setting: 'settings',
  'right-arrow': 'arrow-right',
  'left-arrow': 'arrow-left',
  'arrow-up-right': 'arrow-up-right',
  nextjs: 'nextjs',
  react: 'react',
  express: 'express',
  typescript: 'typescript',
  javascript: 'javascript',
  tailwindcss: 'tailwindcss',
  css3: 'css3',
  nodejs: 'nodejs',
};

interface PixIconProps {
  name: PixIconName;
  variant?: 'mono' | 'outline' | 'solid' | 'color';
  animated?: boolean;
  className?: string;
  label?: string;
}

/**
 * Official PIX pixel-art icon wrapper powered by `pix-icons-lib`.
 */
export function PixIcon({
  name,
  variant = 'mono',
  animated = true,
  className,
  label,
}: PixIconProps) {
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center', className ?? 'h-4 w-4')}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      <PixLibIcon
        name={ICON_MAP[name]}
        variant={variant}
        animated={animated}
        className="h-full w-full"
        color="currentColor"
      />
    </span>
  );
}
