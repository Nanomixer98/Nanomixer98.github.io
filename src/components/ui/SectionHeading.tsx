export default function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-8 min-w-10 items-center justify-center rounded-md border-2 border-[#111] bg-[var(--yellow)] px-2 font-display text-sm font-bold text-[#111] shadow-[2px_2px_0_#111] tabular-nums"
        >
          {number}
        </span>
        <span aria-hidden="true" className="h-0.5 w-10 bg-[var(--line)]" />
      </div>
      <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.02em]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-soft)]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
