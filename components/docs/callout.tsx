import { PixIcon } from '@/components/icons/pix-icon';
import { cn } from '@/lib/utils';

interface CalloutProps {
  type?: 'note' | 'tip' | 'warning';
  title?: string;
  children: React.ReactNode;
}

export function Callout({ type = 'note', title, children }: CalloutProps) {
  const icon =
    type === 'tip' ? 'zap' : type === 'warning' ? 'alert' : 'info';
  const defaultTitle =
    type === 'tip' ? 'Tip' : type === 'warning' ? 'Warning' : 'Note';

  return (
    <div
      className={cn(
        'rounded-xl border border-dotted p-4',
        type === 'warning'
          ? 'border-amber-500/50 bg-amber-500/5'
          : type === 'tip'
            ? 'border-success/50 bg-success/5'
            : 'border-accent/50 bg-accent-soft/20'
      )}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <PixIcon
          name={icon}
          className={cn(
            'h-4 w-4',
            type === 'warning'
              ? 'text-amber-500'
              : type === 'tip'
                ? 'text-success'
                : 'text-accent'
          )}
        />
        <span className="mono text-xs font-semibold uppercase tracking-wider text-app-text">
          {title ?? defaultTitle}
        </span>
      </div>
      <div className="text-sm leading-6 text-text-secondary">{children}</div>
    </div>
  );
}
