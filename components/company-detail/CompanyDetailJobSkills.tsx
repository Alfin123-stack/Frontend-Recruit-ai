type CompanyDetailJobSkillsProps = {
  skills: string[];
};

export default function CompanyDetailJobSkills({
  skills,
}: CompanyDetailJobSkillsProps) {
  if (!skills?.length) return null;

  const visible = skills.slice(0, 5);
  const overflow = skills.length - 5;

  return (
    <div className="flex flex-wrap gap-[4px]">
      {visible.map((skill) => (
        <span
          key={skill}
          className="bg-ink/[0.035] border border-ink/[0.07] text-nav px-[7px] py-[2px] rounded-[4px] text-[0.65rem]">
          {skill}
        </span>
      ))}
      {overflow > 0 && (
        <span className="text-nav text-[0.65rem] py-[2px]">
          +{overflow}
        </span>
      )}
    </div>
  );
}
