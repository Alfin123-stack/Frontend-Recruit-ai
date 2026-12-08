import { FEATURES } from "@/constants/auth/auth";

export default function AuthLeftPanel() {
  return (
    <div className="relative hidden w-[52%] flex-shrink-0 flex-col justify-center overflow-hidden bg-soft px-12 py-10 lg:flex xl:w-[55%] xl:px-20">
      <h1 className="max-w-[460px] text-[clamp(2.25rem,3.4vw,3.25rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink">
        Clearer hiring starts <span className="text-violet">here.</span>
      </h1>
      <p className="mt-5 max-w-[400px] text-[16px] leading-[1.6] text-secondary-ink">Automated CV analysis, job matching, and a hiring pipeline in one place.</p>
      <div className="mt-10 space-y-5">
        {FEATURES.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-start gap-4">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-surface text-violet shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"><Icon size={16} /></span>
            <div><p className="text-[15px] font-medium text-ink">{label}</p><p className="text-[13px] text-nav">{sub}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-12 w-[300px] rounded-[24px] bg-surface p-5 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] [background:linear-gradient(var(--c-surface),var(--c-surface))_padding-box,linear-gradient(135deg,var(--c-pri),var(--c-acc))_border-box] [border:1.5px_solid_transparent]">
        <p className="text-[13px] text-nav">Sample result</p><p className="text-[48px] leading-[1.1] tracking-[-0.02em]">82<span className="text-[18px] text-reassure">/100</span></p><p className="text-[13px] text-secondary-ink">ATS score · ready to send</p>
      </div>
    </div>
  );
}
