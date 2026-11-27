/** Minimal decorative accents drawn as line work — a brass nilavilakku and a temple-bell divider. */
export function LampMark({ className = '', size = 34 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size * 1.6} viewBox="0 0 40 64" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M20 2c2.5 4 3 6.5 0 9.5-3-3-2.5-5.5 0-9.5z" fill="currentColor" fillOpacity=".25" />
      <path d="M8 16h24M11 16c0 4 4 6 9 6s9-2 9-6" />
      <path d="M20 22v26M17 28h6M16.5 36h7M17 44h6" />
      <path d="M12 48h16l4 6H8z" />
      <path d="M6 58h28" />
    </svg>
  );
}

export function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-40" />
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" opacity=".8">
        <path d="M7 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      </svg>
      <span className="h-px w-16 bg-current opacity-40" />
    </div>
  );
}
