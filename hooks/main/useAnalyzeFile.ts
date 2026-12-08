// @/hooks/analyze/useAnalyzeFile.ts
// Mengelola seluruh alur analisis: extract PDF → hit AI API → persist ke DB

import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { extractTextFromPDF } from "@/lib/helpers/main/analyze";
import { persistAnalysis } from "@/lib/api/analysis";
import { mapResultToAnalysisData } from "@/lib/mappers/analysis";
import { AnalysisData } from "@/types/main/analyze";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

interface UseAnalyzeFileReturn {
  isLoading: boolean;
  handleFileSelect: (file: File) => Promise<void>;
}

export function useAnalyzeFile(
  onSuccess: (data: AnalysisData) => void,
): UseAnalyzeFileReturn {
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    try {
      const extractedText = await extractTextFromPDF(file);

      // CV analysis requires an account: the backend rejects requests without a valid token.
      const {
        data: { session: authSession },
      } = await supabase.auth.getSession();
      if (!authSession?.access_token) {
        throw new ApiError("Please sign in to analyze your CV.", 401);
      }
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authSession.access_token}`,
      };

      const res = await fetch(`${API}/api/ai/analyze`, {
        method: "POST",
        headers,
        body: JSON.stringify({ text: extractedText }),
      });
      if (!res.ok) {
        // Backend messages are safe and specific (daily limit, unverified email, busy AI, unreadable CV).
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        const message =
          res.status === 401
            ? "Your session has expired. Please sign in again."
            : body.error || "Analysis failed";
        throw new ApiError(message, res.status);
      }
      const result = await res.json();

      const newData = mapResultToAnalysisData(result, file.name);
      onSuccess(newData);

      // Persist ke DB — fire-and-forget, non-critical
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.access_token) {
          await persistAnalysis(result, file.name, session.access_token);
        }
      } catch {
        // The user still sees the result even if persisting fails
      }
    } catch (err) {
      // FIX (UX): it used to be just console.error -- the user had no idea why
      // nothing happened after upload (e.g. a .pdf file that is
      // actually corrupt/not a real PDF, so pdfjs-dist fails to parse it).
      console.error("Analysis failed:", err);
      const message =
        err instanceof ApiError
          ? err.message
          : "Failed to read the file. Make sure the PDF isn’t corrupted and try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, handleFileSelect };
}
