"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarClock, Loader2, MapPin, Video } from "lucide-react";
import { apiFetch } from "@/lib/api";

type Offer = {
  id: string;
  job_title: string | null;
  company_name: string | null;
  slots: string[];
  duration_minutes: number;
  type: string;
  location: string | null;
  notes: string | null;
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// Shown above the applications list when a company offers interview time slots: the candidate picks one,
// the interview is created and both sides are notified.
export default function PickInterviewSlots({ token }: { token: string }) {
  const router = useRouter();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [picking, setPicking] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setOffers((await apiFetch("/api/slot-offers/mine", token)) as Offer[]);
    } catch {
      setOffers([]);
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const pick = async (offerId: string, slot: string) => {
    setPicking(`${offerId}:${slot}`);
    try {
      await apiFetch(`/api/slot-offers/${offerId}/pick`, token, { method: "POST", body: JSON.stringify({ slot }) });
      toast.success("Interview scheduled", { description: fmt(slot) });
      await load();
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not schedule the interview");
      await load();
    } finally {
      setPicking(null);
    }
  };

  const open = offers.filter((o) => o.slots.length > 0);
  if (open.length === 0) return null;

  return (
    <section aria-label="Choose your interview time" className="mx-4 sm:mx-6 mb-4 flex flex-col gap-3">
      {open.map((o) => (
        <div key={o.id} className="rounded-[16px] border border-violet/30 bg-violet/[0.05] p-4">
          <div className="flex items-center gap-2 text-[0.85rem] font-semibold text-ink">
            <CalendarClock size={15} className="text-violet" />
            Choose your interview time · {o.job_title ?? "Position"}
            {o.company_name ? ` at ${o.company_name}` : ""}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.74rem] text-nav">
            <span>{o.duration_minutes} min</span>
            <span className="inline-flex items-center gap-1">
              {o.type === "online" ? <Video size={11} /> : <MapPin size={11} />}
              {o.type === "online" ? "Online" : "On-site"}
              {o.location ? ` · ${o.location}` : ""}
            </span>
          </div>
          {o.notes && <p className="mt-2 text-[0.78rem] text-ink">{o.notes}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            {o.slots.map((slot) => {
              const key = `${o.id}:${slot}`;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={picking !== null}
                  onClick={() => pick(o.id, slot)}
                  className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-canvas px-4 py-2 text-[0.8rem] font-semibold text-ink hover:bg-violet hover:text-onpri transition-colors disabled:opacity-50">
                  {picking === key && <Loader2 size={12} className="animate-spin" />}
                  {fmt(slot)}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
