export default function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[#111] bg-[var(--yellow)] font-display text-sm font-bold text-[#111] shadow-[2px_2px_0_#111] ${className}`}
    >
      AN
    </span>
  )
}
