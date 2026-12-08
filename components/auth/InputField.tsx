// components/auth/InputField.tsx
"use client";

import { useState } from "react";
import { FieldError } from "./FieldError";

export function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  icon,
  suffix,
  autoFocus = false,
  hint,
  errorMessage,
  onClearError,
}: {
  id: string;
  label?: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  icon: React.ReactNode;
  suffix?: React.ReactNode;
  autoFocus?: boolean;
  hint?: string;
  errorMessage?: string;
  onClearError?: () => void;
}) {
  const [focused, setFocused] = useState(false);
  const hasError = !!errorMessage;

  return (
    <div className="flex flex-col gap-[6px]">
      {label && (
        <label
          htmlFor={id}
          className="text-[0.72rem] font-semibold text-nav tracking-[0.08em] uppercase select-none">
          {label}
        </label>
      )}
      <div
        className={`relative flex items-center rounded-[6px] border transition-all duration-200
        ${
          hasError
            ? "border-[#df2f4a]/50 bg-[#df2f4a]/[0.04] shadow-none"
            : focused
              ? "border-violet bg-violet/[0.05] shadow-none"
              : "border-rule bg-canvas hover:border-violet/35 hover:bg-soft"
        }`}>
        <span
          className={`absolute left-[13px] pointer-events-none transition-colors duration-200 ${
            hasError
              ? "text-[var(--c-bad)]"
              : focused
                ? "text-violet"
                : "text-reassure"
          }`}>
          {icon}
        </span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            onClearError?.();
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          required={required}
          autoFocus={autoFocus}
          className="w-full h-[46px] pl-[42px] pr-[42px] bg-transparent text-[0.88rem] text-ink
            placeholder:text-reassure outline-none rounded-[6px]"
        />
        {suffix && (
          <span className="absolute right-[13px] flex items-center">
            {suffix}
          </span>
        )}
      </div>
      <FieldError message={errorMessage} />
      {hint && !hasError && (
        <p className="text-[0.7rem] text-reassure">{hint}</p>
      )}
    </div>
  );
}
