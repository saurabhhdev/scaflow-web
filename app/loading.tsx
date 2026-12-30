export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="dotted-card mono flex items-center gap-2.5 px-4 py-2 text-xs text-text-muted">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
        <span>loading...</span>
      </div>
    </div>
  );
}
