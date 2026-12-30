import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Getting Started',
  description: 'Step-by-step walkthrough to scaffold and run your first Scaflow project.',
};

const TOC: TocItem[] = [
  { id: 'create-workspace', label: 'Create your workspace' },
  { id: 'configure-env', label: 'Configure environment' },
  { id: 'run-dev', label: 'Start development' },
];

export default function GettingStartedPage() {
  return (
    <DocsLayout
      title="Getting Started"
      description="Go from an empty directory to a running full-stack workspace in three steps."
      toc={TOC}
    >
      <section id="create-workspace" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          1. Create your workspace
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Run Scaflow with <code className="mono text-app-text">npx</code> and
          follow the interactive prompts to pick your stack.
        </p>
        <CodeBlock
          label="Create project"
          lang="bash"
          code={`npx create-scaflow my-project`}
        />
      </section>

      <section id="configure-env" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          2. Configure environment variables
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Enter your new folder and copy{' '}
          <code className="mono text-app-text">.env.example</code> to{' '}
          <code className="mono text-app-text">.env</code>.
        </p>
        <CodeBlock
          label="Copy env file"
          lang="bash"
          code={`cd my-project
cp .env.example .env`}
        />
        <Callout type="note">
          If you declined automatic dependency installation during the prompts,
          run <code className="mono text-app-text">npm install</code> before
          starting the dev server.
        </Callout>
      </section>

      <section id="run-dev" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          3. Start development
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Run the root dev command. For full-stack workspaces, both frontend and
          backend launch concurrently.
        </p>
        <CodeBlock label="Start dev server" lang="bash" code={`npm run dev`} />
      </section>
    </DocsLayout>
  );
}
