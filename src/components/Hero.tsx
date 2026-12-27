import { ArrowDown, Download } from 'lucide-react'
import { personalInfo, skillsFrameworks, skillsLanguages, timeline } from '../data/portfolioData'
import { trackEvent } from '../hooks/useAnalytics'
import { useLanguage } from '../hooks/useLanguage'

const socialLinks = [
  {
    href: `https://github.com/${personalInfo.githubUsername}`,
    label: 'GitHub',
  },
  {
    href: `https://linkedin.com/in/${personalInfo.linkedinUsername}`,
    label: 'LinkedIn',
  },
  {
    href: `mailto:${personalInfo.email}`,
    label: 'Email',
  },
]

function EngineerCard() {
  const { t } = useLanguage()
  const currentRole = timeline[0]
  const coreStack = [...skillsLanguages, ...skillsFrameworks]
    .filter((skill) => skill.weight >= 5)
    .slice(0, 6)

  return (
    <div className="nb-panel nb-enter nb-enter-late w-full max-w-[480px] overflow-hidden lg:justify-self-end">
      <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--line)] bg-[var(--raised)] px-5 py-3">
        <span className="text-sm font-semibold">{t('hero.card.label')}</span>
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-[var(--line)] bg-[var(--yellow)]" />
          <span className="h-2.5 w-2.5 rounded-sm border border-[var(--line)]" />
          <span className="h-2.5 w-2.5 rounded-sm border border-[var(--line)]" />
        </span>
      </div>

      <div className="p-5 md:p-6">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border-2 border-[#111] bg-[var(--pink)] font-display text-xl font-bold text-[#111] shadow-[3px_3px_0_#111]"
          >
            AN
          </span>
          <div>
            <p className="font-display text-2xl font-bold leading-tight">{personalInfo.name}</p>
            <p className="mt-1 text-sm font-medium text-[var(--ink-soft)]">{t('hero.role')}</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t-2 border-[var(--line)] pt-5">
          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3">
            <dt className="text-xs font-medium leading-5 text-[var(--ink-muted)]">
              {t('hero.card.current')}
            </dt>
            <dd className="text-sm leading-5">
              <span className="font-semibold">{currentRole.role}</span>
              <span className="mt-0.5 block text-[var(--ink-soft)]">
                {currentRole.company} · <span className="tabular-nums">{currentRole.date}</span>
              </span>
            </dd>
          </div>

          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3">
            <dt className="text-xs font-medium leading-5 text-[var(--ink-muted)]">
              {t('hero.card.stack')}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {coreStack.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-xs font-medium leading-4"
                >
                  {skill.name}
                </span>
              ))}
            </dd>
          </div>

          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3">
            <dt className="text-xs font-medium leading-5 text-[var(--ink-muted)]">
              {t('hero.card.location')}
            </dt>
            <dd className="text-sm leading-5">{t('hero.location')}</dd>
          </div>

          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-3">
            <dt className="text-xs font-medium leading-5 text-[var(--ink-muted)]">GitHub</dt>
            <dd className="min-w-0 text-sm leading-5">
              <a
                href={`https://github.com/${personalInfo.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words underline decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[var(--ink-soft)]"
              >
                {personalInfo.githubUsername}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()
  const nameParts = personalInfo.name.split(' ')
  const firstName = nameParts[0]
  const lastName = nameParts.slice(1).join(' ')

  return (
    <section id="home" className="flex min-h-svh items-center pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="nb-enter">
          <p className="mb-5 text-sm font-medium text-[var(--ink-soft)]">{t('hero.kicker')}</p>

          <h1 className="font-display text-[clamp(3.5rem,8.5vw,7rem)] font-bold leading-[0.92] tracking-[-0.04em]">
            <span className="block">{firstName}</span>
            <span className="mt-3 inline-block rounded-xl border-[3px] border-[#111] bg-[var(--pink)] px-4 pb-3 pt-2 text-[#111] shadow-[6px_6px_0_#111]">
              {lastName}
            </span>
          </h1>

          <p className="mt-8 text-lg font-medium text-[var(--ink-soft)] md:text-xl">
            {t('hero.role')}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="nb-button nb-button-primary"
              data-cuelume-press
              data-cuelume-release
            >
              {t('hero.viewProjects')}
              <ArrowDown size={18} strokeWidth={1.75} />
            </a>
            <a
              href={personalInfo.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('resume-click', { source: 'hero' })}
              className="nb-button nb-button-secondary"
              data-cuelume-press
              data-cuelume-release
            >
              <Download size={18} strokeWidth={1.75} />
              {t('hero.downloadCv')}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
            {socialLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social-click', { platform: label })}
                className="underline decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[var(--ink-soft)]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <EngineerCard />
      </div>
    </section>
  )
}
