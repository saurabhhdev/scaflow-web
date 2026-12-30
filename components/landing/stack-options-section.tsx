import { Icon, type IconName } from 'pix-icons-lib';

interface StackOptionItem {
  label: string;
  icon?: IconName;
  variant?: 'color' | 'mono';
  muted?: boolean;
}

const STACK_GROUPS: Array<{
  layer: string;
  options: StackOptionItem[];
}> = [
  {
    layer: 'Frontend',
    options: [
      { label: 'Next.js App Router', icon: 'nextjs', variant: 'mono' },
      { label: 'React + Vite', icon: 'react', variant: 'color' },
      { label: 'None', muted: true },
    ],
  },
  {
    layer: 'Backend',
    options: [
      { label: 'Express.js', icon: 'express', variant: 'mono' },
      { label: 'None', muted: true },
    ],
  },
  {
    layer: 'Database',
    options: [
      { label: 'PostgreSQL', icon: 'database', variant: 'color' },
      { label: 'None', muted: true },
    ],
  },
  {
    layer: 'Language',
    options: [
      { label: 'TypeScript', icon: 'typescript', variant: 'color' },
      { label: 'JavaScript', icon: 'javascript', variant: 'color' },
    ],
  },
  {
    layer: 'Styling',
    options: [
      { label: 'Tailwind CSS', icon: 'tailwindcss', variant: 'color' },
      { label: 'CSS', icon: 'css3', variant: 'color' },
    ],
  },
  {
    layer: 'Package Manager',
    options: [{ label: 'npm', icon: 'npm', variant: 'color' }],
  },
];

export function StackOptionsSection() {
  return (
    <section className="border-b border-app-border">
      <div className="border-b border-app-border px-4 py-6 sm:px-6">
        <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
          Stack Options
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Every choice available during the interactive CLI setup.
        </p>
      </div>

      <div className="divide-y divide-app-border">
        {STACK_GROUPS.map((group) => (
          <div
            key={group.layer}
            className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <span className="mono text-xs uppercase tracking-wider text-text-muted">
              {group.layer}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {group.options.map((opt) => (
                <span
                  key={`${group.layer}-${opt.label}`}
                  className={
                    opt.muted
                      ? 'mono inline-flex items-center rounded-lg border border-app-border/50 px-3 py-1.5 text-xs text-text-muted'
                      : 'inline-flex items-center gap-2 rounded-lg border border-app-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-app-text sm:text-sm'
                  }
                >
                  {opt.icon && (
                    <Icon
                      name={opt.icon}
                      variant={opt.variant ?? 'color'}
                      animated={false}
                      color="currentColor"
                      className="size-4"
                    />
                  )}
                  <span>{opt.label}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
