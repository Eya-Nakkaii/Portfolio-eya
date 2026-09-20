import { useState } from 'react'
import { translations } from './content'
import { LanguageContext } from './languageContextObject'

// English is always the language the site opens in.
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
