import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Project Structure',
  description: 'Full-stack npm workspaces layout vs. single-layer project layout.',
};

const TOC: TocItem[] = [
  { id: 'full-stack', label: 'Full-stack layout' },
  { id: 'single-layer', label: 'Single-layer layout' },
];

export default function ProjectStructurePage() {
  return (
    <DocsLayout
      title="Project Structure"
      description="How Scaflow organizes files for full-stack workspaces and single-layer projects."
      toc={TOC}
    >
      <section id="full-stack" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Full-stack layout (Frontend + Backend)
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          When both a frontend and Express.js backend are selected, Scaflow
          creates an npm workspaces monorepo under{' '}
          <code className="mono text-app-text">apps/</code>:
        </p>
        <CodeBlock
          label="Full-stack tree"
          lang="text"
          code={`my-project/
├── apps/
│   ├── api/          # Express.js backend (+ PostgreSQL pool/schema if selected)
│   └── web/          # Next.js App Router or React + Vite frontend
├── .env.example
├── .gitignore
├── package.json      # npm workspaces + root npm run dev
└── README.md`}
        />
      </section>

      <section id="single-layer" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Single-layer layout (Frontend-only or Backend-only)
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          When only one layer is selected, Scaflow generates a clean single
          package directly at <code className="mono text-app-text">my-project/</code>{' '}
          without an <code className="mono text-app-text">apps/</code> wrapper.
        </p>
        <CodeBlock
          label="Frontend-only tree"
          lang="text"
          code={`my-project/
├── src/
├── .env.example
├── .gitignore
├── package.json
└── README.md`}
        />
      </section>
    </DocsLayout>
  );
}
