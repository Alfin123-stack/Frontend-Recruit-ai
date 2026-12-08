

import NotificationsSkeleton from "@/components/notifications/NotificationsSkeleton";

export default function NotificationsLoading() {
  return (
    <div className="min-h-dvh" style={{ background: "var(--c-surface)" }}>
      {/* Minimal header placeholder */}
      <div
        className="sticky top-0 z-40 backdrop-blur-xl"
        style={{
          background: "color-mix(in srgb, var(--c-surface) 85%, transparent)",
          borderBottom: "1px solid rgba(0,0,0,0.04)",
        }}>
        <div className="max-w-[720px] mx-auto px-5 h-14 flex items-center gap-3 animate-pulse">
          <div className="w-8 h-8 rounded-xl bg-ink/[0.04] border border-ink/[0.05]" />
          <div className="h-4 w-24 rounded bg-ink/[0.04]" />
        </div>
      </div>

      <div className="relative max-w-[720px] mx-auto px-5 py-8">
        {/* Heading placeholder */}
        <div className="mb-6 flex items-center gap-3 animate-pulse">
          <div
            className="w-11 h-11 rounded-xl bg-ink/5"
            style={{ border: "1px solid rgba(14,92,82,0.1)" }}
          />
          <div className="space-y-2">
            <div className="h-5 w-28 rounded bg-ink/5" />
            <div className="h-2.5 w-48 rounded bg-ink/[0.03]" />
          </div>
        </div>

        <NotificationsSkeleton />
      </div>
    </div>
  );
}
