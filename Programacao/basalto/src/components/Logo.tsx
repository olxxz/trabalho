export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Simple geometric mark: two offset slabs */}
      <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
        <rect x="0" y="0" width="18" height="9" fill="currentColor" />
        <rect x="8" y="13" width="18" height="9" fill="var(--accent)" />
      </svg>
      <span className="font-wide text-[17px] font-bold tracking-tight">
        Basalto
      </span>
    </span>
  );
}
