// SERVER Component — no "use client" directive.
// Renders a static list of tags. No interactivity or hooks.

type CompanyTagsProps = {
  tags: string[];
};

export default function CompanyTags({ tags }: CompanyTagsProps) {
  if (!tags?.length) return null;

  return (
    <div className="flex flex-wrap gap-[4px]">
      {tags.map((tag) => (
        <span
          key={tag}
          className="bg-ink/[0.035] border border-ink/[0.07] text-nav px-[8px] py-[2px] rounded-[4px] text-[0.68rem]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
