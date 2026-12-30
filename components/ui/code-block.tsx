import { codeToHtml } from 'shiki';
import { CopyButton } from '@/components/ui/copy-button';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  lang?: 'bash' | 'ts' | 'tsx' | 'json' | 'sql' | 'dotenv' | 'text';
  label?: string;
  className?: string;
}

export async function CodeBlock({
  code,
  lang = 'bash',
  label,
  className,
}: CodeBlockProps) {
  const trimmed = code.trim();
  const html = await codeToHtml(trimmed, {
    lang,
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
  });

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-dotted border-app-border bg-surface-subtle',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-dotted border-app-border bg-surface-muted/60 px-3.5 py-2">
        <span className="mono text-[11px] uppercase tracking-wider text-text-muted">
          {label ?? lang}
        </span>
        <CopyButton text={trimmed} />
      </div>
      <div
        className="mono overflow-x-auto p-3.5 text-xs leading-relaxed sm:text-[13px] [&_.shiki]:!bg-transparent [&_.shiki]:!p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
