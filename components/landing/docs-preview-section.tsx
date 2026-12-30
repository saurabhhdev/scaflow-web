import Link from 'next/link';
import { PixIcon } from '@/components/icons/pix-icon';

interface ChapterItem {
  num: string;
  href: string;
  title: string;
  description: string;
  topics: string[];
}

const LEFT_CHAPTERS: ChapterItem[] = [
  {
    num: '01',
    href: '/docs',
    title: 'Overview',
    description:
      'Architecture of create-scaflow, supported stack layers, and non-destructive directory checks.',
    topics: ['create-scaflow', 'v0.1.0', 'MIT'],
  },
  {
    num: '02',
    href: '/docs/getting-started',
    title: 'Getting Started',
    description:
      'Scaffold a workspace, copy .env.example, and launch frontend and backend together.',
    topics: ['npx create-scaflow', '.env', 'npm run dev'],
  },
  {
    num: '03',
    href: '/docs/installation',
    title: 'Installation',
    description:
      'Node.js 18+ and npm requirements, npx execution, and optional dependency installation.',
    topics: ['Node >=18', 'npm', 'npx'],
  },
  {
    num: '04',
    href: '/docs/commands',
    title: 'CLI Commands',
    description:
      'Positional project-name argument, --help and --version flags, and @clack/prompts flow.',
    topics: ['--help', '--version', 'prompts'],
  },
];

const RIGHT_CHAPTERS: ChapterItem[] = [
  {
    num: '05',
    href: '/docs/configuration',
    title: 'Configuration',
    description:
      'Environment variables, CORS origin wiring, /api/health, and PostgreSQL connection pooling.',
    topics: ['DATABASE_URL', 'CORS_ORIGIN', 'pg.Pool'],
  },
  {
    num: '06',
    href: '/docs/project-structure',
    title: 'Project Structure',
    description:
      'Full-stack npm workspaces under apps/api and apps/web vs. standalone single-layer layouts.',
    topics: ['apps/api', 'apps/web', 'workspaces'],
  },
  {
    num: '07',
    href: '/docs/examples',
    title: 'Examples',
    description:
      'End-to-end setups for Next.js + Express + PostgreSQL, React + Vite, and API verification.',
    topics: ['/api/health', '/api/hello', 'createdb'],
  },
  {
    num: '08',
    href: '/docs/troubleshooting',
    title: 'Troubleshooting',
    description:
      'Resolve non-empty directory guards, PostgreSQL connection errors, and local port conflicts.',
    topics: ['pg_isready', 'PORT', 'overwrite guard'],
  },
];

function ChapterRow({ num, href, title, description }: ChapterItem) {
  return (
    <Link
      href={href}
      className="group block px-4 py-4 transition-colors hover:bg-surface-subtle/60 sm:px-6"
    >
      <div className="flex items-baseline gap-2.5">
        <span className="mono shrink-0 text-xs text-accent">{num}</span>
        <span className="text-sm font-semibold text-app-text transition-colors group-hover:text-accent sm:text-base">
          {title}
        </span>
        <span
          className="flex-1 border-b border-dotted border-app-border"
          aria-hidden="true"
        />
        <PixIcon
          name="arrow-up-right"
          className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </div>
      <p className="mt-1.5 pl-7 text-xs leading-5 text-text-secondary">
        {description}
      </p>
    </Link>
  );
}

export function DocsPreviewSection() {
  return (
    <section className="border-b border-app-border">
      <div className="flex flex-col gap-2 border-b border-app-border px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
            Documentation
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Complete reference covering setup, CLI flags, environment config, and workspace layouts.
          </p>
        </div>

        <Link
          href="/docs"
          className="mono inline-flex items-center gap-1.5 text-xs text-text-secondary transition-colors hover:text-accent"
        >
          <PixIcon name="book" className="h-3.5 w-3.5 text-accent" />
          <span>Open full handbook</span>
          <PixIcon name="arrow-up-right" className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Full-bleed two-page open-book spread */}
      <div className="grid grid-cols-1 divide-y divide-app-border md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="divide-y divide-app-border/70">
          {LEFT_CHAPTERS.map((chapter) => (
            <ChapterRow key={chapter.href} {...chapter} />
          ))}
        </div>

        <div className="divide-y divide-app-border/70">
          {RIGHT_CHAPTERS.map((chapter) => (
            <ChapterRow key={chapter.href} {...chapter} />
          ))}
        </div>
      </div>
    </section>
  );
}
