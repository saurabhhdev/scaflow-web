import type { Metadata } from 'next';
import { DocsLayout, type TocItem } from '@/components/docs/docs-layout';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Examples',
  description: 'Common Scaflow stack combinations and API verification examples.',
};

const TOC: TocItem[] = [
  { id: 'nextjs-express-pg', label: 'Next.js + Express + PostgreSQL' },
  { id: 'vite-express', label: 'React + Vite + Express' },
  { id: 'verify-api', label: 'Verify API endpoints' },
];

export default function ExamplesPage() {
  return (
    <DocsLayout
      title="Examples"
      description="Real stack combinations supported by create-scaflow and how to run them."
      toc={TOC}
    >
      <section id="nextjs-express-pg" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Next.js + Express + PostgreSQL (TypeScript)
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Ideal for full-stack web apps with SSR, REST API endpoints, and a
          PostgreSQL database pool:
        </p>
        <CodeBlock
          label="Scaffold & run"
          lang="bash"
          code={`npx create-scaflow my-fullstack-app
cd my-fullstack-app
cp .env.example .env
createdb my_fullstack_app
npm run dev`}
        />
      </section>

      <section id="vite-express" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          React + Vite + Express
        </h2>
        <p className="text-sm leading-6 text-text-secondary">
          Select <code className="mono text-app-text">React + Vite</code> for
          the frontend and <code className="mono text-app-text">Express.js</code>{' '}
          for the backend to get a fast SPA paired with a Node API.
        </p>
      </section>

      <section id="verify-api" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-app-text">
          Verify API endpoints
        </h2>
        <CodeBlock
          label="Check health & hello routes"
          lang="bash"
          code={`curl http://localhost:4000/api/health
curl http://localhost:4000/api/hello`}
        />
      </section>
    </DocsLayout>
  );
}
