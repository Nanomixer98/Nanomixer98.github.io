import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { personalInfo } from '../data/portfolioData'
import { useLanguage } from '../hooks/useLanguage'
import BrandMark from './ui/BrandMark'
import LanguageTabs from './ui/LanguageTabs'
import ThemeToggle from './ui/ThemeToggle'

const SECTIONS: Array<[string, string]> = [
  ['privacy.intro.title', 'privacy.intro.body'],
  ['privacy.controller.title', 'privacy.controller.body'],
  ['privacy.data.title', 'privacy.data.body'],
  ['privacy.third.title', 'privacy.third.body'],
  ['privacy.basis.title', 'privacy.basis.body'],
  ['privacy.rights.title', 'privacy.rights.body'],
  ['privacy.retention.title', 'privacy.retention.body'],
  ['privacy.optout.title', 'privacy.optout.body'],
  ['privacy.changes.title', 'privacy.changes.body'],
]

export default function Privacy({
  dark,
  onToggle,
}: {
  dark: boolean
  onToggle: () => void
}) {
  const { t } = useLanguage()
  const { search } = useLocation()

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-[var(--line)] bg-[var(--paper)]">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between gap-4 px-4 md:px-8">
          <Link
            to={{ pathname: '/', search }}
            className="inline-flex items-center gap-3 rounded-lg"
            aria-label={t('privacy.back')}
          >
            <BrandMark />
            <span className="hidden text-sm font-medium sm:inline">{t('privacy.back')}</span>
          </Link>

          <div className="flex items-center gap-3">
            <LanguageTabs />
            <ThemeToggle dark={dark} onToggle={onToggle} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-4 py-12 md:px-8 md:py-16">
        <div className="mb-10 max-w-2xl border-b-2 border-[var(--line)] pb-8">
          <p className="mb-3 text-sm font-medium text-[var(--ink-soft)]">
            {t('privacy.updated')}
          </p>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em]">
            {t('privacy.title')}
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          {SECTIONS.map(([titleKey, bodyKey]) => (
            <article key={titleKey} className="nb-card p-6 md:p-8">
              <h2 className="mb-3 font-display text-lg font-bold leading-snug">
                {t(titleKey)}
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--ink-soft)]">
                {t(bodyKey)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4">
          <Link
            to={{ pathname: '/', search }}
            className="nb-button nb-button-secondary"
          >
            <ArrowLeft size={18} strokeWidth={1.75} />
            {t('privacy.back')}
          </Link>
          <p className="text-sm text-[var(--ink-muted)]">{personalInfo.email}</p>
        </div>
      </main>
    </>
  )
}
