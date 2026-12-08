import { withAlpha } from "@/lib/colorAlpha";
type CompanyDetailTypeBadgeProps = {
  type: string | null;
};

export default function CompanyDetailTypeBadge({
  type,
}: CompanyDetailTypeBadgeProps) {
  const color = "var(--c-muted)";

  return (
    <span
      className="text-[0.65rem] font-semibold px-[8px] py-[3px] rounded-[4px]"
      style={{
        background: `${withAlpha(color,"18")}`,
        color,
        border: `0.5px solid ${withAlpha(color,"35")}`,
      }}>
      {type}
    </span>
  );
}
