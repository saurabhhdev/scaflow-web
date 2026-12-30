import { PixIcon, type PixIconName } from '@/components/icons/pix-icon';

const MARQUEE_ITEMS: Array<{
  name: string;
  role: string;
  icon: PixIconName;
}> = [
  { name: 'Next.js App Router', role: 'Frontend', icon: 'nextjs' },
  { name: 'React + Vite', role: 'Frontend', icon: 'react' },
  { name: 'Express.js', role: 'Backend', icon: 'express' },
  { name: 'PostgreSQL', role: 'Database', icon: 'database' },
  { name: 'TypeScript', role: 'Language', icon: 'typescript' },
  { name: 'JavaScript', role: 'Language', icon: 'javascript' },
  { name: 'Tailwind CSS', role: 'Styling', icon: 'tailwindcss' },
  { name: 'Default CSS', role: 'Styling', icon: 'css3' },
  { name: 'Node.js & npm', role: 'Runtime', icon: 'nodejs' },
  { name: 'npm workspaces', role: 'Tooling', icon: 'npm' },
];

export function StackMarqueeSection() {
  const trackItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Supported technologies"
      className="border-b border-dotted border-app-border py-10"
    >
      <div className="mb-6 px-4 sm:px-6">
        <p className="mono text-xs uppercase tracking-wider text-accent">
          Supported stack
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-text sm:text-3xl">
          Choose only what you need
        </h2>
      </div>

      <div className="marquee-container marquee-mask overflow-hidden">
        <div className="marquee-track gap-3 px-4">
          {trackItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="dotted-card inline-flex shrink-0 items-center gap-2.5 px-3.5 py-2.5"
            >
              <PixIcon
                name={item.icon}
                variant="color"
                className="h-5 w-5"
              />
              <span className="text-sm font-medium text-app-text">
                {item.name}
              </span>
              <span className="mono text-[11px] text-text-muted">
                · {item.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
