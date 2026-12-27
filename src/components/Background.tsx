export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[var(--paper)]">
      <span className="absolute left-3 top-3 hidden h-5 w-5 border-l-2 border-t-2 border-[var(--ink-muted)] md:block" />
      <span className="absolute right-3 top-3 hidden h-5 w-5 border-r-2 border-t-2 border-[var(--ink-muted)] md:block" />
      <span className="absolute bottom-3 left-3 hidden h-5 w-5 border-b-2 border-l-2 border-[var(--ink-muted)] md:block" />
      <span className="absolute bottom-3 right-3 hidden h-5 w-5 border-b-2 border-r-2 border-[var(--ink-muted)] md:block" />
    </div>
  )
}
