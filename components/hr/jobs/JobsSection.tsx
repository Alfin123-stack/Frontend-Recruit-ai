interface JobSectionProps {
  label: string;
  icon: React.ReactNode;
}

export function JobsSection({ label, icon }: JobSectionProps) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <span className="text-violet/50">{icon}</span>
      <span className="text-[0.68rem] font-bold tracking-[0.1em] uppercase text-reassure">
        {label}
      </span>
      <div className="flex-1 h-px bg-violet/8" />
    </div>
  );
}
