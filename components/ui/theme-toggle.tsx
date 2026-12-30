'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { PixIcon } from '@/components/icons/pix-icon';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isEditable || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() === 'd') {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resolvedTheme, setTheme]);

  const isDark = mounted ? resolvedTheme === 'dark' : true;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="tactile-btn h-9 w-9 text-sm"
      title="Toggle theme (d)"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <PixIcon name={isDark ? 'moon' : 'sun'} className="h-4 w-4" />
    </button>
  );
}
