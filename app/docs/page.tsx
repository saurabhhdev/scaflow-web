import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { Callout } from '@/components/docs/callout';
import { CodeBlock } from '@/components/ui/code-block';
import { DOC_PAGES } from '@/content/docs/registry';

export const metadata: Metadata = {
  title: 'Documentation',
  description: 'Complete documentation for Scaflow (create-scaflow).',
};

const TOC: TocItem[] = [
  { id: 'what-is-scaflow', label: 'What is Scaflow?' },
  { id: 'supported-options', label: 'Supported options' },
  { id: 'explore-guides', label: 'Explore guides' },
];

export default function DocsOverviewPage() {
  return (
    <DocsLayout
      title="Documentation"
      description="Learn how to scaffold, configure, and run full-stack web applications with Scaflow."
      toc={TOC}
    >
      <section id="what-is-scaflow" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          What is Scaflow?
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Scaflow (<code className="mono text-app-text">create-scaflow</code>)
          is a lightweight interactive CLI for scaffolding full-stack web
          applications. Instead of forcing a monolithic boilerplate, it lets you
          select only the frontend, backend, database, language, and styling
          options your project actually needs.
        </p>
        <CodeBlock
          label="Quick start"
          lang="bash"
          code={`npx create-scaflow my-project`}
        />
      </section>

      <section id="supported-options" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Supported options
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-text-secondary">
          <li>
            <strong className="text-app-text">Frontend:</strong> Next.js App
            Router, React + Vite, or None
          </li>
          <li>
            <strong className="text-app-text">Backend:</strong> Express.js or
            None
          </li>
          <li>
            <strong className="text-app-text">Database:</strong> PostgreSQL (
            <code className="mono text-app-text">pg</code>) or None
          </li>
          <li>
            <strong className="text-app-text">Language:</strong> TypeScript or
            JavaScript
          </li>
          <li>
            <strong className="text-app-text">Styling:</strong> Tailwind CSS or
            Default CSS
          </li>
          <li>
            <strong className="text-app-text">Package manager:</strong> npm
          </li>
        </ul>

        <Callout type="tip" title="Safe by default">
          Scaflow validates target directories before writing and never
          overwrites existing files.
        </Callout>
      </section>

      <section id="explore-guides" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Explore guides
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DOC_PAGES.filter((p) => p.href !== '/docs').map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="dotted-card p-3.5"
            >
              <p className="text-sm font-medium text-app-text">{page.title}</p>
              <p className="mt-1 text-xs leading-5 text-text-secondary">
                {page.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </DocsLayout>
  );
}
