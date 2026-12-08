export default function Loading() {
  return (
    <div className="px-6 py-8 animate-pulse" aria-busy="true" aria-label="Loading talent pool">
      <div className="h-6 w-48 rounded bg-ink/10 mb-4" />
      <div className="h-10 w-full max-w-[560px] rounded-[10px] bg-ink/10 mb-6" />
      <div className="grid gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-24 rounded-[14px] bg-ink/[0.06]" />
        ))}
      </div>
    </div>
  );
}
