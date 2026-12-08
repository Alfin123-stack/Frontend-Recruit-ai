import { Toaster } from "@/components/ui/sonner";
import AuthLeftPanel from "@/components/auth/layout/AuthLeftPanel";
import AuthRightPanel from "@/components/auth/layout/AuthRightPanel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Autentikasi · RecruitAI",
};

export default function AuthLayout({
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
