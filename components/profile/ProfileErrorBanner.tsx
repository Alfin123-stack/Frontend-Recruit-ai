import { AlertCircle } from "lucide-react";

export function ProfileErrorBanner({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <div className="flex items-center gap-2 text-[var(--c-bad)] text-[0.82rem] bg-[#df2f4a]/10 border border-[#df2f4a]/20 rounded-[8px] px-3 py-2 mb-4">
      <AlertCircle size={13} /> {msg}
    </div>
  );
}
