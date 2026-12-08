// SERVER Component — no "use client" directive.
// Unified skeleton for the whole /companies page: Hero + Toolbar + Grid.
// Used as the sole <Suspense> fallback in page.tsx while
// CompanySection (a server component that fetches data) is still resolving.

function CompanyHeroSkeleton() {
  return (
    <section
      className="pt-[108px] pb-[56px] relative overflow-hidden text-center"
      style={{
        background:
          "none",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "none",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative max-w-[680px] mx-auto px-6 flex flex-col items-center gap-[14px] animate-pulse">
        {/* Title — 2 baris, mirip "Companies That Are" + "Actively Hiring" */}
        <div className="h-[34px] w-[88%] rounded-[8px] bg-skel" />
        <div className="h-[34px] w-[55%] rounded-[8px] bg-skel" />

        {/* Subtitle */}
        <div className="flex flex-col items-center gap-[6px] w-full mt-1">
          <div className="h-[10px] w-[78%] rounded-[4px] bg-skel" />
          <div className="h-[10px] w-[55%] rounded-[4px] bg-skel" />
        </div>

        {/* Stats pill */}
        <div className="h-[38px] w-full max-w-[340px] max-w-full rounded-full bg-skel mt-2" />
      </div>
    </section>
  );
}

function CompanyToolbarSkeleton() {
  return (
    <section className="pt-5">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="bg-soft border border-ink/[0.07] rounded-[13px] p-[14px] flex items-center gap-[10px] flex-wrap animate-pulse">
          {/* Search box */}
          <div className="h-[36px] flex-1 min-w-[200px] rounded-[8px] bg-skel" />

          {/* Filter pills */}
          <div className="flex gap-[5px] flex-wrap">
            {[64, 78, 58, 70].map((w, i) => (
              <div
                key={i}
                className="h-[30px] rounded-[7px] bg-skel"
                style={{ width: w }}
              />
            ))}
          </div>

          {/* Result count */}
          <div className="h-[10px] w-[90px] rounded-[4px] bg-skel ml-auto" />
        </div>
      </div>
    </section>
  );
}

function CompanyGridSkeletonCards() {
  return (
    <div
      className="grid gap-[10px]"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="relative flex flex-col gap-[11px] rounded-[14px] border border-[rgba(0,0,0,0.07)] bg-soft p-[18px] overflow-hidden animate-pulse"
        >
          {/* Accent strip skeleton */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-skel" />

          {/* Header skeleton */}
          <div className="flex items-start gap-[10px]">
            <div className="w-[40px] h-[40px] rounded-[10px] bg-skel flex-shrink-0" />
            <div className="flex-1 flex flex-col gap-[6px]">
              <div className="h-[14px] w-[60%] rounded-[4px] bg-skel" />
              <div className="h-[10px] w-[40%] rounded-[4px] bg-skel" />
            </div>
            <div className="h-[24px] w-[72px] rounded-[6px] bg-skel" />
          </div>

          {/* Description skeleton */}
          <div className="flex flex-col gap-[5px]">
            <div className="h-[10px] w-full rounded-[4px] bg-skel" />
            <div className="h-[10px] w-[80%] rounded-[4px] bg-skel" />
          </div>

          {/* Location skeleton */}
          <div className="h-[10px] w-[45%] rounded-[4px] bg-skel" />

          {/* Tags skeleton */}
          <div className="flex gap-[4px]">
            {[48, 56, 44].map((w, j) => (
              <div
                key={j}
                className="h-[18px] rounded-[4px] bg-skel"
                style={{ width: w }}
              />
            ))}
          </div>

          {/* CTA skeleton */}
          <div className="h-[34px] rounded-[8px] bg-skel mt-auto" />
        </div>
      ))}
    </div>
  );
}

function CompanyGridSkeletonSection() {
  return (
    <section className="py-7 pb-20">
      <div className="max-w-[1160px] mx-auto px-6">
        <CompanyGridSkeletonCards />
      </div>
    </section>
  );
}

export default function CompanySkeleton() {
  return (
    <div>
      <CompanyHeroSkeleton />
      <CompanyToolbarSkeleton />
      <CompanyGridSkeletonSection />
    </div>
  );
}