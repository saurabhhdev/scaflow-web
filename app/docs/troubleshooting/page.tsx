import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Troubleshooting',
  description: 'Solutions for common setup and runtime issues with Scaflow.',
};

const TOC: TocItem[] = [
  { id: 'non-empty-dir', label: 'Non-empty directory' },
  { id: 'postgres-connection', label: 'PostgreSQL connection' },
  { id: 'port-in-use', label: 'Port already in use' },
];

export default function TroubleshootingPage() {
  return (
    <DocsLayout
      title="Troubleshooting"
      description="Solutions for common validation, database, and local port issues."
      toc={TOC}
    >
      <section id="non-empty-dir" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Target directory is not empty
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Scaflow never overwrites existing files. Choose a new project name or
          remove existing files from the target folder before running{' '}
          <code className="mono text-app-text">create-scaflow</code>.
        </p>
      </section>

      <section id="postgres-connection" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          PostgreSQL connection refused
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Confirm PostgreSQL is running locally and that{' '}
          <code className="mono text-app-text">DATABASE_URL</code> in{' '}
          <code className="mono text-app-text">.env</code> matches your local
          credentials and database name.
        </p>
        <CodeBlock
          label="Check PostgreSQL"
          lang="bash"
          code={`pg_isready`}
        />
      </section>

      <section id="port-in-use" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Port already in use
        </h2>
        <Callout type="tip">
          Update <code className="mono text-app-text">PORT</code> and{' '}
          <code className="mono text-app-text">NEXT_PUBLIC_API_URL</code> (or{' '}
          <code className="mono text-app-text">VITE_API_URL</code>) in{' '}
          <code className="mono text-app-text">.env</code> if port 4000 is
          already occupied.
        </Callout>
      </section>
    </DocsLayout>
  );
}
