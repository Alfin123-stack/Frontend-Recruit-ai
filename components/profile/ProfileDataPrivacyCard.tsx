"use client";

import { useState } from "react";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { deleteMyAccount, downloadMyData } from "@/lib/api/download";
import type { AddToastFn } from "@/types/main/profile";

// Data subject rights (access/export and deletion). Deletion is self-service for candidates only.
export function ProfileDataPrivacyCard({ role, addToast }: { role: string; addToast: AddToastFn }) {
  const [busy, setBusy] = useState<"export" | "delete" | null>(null);
  const [confirmText, setConfirmText] = useState("");
  const [showDelete, setShowDelete] = useState(false);

  const onExport = async () => {
    setBusy("export");
    try {
      await downloadMyData();
      addToast("success", "Your data has been downloaded.");
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Download failed.");
    } finally {
      setBusy(null);
    }
  };

  const onDelete = async () => {
    setBusy("delete");
    try {
      await deleteMyAccount(confirmText);
      window.location.href = "/";
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to delete account.");
      setBusy(null);
    }
  };

  return (
    <div className="rounded-[12px] border border-rule p-5 bg-violet/[0.02]">
      <div className="flex items-center gap-2 mb-2">
        <ShieldCheck size={15} className="text-violet" />
        <h3 className="text-[0.9rem] font-semibold text-secondary-ink">Your data &amp; privacy</h3>
      </div>
      <p className="text-nav text-[0.8rem] leading-relaxed mb-4">
        You can download a copy of everything we hold about you, or permanently delete your account. AI scores are
        suggestions for recruiters; if you were rejected you can request a human review from the application page.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onExport}
          disabled={busy !== null}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rule text-[0.8rem] font-semibold text-ink hover:border-violet/40 transition-colors disabled:opacity-50">
          <Download size={14} /> {busy === "export" ? "Preparing…" : "Download my data"}
        </button>

        {role === "candidate" && !showDelete && (
          <button
            type="button"
            onClick={() => setShowDelete(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#df2f4a]/30 text-[0.8rem] font-semibold text-[var(--c-bad)] hover:bg-[#df2f4a]/10 transition-colors">
            <Trash2 size={14} /> Delete my account
          </button>
        )}
      </div>

      {role === "hr" && (
        <p className="text-nav text-[0.74rem] mt-3">
          To delete an HR / company account, contact the RecruitAI team so job and applicant data can be handled correctly.
        </p>
      )}

      {role === "candidate" && showDelete && (
        <div className="mt-4 rounded-[10px] border border-[#df2f4a]/25 bg-[#df2f4a]/[0.05] p-4">
          <p className="text-[0.78rem] text-secondary-ink mb-3">
            This permanently deletes your applications, CV files, analyses and notifications. Type{" "}
            <strong>DELETE</strong> to confirm.
          </p>
          <div className="flex flex-wrap gap-2">
            <input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              aria-label="Type DELETE to confirm"
              placeholder="DELETE"
              className="px-3 py-2 rounded-[9px] text-[0.82rem] bg-soft border border-rule outline-none w-[140px]"
            />
            <button
              type="button"
              onClick={onDelete}
              disabled={confirmText.trim().toUpperCase() !== "DELETE" || busy !== null}
              className="px-4 py-2 rounded-full bg-[#df2f4a] text-white text-[0.8rem] font-semibold disabled:opacity-40">
              {busy === "delete" ? "Deleting…" : "Delete permanently"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDelete(false);
                setConfirmText("");
              }}
              className="px-4 py-2 rounded-full text-[0.8rem] text-nav hover:text-ink">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
