import { createContext, useCallback, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { translations, DEFAULT_LOCALE, SUPPORTED_LOCALES } from '../i18n'
import type { Locale } from '../i18n'

export interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

function getLocaleFromSearch(search: string): Locale {
  const lang = new URLSearchParams(search).get('lang')

  if (lang && SUPPORTED_LOCALES.includes(lang as Locale)) {
    return lang as Locale
  }

  return DEFAULT_LOCALE
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const locale = getLocaleFromSearch(location.search)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback(
    (newLocale: Locale) => {
      const params = new URLSearchParams(location.search)
      params.set('lang', newLocale)
      const search = params.toString()

      navigate(
        {
          pathname: location.pathname,
          search: search ? `?${search}` : '',
          hash: location.hash,
        },
        { replace: true, state: location.state },
      )
    },
    [location.hash, location.pathname, location.search, location.state, navigate],
  )

  const t = useCallback(
    (key: string): string => {
      return translations[locale][key] ?? translations[DEFAULT_LOCALE][key] ?? key
    },
    [locale],
  )

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
