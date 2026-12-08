// Legacy skeleton — use DevToSkeleton for the Suspense fallback
export function SkeletonCard() {
  return (
    <div className="bg-canvas border border-rule rounded-[16px] overflow-hidden">
      <div className="h-[140px] bg-violet/[0.05] animate-pulse" />
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-violet/10 animate-pulse" />
          <div className="h-2 w-24 bg-violet/10 rounded animate-pulse" />
        </div>
        <div className="h-4 w-full bg-violet/[0.07] rounded animate-pulse" />
        <div className="h-4 w-4/5 bg-violet/[0.07] rounded animate-pulse" />
        <div className="h-3 w-3/5 bg-violet/[0.05] rounded animate-pulse mt-1" />
        <div className="flex gap-1 mt-1">
          <div className="h-4 w-12 bg-violet/[0.04] rounded-full animate-pulse" />
          <div className="h-4 w-16 bg-violet/[0.04] rounded-full animate-pulse" />
        </div>
        <div className="h-[1px] bg-violet/[0.07] mt-1" />
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-violet/[0.05] rounded animate-pulse" />
          <div className="h-3 w-12 bg-violet/[0.05] rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}
