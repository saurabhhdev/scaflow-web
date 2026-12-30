import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Configuration',
  description: 'Environment variables, CORS, and PostgreSQL configuration in Scaflow.',
};

const TOC: TocItem[] = [
  { id: 'env-vars', label: 'Environment variables' },
  { id: 'postgresql', label: 'PostgreSQL setup' },
  { id: 'api-wiring', label: 'Frontend & API wiring' },
];

export default function ConfigurationPage() {
  return (
    <DocsLayout
      title="Configuration"
      description="How environment variables, CORS, and PostgreSQL pooling are configured in generated projects."
      toc={TOC}
    >
      <section id="env-vars" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Environment variables
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Scaflow generates a root{' '}
          <code className="mono text-app-text">.env.example</code> tailored to
          your stack. Copy it to <code className="mono text-app-text">.env</code>{' '}
          before starting the servers.
        </p>
        <CodeBlock
          label=".env.example"
          lang="dotenv"
          code={`PORT=4000
CORS_ORIGIN=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/my_project`}
        />
      </section>

      <section id="postgresql" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          PostgreSQL setup
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          When PostgreSQL is selected, Scaflow generates a{' '}
          <code className="mono text-app-text">pg</code> connection pool and a
          starter <code className="mono text-app-text">schema.sql</code>.
        </p>
        <CodeBlock
          label="Create local database"
          lang="bash"
          code={`createdb my_project`}
        />
      </section>

      <section id="api-wiring" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Frontend &amp; API wiring
        </h2>
        <Callout type="note">
          Express exposes <code className="mono text-app-text">/api/health</code>{' '}
          and <code className="mono text-app-text">/api/hello</code>, and the
          generated frontend fetches them directly.
        </Callout>
      </section>
    </DocsLayout>
  );
}
