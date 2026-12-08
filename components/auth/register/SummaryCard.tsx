"use client";

import { withAlpha } from "@/lib/colorAlpha";
import { CheckCircle2 } from "lucide-react";
import { ROLES } from "@/components/auth/register/RoleSelect";

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between py-[9px] border-b border-rule last:border-0">
      <span className="text-[0.75rem] text-reassure">{label}</span>
      <span className="text-[0.8rem] text-secondary-ink font-medium truncate max-w-[200px] text-right">
        {value}
      </span>
    </div>
  );
}

interface SummaryCardProps {
  fullName: string;
  email: string;
  role: string;
  isGoogleProvider?: boolean;
}

export function SummaryCard({
  fullName,
  email,
  role,
  isGoogleProvider = false,
}: SummaryCardProps) {
  const selectedRole = ROLES.find((r) => r.value === role);

  return (
    <div className="flex flex-col gap-4">
      {selectedRole && (
        <div
          className="rounded-[11px] px-4 py-3 border transition-all duration-300"
          style={{
            background: `${withAlpha(selectedRole.color,"08")}`,
            borderColor: `${withAlpha(selectedRole.color,"20")}`,
          }}>
          <p
            className="text-[0.72rem] font-semibold tracking-[0.07em] uppercase mb-[6px]"
            style={{ color: selectedRole.color }}>
            What you&apos;ll get
          </p>
          {selectedRole.features.map((f) => (
            <div key={f} className="flex items-center gap-[8px] py-[3px]">
              <CheckCircle2
                size={11}
                style={{ color: selectedRole.color }}
                className="flex-shrink-0"
              />
              <span className="text-[0.76rem] text-nav">{f}</span>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-[11px] bg-canvas border border-rule px-4 py-1">
        <p className="text-[0.68rem] font-semibold text-reassure tracking-[0.08em] uppercase pt-3 pb-2">
          Account Summary
        </p>
        {/* Name & email only shown if not Google (Google already has them from metadata) */}
        {!isGoogleProvider && <SummaryRow label="Name" value={fullName} />}
        {!isGoogleProvider && <SummaryRow label="Email" value={email} />}
        {/* Password hidden for Google users */}
        {!isGoogleProvider && <SummaryRow label="Password" value="••••••••" />}
        {role && selectedRole && (
          <SummaryRow label="Role" value={selectedRole.label} />
        )}
      </div>
    </div>
  );
}