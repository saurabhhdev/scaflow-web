import { HeroSection } from '@/components/landing/hero-section';
import { TerminalPreview } from '@/components/terminal/terminal-preview';
import { WhyScaflowSection } from '@/components/landing/why-scaflow-section';
import { StackOptionsSection } from '@/components/landing/stack-options-section';
import { QuickStartSection } from '@/components/landing/quick-start-section';
import { DocsPreviewSection } from '@/components/landing/docs-preview-section';
import { FaqSection } from '@/components/landing/faq-section';
import { FinalCtaSection } from '@/components/landing/final-cta-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TerminalPreview />
      <WhyScaflowSection />
      <StackOptionsSection />
      <QuickStartSection />
      <DocsPreviewSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
