import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Installation',
  description: 'System requirements and how to run create-scaflow.',
};

const TOC: TocItem[] = [
  { id: 'requirements', label: 'Prerequisites' },
  { id: 'run-with-npx', label: 'Run with npx' },
  { id: 'install-behavior', label: 'Dependency installation' },
];

export default function InstallationPage() {
  return (
    <DocsLayout
      title="Installation"
      description="Prerequisites and ways to invoke Scaflow without global installation."
      toc={TOC}
    >
      <section id="requirements" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">Prerequisites</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-text-secondary">
          <li>
            <strong className="text-app-text">Node.js 18.0.0+</strong> (defined
            in <code className="mono text-app-text">engines.node</code>)
          </li>
          <li>
            <strong className="text-app-text">npm</strong> for workspace
            management and dependency installation
          </li>
          <li>
            <strong className="text-app-text">PostgreSQL</strong> (optional —
            only required if selected)
          </li>
        </ul>
        <CodeBlock
          label="Verify environment"
          lang="bash"
          code={`node -v
npm -v`}
        />
      </section>

      <section id="run-with-npx" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">Run with npx</h2>
        <p className="text-sm leading-6 text-text-secondary">
          No global install is required. Run{' '}
          <code className="mono text-app-text">create-scaflow</code> directly
          with <code className="mono text-app-text">npx</code>:
        </p>
        <CodeBlock
          label="Interactive mode"
          lang="bash"
          code={`npx create-scaflow`}
        />
        <CodeBlock
          label="With project name"
          lang="bash"
          code={`npx create-scaflow my-project`}
        />
      </section>

      <section id="install-behavior" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Dependency installation
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          At the final prompt, Scaflow asks whether to run{' '}
          <code className="mono text-app-text">npm install</code> automatically.
        </p>
        <Callout type="tip">
          Skipping <code className="mono text-app-text">npm install</code> lets
          you inspect generated files immediately and install dependencies later
          with <code className="mono text-app-text">npm install</code>.
        </Callout>
      </section>
    </DocsLayout>
  );
}
