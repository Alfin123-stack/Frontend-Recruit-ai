import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileSaveButton({
  loading,
  saved,
  onClick,
  label = "Save Changes",
}: {
  loading: boolean;
  saved: boolean;
  onClick: () => void;
  label?: string;
}) {
  return (
    <Button
      onClick={onClick}
      disabled={loading}
      className={`px-6 py-[10px] rounded-[10px] font-bold text-[0.88rem] transition-all
        ${
          saved
            ? "bg-violet/15 text-violet border border-rule cursor-default"
            : "bg-violet hover:bg-violet text-onpri hover:shadow-[0_4px_16px_rgba(14,92,82,0.3)]"
        }`}
    >
      {loading ? (
        <Loader2 size={15} className="animate-spin mr-2" />
      ) : saved ? (
        <Check size={15} className="mr-2" />
      ) : null}
      {loading ? "Saving..." : saved ? "Saved!" : label}
    </Button>
  );
}
