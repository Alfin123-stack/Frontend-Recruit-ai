import { StepProgress } from "@/components/auth/register/StepProgress";
import { STEP_META, TOTAL_STEPS } from "@/constants/auth/auth";

interface RegisterStepMetaProps {
  step: number;
}

export function RegisterStepMeta({ step }: RegisterStepMetaProps) {
  const currentMeta = STEP_META[step - 1];

  return (
    <>
      {/* ── Step counter & dot progress ── */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <StepProgress current={step} total={TOTAL_STEPS} />
          <span className="text-[0.7rem] text-reassure font-medium">
            {step} / {TOTAL_STEPS}
          </span>
        </div>
        <p className="text-[0.78rem] font-semibold text-violet leading-none mb-[3px]">
          {currentMeta.title}
        </p>
        <p className="text-[0.7rem] text-reassure">{currentMeta.sub}</p>
      </div>

      {/* ── Progress bar ── */}
      <div className="w-full h-[2px] rounded-full bg-violet/10 mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet to-[#0073ea] rounded-full transition-all duration-500"
          style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
        />
      </div>
    </>
  );
}
