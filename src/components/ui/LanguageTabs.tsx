import { useLanguage } from '../../hooks/useLanguage'

export default function LanguageTabs() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      className="flex items-center rounded-lg border-2 border-[var(--line)] bg-[var(--surface)]"
      role="group"
      aria-label={t('a11y.language')}
    >
      {(['en', 'es'] as const).map((l) => (
        <button
          data-cuelume-toggle
          key={l}
          type="button"
          aria-pressed={locale === l}
          aria-label={t(l === 'en' ? 'a11y.english' : 'a11y.spanish')}
          onClick={() => {
            if (l !== locale) setLocale(l)
          }}
          className={`relative h-9 px-3 text-xs font-semibold uppercase transition-colors duration-150 cursor-pointer focus-visible:z-10 first:rounded-l-[6px] last:rounded-r-[6px] ${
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
