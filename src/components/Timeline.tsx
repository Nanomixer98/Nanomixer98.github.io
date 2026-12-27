import { Briefcase, GraduationCap } from 'lucide-react'
import { timeline } from '../data/portfolioData'
import { useLanguage } from '../hooks/useLanguage'
import type { TimelineItemData } from '../types'
import SectionHeading from './ui/SectionHeading'

function TimelineItem({ item }: { item: TimelineItemData }) {
  const Icon = item.type === 'education' ? GraduationCap : Briefcase

  return (
    <li className="relative pl-10 md:pl-14">
      <span
        aria-hidden="true"
        className="absolute left-0 top-7 h-4 w-4 rounded-[4px] border-2 border-[#111] bg-[var(--yellow)]"
      />

      <article className="nb-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--line)] bg-[var(--raised)]">
              <Icon size={18} strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold leading-tight">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.company}, ${item.role}, ${item.date}`}
                  className="inline-block py-1 underline decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[var(--ink-soft)]"
                >
                  {item.company}
                </a>
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-soft)]">{item.role}</p>
            </div>
          </div>

          <span className="inline-flex items-center rounded-md border-2 border-[#111] bg-[var(--yellow)] px-2.5 py-1 text-xs font-semibold text-[#111] tabular-nums">
            {item.date}
          </span>
        </div>

        {item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 border-t-2 border-[var(--line)] pt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--ink-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  )
}

export default function Timeline() {
  const { t } = useLanguage()

  return (
    <section id="timeline" className="section-padding">
      <div className="mx-auto max-w-[960px]">
        <SectionHeading
          number="02"
          title={t('timeline.title')}
          subtitle={t('timeline.subtitle')}
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-[var(--line)]"
          />
          <ol className="flex flex-col gap-8">
            {timeline.map((item) => (
              <TimelineItem key={`${item.company}-${item.role}`} item={item} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
