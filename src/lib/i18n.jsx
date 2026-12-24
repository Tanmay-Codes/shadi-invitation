import { createContext, useContext } from 'react'
export const LangContext = createContext({ lang: 'en', t: (o) => (o && o.en) || '' })
export const useLang = () => useContext(LangContext)
export const makeT = (lang) => (o) => (o == null ? '' : typeof o === 'string' ? o : o[lang] ?? o.en ?? '')
