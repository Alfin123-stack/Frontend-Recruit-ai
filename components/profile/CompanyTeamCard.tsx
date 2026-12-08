"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Trash2, UserPlus, Users } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { ToastType } from "@/types/main/profile";

type Member = { user_id: string; role: string; full_name: string | null; email: string | null };

// Team accounts: the company owner adds other HR users (by email) so several recruiters can work one pipeline.
export function CompanyTeamCard({ token, addToast }: { token: string; addToast: (t: ToastType, m: string) => void }) {
  const [members, setMembers] = useState<Member[] | null>(null);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setMembers((await apiFetch("/api/companies/members", token)) as Member[]);
    } catch {
      setMembers([]);
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const add = async () => {
    if (!email.trim()) return;
    setBusy(true);
    try {
      await apiFetch("/api/companies/members", token, { method: "POST", body: JSON.stringify({ email: email.trim() }) });
      setEmail("");
      addToast("success", "Team member added");
      await load();
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Could not add the team member");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (userId: string) => {
    try {
      await apiFetch(`/api/companies/members/${userId}`, token, { method: "DELETE" });
      setMembers((prev) => (prev ?? []).filter((m) => m.user_id !== userId));
      addToast("success", "Team member removed");
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Could not remove the team member");
    }
  };

  return (
    <div className="mt-8 rounded-[12px] border border-rule p-5">
      <div className="flex items-center gap-2 mb-1">
        <Users size={15} className="text-violet" />
        <h3 className="text-[0.9rem] font-semibold text-secondary-ink">Recruiting team</h3>
      </div>
      <p className="text-nav text-[0.78rem] mb-4">
        Teammates share your openings, candidates and interviews. They need an existing HR account; only the company owner can add or remove people.
      </p>

      <div className="flex gap-2 mb-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && void add()}
          placeholder="teammate@company.com"
          aria-label="Teammate email"
          className="flex-1 rounded-[9px] bg-soft border border-rule px-3 py-2 text-[0.82rem] outline-none focus:border-violet/40"
        />
        <button
          type="button"
          onClick={add}
          disabled={busy || !email.trim()}
          className="inline-flex items-center gap-2 rounded-full bg-violet text-onpri px-4 py-2 text-[0.8rem] font-semibold disabled:opacity-40">
          {busy ? <Loader2 size={13} className="animate-spin" /> : <UserPlus size={13} />} Add
        </button>
      </div>

      {members === null ? (
        <Loader2 size={14} className="animate-spin text-violet" />
      ) : members.length === 0 ? (
        <p className="text-[0.78rem] text-nav">No teammates yet.</p>
      ) : (
        <ul className="list-none p-0 m-0 divide-y divide-rule">
          {members.map((m) => (
            <li key={m.user_id} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <div className="text-[0.82rem] font-semibold text-ink truncate">{m.full_name ?? m.email}</div>
                <div className="text-[0.72rem] text-nav truncate">{m.email} · {m.role}</div>
              </div>
              <button type="button" onClick={() => remove(m.user_id)} aria-label={`Remove ${m.full_name ?? m.email}`} className="text-nav hover:text-[var(--c-bad)]">
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
