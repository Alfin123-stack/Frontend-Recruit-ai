// components/auth/ErrorBanner.tsx
export function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="mb-4 flex items-start gap-3 bg-[#df2f4a]/[0.07] border border-[#df2f4a]/20 rounded-[10px] px-4 py-3">
      <span className="text-[var(--c-bad)] text-[0.85rem] mt-[1px] flex-shrink-0">
        ⚠
      </span>
      <p className="text-[var(--c-bad)] text-[0.82rem] leading-[1.5]">{message}</p>
    </div>
  );
}
