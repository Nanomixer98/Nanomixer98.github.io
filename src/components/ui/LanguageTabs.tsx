import { useLanguage } from '../../hooks/useLanguage'

export default function LanguageTabs() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      className="flex items-center overflow-hidden rounded-lg border-2 border-[var(--line)] bg-[var(--surface)]"
      role="tablist"
      aria-label={t('a11y.language')}
    >
      {(['en', 'es'] as const).map((l) => (
        <button
          data-cuelume-toggle
          key={l}
          type="button"
          role="tab"
          aria-selected={locale === l}
          onClick={() => {
            if (l !== locale) setLocale(l)
          }}
          className={`h-9 px-3 text-xs font-semibold uppercase transition-colors duration-150 cursor-pointer ${
            locale === l
              ? 'bg-[var(--yellow)] text-[#111]'
              : 'text-[var(--ink-soft)] hover:bg-[var(--raised)]'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
