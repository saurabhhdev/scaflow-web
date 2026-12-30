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
    positionClass: 'top-3 left-3 sm:top-6 sm:left-6 md:left-8 -rotate-12',
  },
  {
    name: 'react',
    variant: 'color',
    positionClass: 'top-3 right-3 sm:top-6 sm:right-6 md:right-8 rotate-12',
  },
  {
    name: 'express',
    variant: 'mono',
    positionClass: 'top-44 left-2 sm:top-36 sm:left-8 md:left-16 rotate-6',
  },
  {
    name: 'database',
    variant: 'color',
    positionClass: 'top-44 right-2 sm:top-36 sm:right-8 md:right-16 -rotate-6',
  },
  {
    name: 'typescript',
    variant: 'color',
    positionClass: 'bottom-20 left-3 sm:bottom-auto sm:top-64 sm:left-6 -rotate-6',
  },
  {
    name: 'tailwindcss',
    variant: 'color',
    positionClass: 'bottom-20 right-3 sm:bottom-auto sm:top-64 sm:right-6 rotate-6',
  },
];

export function HeroSection() {
  const trackItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="relative overflow-hidden border-b border-app-border bg-app-bg pt-14 pb-10 text-center sm:pt-20 sm:pb-12">
      {/* Symmetrically scattered stack logos, visible across mobile, tablet, and desktop */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {SCATTERED_STACK_LOGOS.map((logo) => (
          <div
            key={logo.name}
            className={`absolute text-app-text opacity-20 sm:opacity-30 md:opacity-35 dark:opacity-25 sm:dark:opacity-35 md:dark:opacity-40 ${logo.positionClass}`}
          >
            <Icon
              name={logo.name}
              variant={logo.variant}
              animated={false}
              color="currentColor"
              className="size-7 sm:size-11 md:size-14"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 px-4 sm:px-6">
        <h1 className="mx-auto max-w-2xl text-3xl leading-[1.15] font-semibold tracking-tight text-app-text sm:text-5xl">
          Scaffold your stack,
          <span className="mt-1 block text-accent">skip the setup.</span>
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
