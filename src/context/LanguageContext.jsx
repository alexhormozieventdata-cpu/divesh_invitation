import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Globe } from 'lucide-react'
import { LANGUAGE_OPTIONS, translations } from '../data/translations'

const STORAGE_KEY = 'royal_wedding_lang_v1'

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
})

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved && translations[saved] ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = (nextLang) => {
    if (!translations[nextLang]) return
    setLangState(nextLang)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang)
    } catch {
      // Ignore storage errors
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang] || translations.en,
    }),
    [lang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export function LanguageSwitcher({ className = '', compact = false }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language switcher: English, Hindi, Sanskrit"
      className={`inline-flex items-center gap-1 rounded-full border border-[#d8b66e]/45 bg-[#160b1b]/85 p-1 backdrop-blur-md ${className}`}
    >
      {!compact && <Globe className="w-3.5 h-3.5 text-[#d8b66e] ml-2 mr-0.5 hidden sm:block" aria-hidden="true" />}
      {LANGUAGE_OPTIONS.map((option) => {
        const active = lang === option.code
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            title={option.label}
            className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all whitespace-nowrap ${
              active
                ? 'bg-[#d8b66e] text-[#160b1b] font-semibold shadow-[0_0_12px_rgba(216,182,110,0.45)]'
                : 'text-[#c4b2c4] hover:text-[#f1d99b]'
            }`}
          >
            {option.shortLabel}
          </button>
        )
      })}
    </div>
  )
}
