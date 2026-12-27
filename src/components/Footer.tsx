import { Link, useLocation } from 'react-router-dom'
import { personalInfo } from '../data/portfolioData'
import { useLanguage } from '../hooks/useLanguage'

export default function Footer() {
  const { t } = useLanguage()
  const { search } = useLocation()

  return (
    <footer className="border-t-2 border-[var(--line)] bg-[var(--paper)] px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-[var(--ink-muted)] tabular-nums">
          &copy; {new Date().getFullYear()} {personalInfo.name}
        </p>

        <Link
          to={{ pathname: '/privacy', search }}
          className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 transition-colors duration-150 hover:underline"
        >
          {t('footer.privacy')}
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={`https://github.com/${personalInfo.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-lg border-2 border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold shadow-[3px_3px_0_0_var(--shadow)] transition-[transform,box-shadow,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--raised)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            GitHub
          </a>
          <a
            href={`https://linkedin.com/in/${personalInfo.linkedinUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-lg border-2 border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold shadow-[3px_3px_0_0_var(--shadow)] transition-[transform,box-shadow,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--raised)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
