import { ChevronDown, Code2, Layers, Wrench } from 'lucide-react'
import { useState } from 'react'
import {
  skillsFrameworks,
  skillsLanguages,
  skillsTools,
} from '../data/portfolioData'
import { useLanguage } from '../hooks/useLanguage'
import type { SkillCategory } from '../types'
import SectionHeading from './ui/SectionHeading'

const COLLAPSED_COUNT = 12

function getLevel(weight: number) {
  if (weight >= 4) return 'advanced'
  if (weight === 3) return 'intermediate'
  return 'familiar'
}

const levelMarker: Record<string, string> = {
  advanced: 'bg-[var(--lime)]',
  intermediate: 'bg-[var(--yellow)]',
  familiar: 'bg-[var(--pink)]',
}

function SkillLevel({ weight }: { weight: number }) {
  const level = getLevel(weight)

  return (
    <span
      aria-hidden="true"
      className={`h-2.5 w-2.5 shrink-0 rounded-[3px] border border-[var(--line)] ${levelMarker[level]}`}
    />
  )
}

function SkillCard({
  title,
  icon: Icon,
  skills,
  className = '',
}: SkillCategory & { className?: string }) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const canCollapse = skills.length > COLLAPSED_COUNT
  const visibleSkills = expanded ? skills : skills.slice(0, COLLAPSED_COUNT)
  const hiddenCount = skills.length - COLLAPSED_COUNT

  return (
    <article className={`nb-card flex flex-col p-6 md:p-8 ${className}`}>
      <div className="mb-6 flex items-center gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--line)] bg-[var(--raised)]">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <h3 className="font-display text-lg font-bold leading-tight">{title}</h3>
      </div>

      <div className="flex flex-1 flex-wrap content-start gap-2">
        {visibleSkills.map((skill) => (
          <span key={skill.name} className="nb-chip">
            {skill.name}
            <SkillLevel weight={skill.weight} />
          </span>
        ))}
      </div>

      {canCollapse && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 self-start rounded-md border-2 border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold transition-colors duration-150 hover:bg-[var(--raised)]"
        >
          {expanded ? t('skills.showLess') : `${t('skills.showMore')} (+${hiddenCount})`}
          <ChevronDown
            size={16}
            strokeWidth={1.75}
            className={`transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </article>
  )
}

export default function Skills() {
  const { t } = useLanguage()

  const categories: SkillCategory[] = [
    { title: t('skills.languages'), icon: Code2, skills: skillsLanguages },
    { title: t('skills.frameworks'), icon: Layers, skills: skillsFrameworks },
    { title: t('skills.tools'), icon: Wrench, skills: skillsTools },
  ]

  const legendItems = [
    { labelKey: 'skills.advanced', marker: levelMarker.advanced },
    { labelKey: 'skills.intermediate', marker: levelMarker.intermediate },
    { labelKey: 'skills.familiar', marker: levelMarker.familiar },
  ]

  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          number="01"
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--ink-soft)]">
          {legendItems.map(({ labelKey, marker }) => (
            <div key={labelKey} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-[3px] border border-[var(--line)] ${marker}`}
              />
              {t(labelKey)}
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <SkillCard
              key={cat.title}
              {...cat}
              className={i === categories.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
