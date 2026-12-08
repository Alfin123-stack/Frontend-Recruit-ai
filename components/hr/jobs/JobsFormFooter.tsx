import { Loader2, Pencil, Sparkles } from "lucide-react";

interface JobsFormFooterProps {
  isEdit: boolean;
  loading: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function JobsFormFooter({
  isEdit,
  loading,
  onClose,
  onSubmit,
}: JobsFormFooterProps) {
  return (
    <div className="flex gap-2 px-6 py-4 border-t border-rule bg-canvas flex-shrink-0">
      <button
        onClick={onClose}
        className="flex-1 py-[10px] rounded-[10px] border border-rule text-nav text-[0.82rem] font-medium hover:border-violet/30 hover:text-ink transition-all cursor-pointer">
        Cancel
      </button>
      <button
        onClick={onSubmit}
        disabled={loading}
        className="flex-1 py-[10px] rounded-full bg-violet hover:bg-violet text-onpri text-[0.82rem] font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer">
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            Menyimpan...
          </>
        ) : isEdit ? (
          <>
            <Pencil size={14} />
            Save Changes
          </>
        ) : (
          <>
            <Sparkles size={14} />
            Publish Job
          </>
        )}
      </button>
    </div>
  );
}
