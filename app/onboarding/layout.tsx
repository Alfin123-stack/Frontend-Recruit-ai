import { Toaster } from "@/components/ui/sonner";
import AuthLeftPanel from "@/components/auth/layout/AuthLeftPanel";
import AuthRightPanel from "@/components/auth/layout/AuthRightPanel";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh flex bg-canvas font-sans">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--c-surface)",
            border: "1px solid rgba(14,92,82,0.2)",
            color: "var(--c-ink)",
          },
        }}
      />
      <AuthLeftPanel />
      <AuthRightPanel>{children}</AuthRightPanel>
    </div>
  );
}

export const metadata = { robots: { index: false, follow: false } };
