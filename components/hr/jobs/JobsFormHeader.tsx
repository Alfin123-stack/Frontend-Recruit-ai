import { X, Pencil, Sparkles } from "lucide-react";

interface JobsFormHeaderProps {
  isEdit: boolean;
  onClose: () => void;
}

export function JobsFormHeader({ isEdit, onClose }: JobsFormHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-5 border-b border-rule flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-[10px] bg-violet/10 border border-rule flex items-center justify-center text-violet">
          {isEdit ? <Pencil size={15} /> : <Sparkles size={15} />}
        </div>
        <div>
          <h2 className="font-medium tracking-[-0.02em] text-[0.95rem] text-ink leading-none">
            {isEdit ? "Edit Job Listing" : "Create New Job Listing"}
          </h2>
          <p className="text-[0.72rem] text-nav mt-[3px]">
            {isEdit
              ? "Update job listing details"
              : "Fill in details to publish"}
          </p>
        </div>
      </div>
      <button
        title="close"
        onClick={onClose}
        className="w-8 h-8 rounded-[7px] bg-ink/[0.03] border border-ink/[0.07] flex items-center justify-center text-nav hover:text-ink hover:border-violet/25 transition-all cursor-pointer">
        <X size={14} />
      </button>
    </div>
  );
}
