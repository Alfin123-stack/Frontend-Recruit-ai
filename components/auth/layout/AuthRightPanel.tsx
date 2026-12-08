import { ReactNode } from "react";

export default function AuthRightPanel({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-1 flex-col items-center justify-center bg-surface">
      <div className="w-full max-w-[460px] px-6 py-10 sm:px-8">
        <div className="rounded-[12px] border border-rule bg-surface p-8 shadow-[0px_5px_16px_0px_rgba(0,0,0,0.06)]">{children}</div>
      </div>
    </div>
  );
}
