import { Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { trackEvent } from '../hooks/useAnalytics'
import { useLanguage } from '../hooks/useLanguage'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-[960px]">
        <div className="nb-focus-ink rounded-2xl border-[3px] border-[#111] bg-[var(--yellow)] p-8 text-[#111] shadow-[8px_8px_0_#111] md:p-14">
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 min-w-10 items-center justify-center rounded-md border-2 border-[#111] bg-[#fff7e6] px-2 font-display text-sm font-bold text-[#111] shadow-[2px_2px_0_#111] tabular-nums"
            >
              04
            </span>
            <span aria-hidden="true" className="h-0.5 w-10 bg-[#111]" />
          </div>

          <h2 className="max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            {t('contact.title')}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2b2315] md:text-lg">
            {t('contact.subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${personalInfo.email}`}
              onClick={() => trackEvent('contact-click', { action: 'say-hello' })}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border-2 border-[#111] bg-[#fff7e6] px-5 text-sm font-semibold text-[#111] shadow-[4px_4px_0_#111] transition-[transform,box-shadow,background-color] duration-150 ease-[var(--ease-out)] hover:bg-white active:translate-x-1 active:translate-y-1 active:shadow-none"
              data-cuelume-press
              data-cuelume-release
            >
              <Mail size={18} strokeWidth={1.75} />
              {t('contact.cta')}
            </a>

            <p className="break-all text-sm font-medium text-[#2b2315] tabular-nums">
              {personalInfo.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
