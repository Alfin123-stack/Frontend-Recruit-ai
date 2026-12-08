import { useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { Job } from "@/types/jobs";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const BUCKET = "cv_candidate";

type Step = "upload" | "analyzing" | "done" | "error";

// File names go into the storage path: keep only safe characters.
const safeName = (name: string) => name.replace(/[^\w.\-]+/g, "_").slice(-80);

export function useJobApply({
  job,
  token,
  userId,
  onSuccess,
}: {
  job: Job;
  token: string;
  userId: string;
  onSuccess: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<Step>("upload");
  const [errorMsg, setErrorMsg] = useState("");
  const [dragging, setDragging] = useState(false);
  const [consent, setConsent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Only PDF files are supported");
      toast.error("Only PDF files are supported");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setErrorMsg("Maximum file size is 5MB");
      toast.error("Maximum file size is 5MB");
      return;
    }
    setErrorMsg("");
    setFile(f);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async () => {
    if (!file) {
      setErrorMsg("Please select a CV file first");
      toast.error("Please select a CV file first");
      return;
    }
    if (!consent) {
      setErrorMsg("Please accept the data processing notice to continue");
      toast.error("Please accept the data processing notice to continue");
      return;
    }
    setStep("analyzing");
    setErrorMsg("");

    let uploadedPath: string | null = null;
    try {
      // 1) Upload the CV to the PRIVATE bucket. Only the path is stored; nobody gets a public URL.
      const filePath = `${userId}/${Date.now()}_${safeName(file.name)}`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filePath, file, { contentType: "application/pdf" });
      if (uploadError) throw new Error("Failed to upload CV: " + uploadError.message);
      uploadedPath = filePath;

      // 2) The SERVER reads the file, analyzes it against this job, computes the matching score and creates
      //    the application. Scores are never taken from the browser.
      const applyRes = await fetch(`${API}/api/applications/apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ job_id: job.id, cv_path: filePath, consent: true }),
      });
      const body = (await applyRes.json().catch(() => ({}))) as {
        error?: string;
        analysis_status?: "done" | "pending";
      };
      if (!applyRes.ok) throw new Error(body.error || "Failed to apply");

      uploadedPath = null; // the application owns the file now
      setStep("done");
      if (body.analysis_status === "pending") {
        toast.success(`Application for "${job.title}" sent`, {
          description: "The AI analysis is temporarily unavailable and will be added shortly.",
        });
      } else {
        toast.success(`Successfully applied for the position "${job.title}"`);
      }
      onSuccess();
    } catch (err: unknown) {
      // Do not leave an orphaned CV file behind when the application failed.
      if (uploadedPath) {
        await supabase.storage.from(BUCKET).remove([uploadedPath]).catch(() => {});
      }
      const message = err instanceof Error ? err.message : "An error occurred";
      setErrorMsg(message);
      setStep("error");
      toast.error(message);
    }
  };

  return {
    file,
    step,
    errorMsg,
    dragging,
    consent,
    setConsent,
    inputRef,
    handleFile,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleRemoveFile,
    handleInputChange,
    handleSubmit,
  };
}
