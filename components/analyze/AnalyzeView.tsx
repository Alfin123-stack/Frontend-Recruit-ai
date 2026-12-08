
import { AnimatePresence } from "framer-motion";
import AnalyzeHero from "./AnalyzeHero";
import AnalyzeResult from "./AnalyzeResult";
import EmptyState from "./AnalyzeEmptyState";
import { AnalysisData } from "@/types/main/analyze";
import type { UserRole } from "@/hooks/main/useUserRole";

interface AnalyzeViewProps {
  analysisData: AnalysisData | null;
  isLoading: boolean;
  onFileSelect: (file: File) => Promise<void>;
  role?: UserRole;
}

export function AnalyzeView({
  analysisData,
  isLoading,
  onFileSelect,
  role,
}: AnalyzeViewProps) {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <main className="pt-16 min-h-dvh">
        <AnalyzeHero isLoading={isLoading} analysisData={analysisData} />
        <AnimatePresence mode="wait">
          {analysisData ? (
            <AnalyzeResult
              key="result"
              data={analysisData}
              onReanalyze={onFileSelect}
              isLoading={isLoading}
              role={role}
            />
          ) : (
            <EmptyState
              key="empty"
              onFileSelect={onFileSelect}
              isLoading={isLoading}
              role={role}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}