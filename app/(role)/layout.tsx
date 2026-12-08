"use client";

import { Loader2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";

import Sidebar from "@/components/Sidebar";
import { SidebarProvider } from "@/context/SidebarContext";
import { DashboardContext } from "@/context/DashboardContext";
import { useDashboardInit } from "@/hooks/dashboard/useDashboardInit";
import {
  CANDIDATE_SECTIONS,
  HR_SECTIONS,
  CANDIDATE_TITLES,
  HR_TITLES,
} from "@/constants/dashboardNav";
import type { Company } from "@/types/main/company";
import CompanySetupModal from "../../components/hr/dashboard/DashboardCompanySetupModal";
import { Topbar } from "@/components/topbar/Topbar";
import dynamic from "next/dynamic";

const ChatbotWidget = dynamic(() => import("@/components/ChatbotWidget").then((m) => m.ChatbotWidget), { ssr: false });
const DashboardTour = dynamic(() => import("@/components/DashboardTour"), { ssr: false });
import { useDashboardTour } from "@/hooks/dashboard/candidate/useDashboardTour";
import { useDashboardTourHR } from "@/hooks/dashboard/hr/useDashboardTourHR";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const {
    user,
    token,
    company,
    setCompany,
    loading,
    hasCompany,
    setHasCompany,
  } = useDashboardInit();

  const isHR = user?.role === "hr";

  // Pick the tour matching the current role. Both hooks read/write their own
  // localStorage key, so a candidate seeing the candidate tour and later
  // becoming HR (or vice versa) will still see the relevant tour once.
  const candidateTour = useDashboardTour();
  const hrTour = useDashboardTourHR();
  const tour = isHR ? hrTour : candidateTour;

  if (loading) {
    return (
      <div className="min-h-dvh bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={28} className="text-violet animate-spin" />
          <span className="text-nav text-[0.85rem]">
            Loading dashboard...
          </span>
        </div>
      </div>
    );
  }

  const sections = isHR ? HR_SECTIONS : CANDIDATE_SECTIONS;
  const titleMap = isHR ? HR_TITLES : CANDIDATE_TITLES;
  const roleLabel = isHR ? "HR Manager" : "Candidates";

  const pageTitle =
    titleMap[pathname] ??
    Object.entries(titleMap).find(([key]) => pathname.startsWith(key))?.[1] ??
    "Dashboard";

  const handleCompanySetupDone = (c: Company) => {
    setCompany(c);
    setHasCompany(true);
    if (user?.id) {
      localStorage.setItem(`company_setup_done_${user.id}`, "1");
    }
  };

  return (
    <DashboardContext.Provider value={{ user, token, company, setCompany }}>
      {isHR && hasCompany === false && (
        <CompanySetupModal token={token} onDone={handleCompanySetupDone} />
      )}

      <SidebarProvider>
      <div className="flex min-h-dvh bg-canvas text-ink">
        <Sidebar
          role={isHR ? "hr" : "candidate"}
          sections={sections}
          user={user ?? undefined}
          company={company ?? undefined}
          token={token}
          displayName={user?.full_name}
          roleLabel={roleLabel}
        />

        <div className="min-w-0 flex-1 min-h-dvh lg:ml-[240px]">
          <Topbar
            token={token}
            title={pageTitle}
            company={company}
            user={user}
            isHR={isHR}
            pathname={pathname}
          />
          <div className="px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 pb-[88px] max-w-[1440px]">{children}</div>
        </div>
      </div>
      </SidebarProvider>

      {/* Floating chatbot — shown on all dashboard pages */}
      <ChatbotWidget />

      {/* Onboarding tour — automatically uses the step set for the role (HR/candidate).
          Shown only once per role per browser (localStorage), and not
          rendered while HR's CompanySetupModal is open so it doesn't
          overlap with that mandatory modal. */}
      {!(isHR && hasCompany === false) && (
        <DashboardTour
          isActive={tour.isActive}
          currentStep={tour.currentStep}
          stepIndex={tour.stepIndex}
          totalSteps={tour.totalSteps}
          onNext={tour.next}
          onPrev={tour.prev}
          onSkip={tour.skip}
        />
      )}

      {/* Global toast notifications — used by all hooks (useJobsForm,
          useInterviewSchedule, useInterviewReschedule, useJobApply, etc.)
          across all dashboard pages. richColors automatically colors
          toast.success (green) and toast.error (red). */}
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
    </DashboardContext.Provider>
  );
}