import Link from 'next/link';
import { MagicButton } from '@/components/ui/magic-button';

export default function NotFound() {
  return (
    <div className="px-4 py-16 text-center">
      <p className="mono text-xs uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-app-text">
        Page not found
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
        The requested route does not exist. Head back to the Scaflow homepage
        or open the documentation.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <MagicButton href="/">Back to home</MagicButton>
        <Link
          href="/docs"
          className="dotted-card px-4 py-2 text-sm text-app-text"
        >
          Documentation
        </Link>
      </div>
    </div>
  );
}
