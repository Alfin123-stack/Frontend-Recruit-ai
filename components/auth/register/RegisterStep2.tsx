import { Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { FieldError } from "@/components/auth/FieldError";
import { PasswordStrengthBar } from "@/components/auth/register/PasswordStrengthBar";
import { PASSWORD_RULES } from "@/lib/auth/validation";
import type { AuthFieldErrors } from "@/lib/auth/validation";

interface RegisterStep2Props {
  password: string;
  setPassword: (v: string) => void;
  showPass: boolean;
  togglePass: () => void;
  inputType: string;
  fieldErrors: Partial<AuthFieldErrors>;
  clearError: (field: keyof AuthFieldErrors) => void;
}

export function RegisterStep2({
  password,
  setPassword,
  showPass,
  togglePass,
  inputType,
  fieldErrors,
  clearError,
}: RegisterStep2Props) {
  const passwordRules = PASSWORD_RULES(password);

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-3 duration-250">
      {/* ── Password input ── */}
      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="password"
          className="text-[0.72rem] font-semibold text-nav tracking-[0.08em] uppercase select-none">
          Password
        </label>
        <div
          className={`relative flex items-center rounded-[11px] border transition-all duration-200
          ${
            fieldErrors.password
              ? "border-[#df2f4a]/50 bg-[#df2f4a]/[0.04] shadow-none"
              : "border-rule bg-canvas focus-within:border-violet focus-within:bg-violet/[0.05] focus-within:shadow-none hover:border-violet/35 hover:bg-soft"
          }`}>
          <span
            className={`absolute left-[13px] pointer-events-none ${
              fieldErrors.password ? "text-[var(--c-bad)]" : "text-reassure"
            }`}>
            <Lock size={15} />
          </span>
          <input
            id="password"
            type={inputType}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError("password");
            }}
            placeholder="Min. 8 characters"
            autoFocus
            className="w-full h-[46px] pl-[42px] pr-[44px] bg-transparent text-[0.88rem] text-ink
              placeholder:text-reassure outline-none rounded-[11px]"
          />
          <button
            type="button"
            onClick={togglePass}
            className="absolute right-[13px] text-reassure hover:text-violet transition-colors cursor-pointer flex items-center"
            aria-label="Toggle password">
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
        <PasswordStrengthBar password={password} />
        <FieldError message={fieldErrors.password} />
      </div>

      {/* ── Password rules checklist ── */}
      <div className="rounded-[11px] bg-canvas border border-rule px-4 py-4">
        <p className="text-[0.68rem] font-semibold text-reassure tracking-[0.08em] uppercase mb-3">
          Password Requirements
        </p>
        <div className="grid grid-cols-2 gap-[8px]">
          {passwordRules.map((r) => (
            <div key={r.label} className="flex items-center gap-[8px]">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200
                ${
                  r.ok
                    ? "bg-violet/20 text-violet"
                    : "bg-ink/[0.04] text-reassure"
                }`}>
                {r.ok ? (
                  <CheckCircle2 size={10} />
                ) : (
                  <span className="w-[4px] h-[4px] rounded-full bg-current" />
                )}
              </div>
              <span
                className={`text-[0.73rem] transition-colors duration-200 ${
                  r.ok ? "text-violet" : "text-reassure"
                }`}>
                {r.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
