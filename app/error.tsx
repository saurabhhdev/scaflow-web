'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { MagicButton } from '@/components/ui/magic-button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="px-4 py-16 text-center">
      <p className="mono text-xs uppercase tracking-wider text-accent">
        Unexpected error
      </p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-app-text">
        Something went wrong
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
        The page encountered an error while rendering. You can try again or
        return to the homepage.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <MagicButton onClick={reset}>Try again</MagicButton>
        <Link href="/" className="dotted-card px-4 py-2 text-sm text-app-text">
          Home
        </Link>
      </div>
    </div>
  );
}
