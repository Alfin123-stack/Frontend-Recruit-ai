import { Toaster } from "@/components/ui/sonner";

import { Footer } from "@/components/Footer";
import Navbar from "@/components/navbar/Navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />

      {/* Global toast notifications for pages outside the dashboard
          (landing, login, register, etc.) */}
      <Toaster
        richColors
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--c-surface)",
            border: "1px solid rgba(14,92,82,0.15)",
            color: "var(--c-ink)",
          },
        }}
      />
    </>
  );
}