import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'CLI Commands',
  description: 'Verified CLI arguments, flags, and prompt sequence for create-scaflow.',
};

const TOC: TocItem[] = [
  { id: 'usage', label: 'Usage & syntax' },
  { id: 'flags', label: 'Flags' },
  { id: 'prompts', label: 'Interactive prompts' },
];

export default function CommandsPage() {
  return (
    <DocsLayout
      title="CLI Commands"
      description="Reference for every supported command-line argument, flag, and interactive prompt."
      toc={TOC}
    >
      <section id="usage" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">Usage &amp; syntax</h2>
        <CodeBlock
          label="Syntax"
          lang="bash"
          code={`npx create-scaflow [project-name] [options]`}
        />
        <p className="text-sm leading-6 text-text-secondary">
          Passing <code className="mono text-app-text">project-name</code> skips
          the first prompt and validates the directory name immediately.
        </p>
      </section>

      <section id="flags" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">Flags</h2>
        <CodeBlock
          label="Help & version"
          lang="bash"
          code={`npx create-scaflow --help     # or -h
npx create-scaflow --version  # or -v`}
        />
        <Callout type="warning">
          Passing unknown flags (e.g. <code className="mono text-app-text">--unknown</code>)
          or extra positional arguments exits with an explicit error before
          writing any files.
        </Callout>
      </section>

      <section id="prompts" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Interactive prompts
        </h2>
        <CodeBlock
          label="Prompt sequence"
          lang="text"
          code={`1. Project name         (skipped if provided as CLI argument)
2. Frontend             Next.js App Router | React + Vite | None
3. Backend              Express.js | None
4. Database             PostgreSQL | None
5. Language             TypeScript | JavaScript
6. Styling              Tailwind CSS | Default CSS (when Frontend != None)
7. Install dependencies Yes | No (runs npm install)`}
        />
      </section>
    </DocsLayout>
  );
}
