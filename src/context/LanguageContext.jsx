import { createContext, useContext, useEffect, useState } from 'react'
import { en } from '../locales/en'
import { hi } from '../locales/hi'

const STORAGE_KEY = 'om_jewellers_lang'
const TRANSLATIONS = { en, hi }

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: en,
})

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved === 'hi' ? 'hi' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [lang])

  const setLang = (next) => {
    if (next === 'en' || next === 'hi') {
      setLangState(next)
    }
  }

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'hi' : 'en'))
  }

  const value = {
    lang,
    setLang,
    toggleLang,
    t: TRANSLATIONS[lang],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
