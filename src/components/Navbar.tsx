import { Download, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { trackEvent } from '../hooks/useAnalytics'
import { useLanguage } from '../hooks/useLanguage'
import BrandMark from './ui/BrandMark'
import LanguageTabs from './ui/LanguageTabs'
import ThemeToggle from './ui/ThemeToggle'

const navKeys = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.experience', href: '#timeline' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.contact', href: '#contact' },
]

export default function Navbar({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (!mobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  return (
    <nav className="fixed inset-x-0 top-0 z-50 h-16 border-b-2 border-[var(--line)] bg-[var(--paper)]">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 md:px-8">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 rounded-lg"
          aria-label={personalInfo.name}
        >
          <BrandMark />
          <span className="hidden font-display text-base font-bold sm:inline">
            {personalInfo.name}
          </span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <div className="flex items-center gap-1">
            {navKeys.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition-colors duration-150 hover:bg-[var(--raised)] hover:text-[var(--ink)]"
                data-cuelume-hover="tick"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageTabs />
            <ThemeToggle dark={dark} onToggle={onToggle} />
            <a
              data-cuelume-press
              data-cuelume-release
              href={personalInfo.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('resume-click', { source: 'navbar' })}
              className="nb-button nb-button-primary"
            >
              <Download size={18} strokeWidth={1.75} />
              {t('nav.resume')}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageTabs />
          <ThemeToggle dark={dark} onToggle={onToggle} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="nb-icon-button cursor-pointer"
            aria-label={mobileOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.75} />
            ) : (
              <Menu size={18} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="nb-enter border-b-2 border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {navKeys.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink-soft)] transition-colors duration-150 hover:bg-[var(--raised)] hover:text-[var(--ink)]"
              >
                {t(link.key)}
              </a>
            ))}
            <a
              href={personalInfo.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('resume-click', { source: 'navbar-mobile' })
                setMobileOpen(false)
              }}
              className="nb-button nb-button-primary mt-3 w-full"
            >
              <Download size={18} strokeWidth={1.75} />
              {t('nav.resume')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
