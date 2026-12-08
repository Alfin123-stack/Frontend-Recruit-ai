import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Temporary signed URL for opening an application's CV.
 * The CV bucket is private: the backend checks that the requester is the candidate who owns the application,
 * or an HR user in the company that owns the job, then returns a short-lived signed URL.
 */
export async function getCvViewUrl(applicationId: string): Promise<string> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Your session has expired. Please sign in again.");

  const res = await fetch(`${API}/api/applications/${applicationId}/cv-url`, {
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || "The CV could not be opened.");
  }
  const { url } = (await res.json()) as { url: string };
  return url;
}

/** Opens the CV in a new tab (the tab is opened first so it is not blocked by the pop-up blocker). */
export async function openCv(applicationId?: string | null): Promise<void> {
  if (!applicationId) return;
  const w = window.open("", "_blank");
  if (w) w.opener = null;
  try {
    const url = await getCvViewUrl(applicationId);
    if (w) w.location.href = url;
    else window.location.href = url;
  } catch (err) {
    w?.close();
    toast.error(err instanceof Error ? err.message : "The CV could not be opened.");
  }
}
