const LEGEND_ITEMS = [
  {
    dot: "w-[8px] h-[8px] rounded-[2px] bg-violet/25 ring-1 ring-violet/50",
    label: "Today",
  },
  {
    dot: "w-[6px] h-[6px] rounded-full bg-[#0073ea]",
    label: "Scheduled",
  },
  {
    dot: "w-[6px] h-[6px] rounded-full bg-violet",
    label: "Completed",
  },
  {
    dot: "w-[6px] h-[6px] rounded-full bg-[#df2f4a]/60",
    label: "Cancelled",
  },
];

export default function CalendarLegend() {
  return (
    <div className="flex items-center gap-5 mt-4 pt-4 border-t border-rule flex-wrap">
      {LEGEND_ITEMS.map(({ dot, label }) => (
        <div
          key={label}
          className="flex items-center gap-1.5 text-[0.68rem] text-nav">
          <div className={dot} />
          {label}
        </div>
      ))}
    </div>
  );
}
