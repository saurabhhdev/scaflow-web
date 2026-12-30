import { Icon, type IconName } from 'pix-icons-lib';
import { PixIcon } from '@/components/icons/pix-icon';
import { CommandBox } from '@/components/ui/command-box';
import { MagicButton } from '@/components/ui/magic-button';
import { SITE_CONFIG } from '@/lib/constants';

const MARQUEE_ITEMS: Array<{
  name: string;
  icon: IconName;
}> = [
  { name: 'Next.js App Router', icon: 'nextjs' },
  { name: 'React + Vite', icon: 'react' },
  { name: 'Express.js', icon: 'express' },
  { name: 'PostgreSQL', icon: 'database' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'CSS', icon: 'css3' },
  { name: 'Node.js & npm', icon: 'nodejs' },
  { name: 'npm workspaces', icon: 'npm' },
];

const SCATTERED_STACK_LOGOS: Array<{
  name: IconName;
  variant: 'color' | 'mono';
  positionClass: string;
}> = [
  {
    name: 'nextjs',
    variant: 'mono',
    positionClass: 'top-6 left-8 -rotate-12',
  },
  {
    name: 'react',
    variant: 'color',
    positionClass: 'top-6 right-8 rotate-12',
  },
  {
    name: 'express',
    variant: 'mono',
    positionClass: 'top-36 left-16 rotate-6',
  },
  {
    name: 'database',
    variant: 'color',
    positionClass: 'top-36 right-16 -rotate-6',
  },
  {
    name: 'typescript',
    variant: 'color',
    positionClass: 'top-64 left-6 -rotate-6',
  },
  {
    name: 'tailwindcss',
    variant: 'color',
    positionClass: 'top-64 right-6 rotate-6',
  },
];

export function HeroSection() {
  const trackItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="relative overflow-hidden border-b border-app-border bg-app-bg pt-14 pb-10 text-center sm:pt-20 sm:pb-12">
      {/* Symmetrically scattered stack logos, visible in both light and dark modes */}
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
        aria-hidden="true"
      >
        {SCATTERED_STACK_LOGOS.map((logo) => (
          <div
            key={logo.name}
            className={`absolute text-app-text opacity-35 dark:opacity-40 ${logo.positionClass}`}
          >
            <Icon
              name={logo.name}
              variant={logo.variant}
              animated={false}
              color="currentColor"
              className="size-12 sm:size-14"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 px-4 sm:px-6">
        <p className="mono mx-auto inline-flex items-center gap-2 text-xs text-text-muted">
          <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
          <span>
            {SITE_CONFIG.packageName} v{SITE_CONFIG.version} · open source
          </span>
        </p>

        <h1 className="mx-auto mt-5 max-w-2xl text-3xl leading-[1.12] font-semibold tracking-tight text-app-text sm:text-5xl">
          Scaffold your next project in{' '}
          <span className="text-accent">seconds</span>.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
          {SITE_CONFIG.description}
        </p>

        <div className="mx-auto mt-7 max-w-md">
          <CommandBox command={SITE_CONFIG.installCommand} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <MagicButton href="/docs/getting-started" variant="primary">
            <span>Get Started</span>
            <PixIcon name="right-arrow" className="h-4 w-4" />
          </MagicButton>

          <MagicButton href={SITE_CONFIG.githubUrl} external variant="secondary">
            <PixIcon name="github" className="h-4 w-4" />
            <span>GitHub</span>
          </MagicButton>
        </div>
      </div>

      {/* Supported stack marquee inside hero */}
      <div
        aria-label="Supported technologies"
        className="marquee-container marquee-mask relative z-10 mt-10 overflow-hidden"
      >
        <div className="marquee-track gap-6 px-4">
          {trackItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 py-1.5 opacity-85 transition-opacity hover:opacity-100"
            >
              <Icon
                name={item.icon}
                variant="color"
                animated={false}
                className="size-6"
              />
              <span className="text-sm font-medium text-app-text">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
