// components/auth/MobileLogo.tsx
export function MobileLogo() {
  return (
    <div className="flex lg:hidden items-center justify-center gap-[9px] mb-8">
      <div
        className="w-9 h-9 rounded-[10px] flex items-center justify-center font-black text-onpri text-[1rem]
        bg-violet shadow-none">
        ✦
      </div>
      <span className="font-sans text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
        Recruit
        <em className="not-italic text-violet">
          AI
        </em>
      </span>
    </div>
  );
}
