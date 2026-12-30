import { PixIcon } from '@/components/icons/pix-icon';
import { CommandBox } from '@/components/ui/command-box';
import { MagicButton } from '@/components/ui/magic-button';
import { SITE_CONFIG } from '@/lib/constants';

export function FinalCtaSection() {
  return (
    <section className="px-4 py-14 text-center sm:px-6 sm:py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-app-text sm:text-3xl">
        Start building with ScaFlow
      </h2>
      <p className="mx-auto mt-2.5 max-w-lg text-sm leading-6 text-text-secondary sm:text-base">
        Generate a tailored full-stack workspace with only the frameworks,
        database, and tooling your project requires.
      </p>

      <div className="mx-auto mt-6 max-w-md">
        <CommandBox command={SITE_CONFIG.installCommand} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <MagicButton href="/docs" variant="primary">
          <PixIcon name="book" className="h-4 w-4" />
          <span>Read the docs</span>
        </MagicButton>

        <MagicButton href={SITE_CONFIG.githubUrl} external variant="secondary">
          <PixIcon name="github" className="h-4 w-4" />
          <span>GitHub</span>
        </MagicButton>
      </div>
    </section>
  );
}
