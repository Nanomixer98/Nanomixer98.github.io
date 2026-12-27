import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'

export default function ThemeToggle({
  dark,
  onToggle,
}: {
  dark: boolean
  onToggle: () => void
}) {
  const { t } = useLanguage()

  return (
    <button
      type="button"
      data-cuelume-toggle
      onClick={onToggle}
      className="nb-icon-button cursor-pointer"
      aria-label={t('a11y.theme')}
    >
      {dark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
    </button>
  )
}
