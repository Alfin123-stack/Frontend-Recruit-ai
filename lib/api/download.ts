import { supabase } from "@/lib/supabase";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** Downloads a file from an authenticated backend endpoint (CSV, ICS, JSON). */
export async function downloadFromApi(path: string, filename: string): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Your session has expired. Please sign in again.");

  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${session.access_token}` },
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || "Download failed.");
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const downloadCandidatesCsv = () => downloadFromApi("/api/applications/hr/export.csv", "candidates.csv");
export const downloadInterviewIcs = (interviewId: string) =>
  downloadFromApi(`/api/interviews/${interviewId}/ics`, "interview.ics");
export const downloadMyData = () => downloadFromApi("/api/me/export", "my-data.json");

/** Permanently deletes the signed-in candidate's account and data (requires typing DELETE). */
export async function deleteMyAccount(confirm: string): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Your session has expired. Please sign in again.");
  const res = await fetch(`${API}/api/me`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify({ confirm }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || "Failed to delete account.");
  }
  await supabase.auth.signOut();
}
