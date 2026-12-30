import { PixIcon, type PixIconName } from '@/components/icons/pix-icon';

const TECH_GROUPS: Array<{
  category: string;
  icon: PixIconName;
  items: Array<{ name: string; detail: string }>;
}> = [
  {
    category: 'Frontend',
    icon: 'layers',
    items: [
      { name: 'Next.js App Router', detail: 'Modern React SSR & routing' },
      { name: 'React + Vite', detail: 'Fast client-side SPA setup' },
    ],
  },
  {
    category: 'Backend',
    icon: 'terminal',
    items: [
      { name: 'Express.js', detail: 'REST API with /api/health & /api/hello' },
    ],
  },
  {
    category: 'Database',
    icon: 'database',
    items: [
      { name: 'PostgreSQL', detail: 'pg connection pool + starter schema.sql' },
    ],
  },
  {
    category: 'Additional tooling',
    icon: 'setting',
    items: [
      { name: 'TypeScript & JavaScript', detail: 'Full language choice' },
      { name: 'Tailwind CSS & Default CSS', detail: 'Styling preconfigured' },
      { name: 'npm workspaces', detail: 'Unified root npm run dev' },
    ],
  },
];

export function SupportedTechSection() {
  return (
    <section className="border-b border-dotted border-app-border px-4 py-12 sm:px-6">
      <div className="mb-6">
        <p className="mono text-xs uppercase tracking-wider text-accent">
          Supported stack
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-text sm:text-3xl">
          Choose only what you need
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TECH_GROUPS.map((group) => (
          <div key={group.category} className="dotted-card p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-dotted border-app-border pb-2.5">
              <PixIcon name={group.icon} className="h-4 w-4 text-accent" />
              <h3 className="mono text-xs font-medium uppercase tracking-wider text-text-secondary">
                {group.category}
              </h3>
            </div>
            <ul className="space-y-2.5">
              {group.items.map((item) => (
                <li key={item.name}>
                  <p className="text-sm font-medium text-app-text">{item.name}</p>
                  <p className="text-xs text-text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
