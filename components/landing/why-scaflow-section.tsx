import { PixIcon, type PixIconName } from '@/components/icons/pix-icon';

const BENEFITS: Array<{
  icon: PixIconName;
  title: string;
  description: string;
}> = [
  {
    icon: 'zap',
    title: 'Faster project setup',
    description:
      'Go from an empty directory to a structured workspace in seconds with interactive prompts.',
  },
  {
    icon: 'file-code',
    title: 'Less boilerplate',
    description:
      'Skips unused layers completely — generate only the frontend, backend, and database you select.',
  },
  {
    icon: 'folder-open',
    title: 'Consistent project structure',
    description:
      'Full-stack apps live cleanly under apps/web and apps/api with a single root npm run dev command.',
  },
  {
    icon: 'setting',
    title: 'Configurable stack',
    description:
      'Pick TypeScript or JavaScript, Tailwind CSS or CSS, and optional PostgreSQL pooling.',
  },
  {
    icon: 'check',
    title: 'Developer-friendly workflow',
    description:
      'Validates directory names, never overwrites existing files, and makes npm install optional.',
  },
];

export function WhyScaflowSection() {
  return (
    <section className="border-b border-app-border">
      <div className="border-b border-app-border px-4 py-6 sm:px-6">
        <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
          Why Scaflow
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Generate only the layers your project needs, without boilerplate.
        </p>
      </div>

      <div className="divide-y divide-app-border">
        {BENEFITS.map((item) => (
          <div
            key={item.title}
            className="group flex items-start gap-4 px-4 py-4 transition-colors hover:bg-surface-subtle/50 sm:px-6"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-app-border bg-surface-subtle text-app-text transition-colors group-hover:border-accent group-hover:text-accent">
              {item.title === 'Less boilerplate' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  shapeRendering="geometricPrecision"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <style>{`@media (prefers-reduced-motion:no-preference){@keyframes pix-file-code-part-0{0%,0%{transform:none}46%{transform:translate(-1px,0px)}92%,100%{transform:none}}.pix-file-code-part-0{transform-origin:12px 12px;animation:pix-file-code-part-0 468ms cubic-bezier(.37,0,.63,1) infinite}@keyframes pix-file-code-part-1{0%,0%{transform:none}46%{transform:translate(1px,0px)}92%,100%{transform:none}}.pix-file-code-part-1{transform-origin:12px 12px;animation:pix-file-code-part-1 468ms cubic-bezier(.37,0,.63,1) infinite}}`}</style>
                  <g>
                    <path
                      fill="currentColor"
                      d="M3 1h12v2h-12ZM15 2h1v3h-1ZM3 3h2v20h-2ZM13 3h2v6h-2ZM16 3h1v3h-1ZM17 4h1v5h-1ZM18 5h1v4h-1ZM19 6h1v17h-1ZM15 7h2v2h-2ZM20 7h1v16h-1ZM5 21h14v2h-14Z"
                    />
                  </g>
                  <g className="pix-file-code-part-0">
                    <path
                      fill="currentColor"
                      d="M9 11h2v2h-2ZM8 12h1v6h-1ZM7 13h1v4h-1ZM9 13h1v1h-1ZM6 14h1v2h-1ZM9 16h1v3h-1ZM10 17h1v2h-1Z"
                    />
                  </g>
                  <g className="pix-file-code-part-1">
                    <path
                      fill="currentColor"
                      d="M13 11h2v2h-2ZM15 12h1v6h-1ZM14 13h1v1h-1ZM16 13h1v4h-1ZM17 14h1v2h-1ZM14 16h1v3h-1ZM13 17h1v2h-1Z"
                    />
                  </g>
                </svg>
              ) : (
                <PixIcon name={item.icon} className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0 pt-0.5">
              <h3 className="text-sm font-medium text-app-text sm:text-base">
                {item.title}
              </h3>
              <p className="mt-0.5 text-sm leading-6 text-text-secondary">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
