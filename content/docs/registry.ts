export interface DocPageMeta {
  slug: string;
  href: string;
  title: string;
  description: string;
  keywords: string[];
}

export const DOC_PAGES: DocPageMeta[] = [
  {
    slug: 'overview',
    href: '/docs',
    title: 'Overview',
    description: 'Introduction to Scaflow (create-scaflow) and its modular full-stack scaffolding.',
    keywords: ['scaflow', 'overview', 'cli', 'introduction', 'create-scaflow'],
  },
  {
    slug: 'getting-started',
    href: '/docs/getting-started',
    title: 'Getting Started',
    description: 'Scaffold, configure, and run your first full-stack project with Scaflow.',
    keywords: ['quick start', 'npx', 'dev', 'create', 'run'],
  },
  {
    slug: 'installation',
    href: '/docs/installation',
    title: 'Installation',
    description: 'Prerequisites, Node.js requirements, and running create-scaflow via npx.',
    keywords: ['install', 'node', 'npm', 'npx', 'prerequisites'],
  },
  {
    slug: 'commands',
    href: '/docs/commands',
    title: 'CLI Commands',
    description: 'Verified CLI arguments, flags (--help, --version), and interactive prompts.',
    keywords: ['commands', 'help', 'version', 'flags', 'prompts', 'clack'],
  },
  {
    slug: 'configuration',
    href: '/docs/configuration',
    title: 'Configuration',
    description: 'Environment variables (.env.example), CORS, API URLs, and PostgreSQL pooling.',
    keywords: ['env', 'environment', 'postgresql', 'database_url', 'cors', 'port'],
  },
  {
    slug: 'project-structure',
    href: '/docs/project-structure',
    title: 'Project Structure',
    description: 'Full-stack apps/ npm workspaces vs. single-layer project layouts.',
    keywords: ['structure', 'apps', 'api', 'web', 'workspaces', 'folders'],
  },
  {
    slug: 'examples',
    href: '/docs/examples',
    title: 'Examples',
    description: 'Practical stack combinations: Next.js + Express + PostgreSQL, Vite SPA, or API-only.',
    keywords: ['examples', 'nextjs', 'vite', 'express', 'postgresql', 'api'],
  },
  {
    slug: 'troubleshooting',
    href: '/docs/troubleshooting',
    title: 'Troubleshooting',
    description: 'Common issues with directory validation, PostgreSQL connection, and ports.',
    keywords: ['troubleshooting', 'errors', 'overwrite', 'postgres', 'port', 'cors'],
  },
];

export function getPrevNextDocs(currentHref: string): {
  prev: DocPageMeta | null;
  next: DocPageMeta | null;
} {
  const index = DOC_PAGES.findIndex((p) => p.href === currentHref);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? DOC_PAGES[index - 1] : null,
    next: index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null,
  };
}
