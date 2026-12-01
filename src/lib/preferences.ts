import { useSyncExternalStore } from 'react'
import { en } from '../content/en'
import { pt, type Content } from '../content/pt'

export type Theme = 'dark' | 'light'
export type Lang = 'pt' | 'en'

const CONTENT: Record<Lang, Content> = { pt, en }
const THEME_COLOR: Record<Theme, string> = { dark: '#0a0a0c', light: '#f5f6f4' }

// O <html> guarda o estado: public/preferences.js o define antes de o React carregar.
const root = document.documentElement
const listeners = new Set<() => void>()

const getTheme = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark')
const getLang = (): Lang => (root.lang === 'en' ? 'en' : 'pt')

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function setMeta(name: string, content: string) {
  document.querySelector(`meta[name="${name}"]`)?.setAttribute('content', content)
}

function syncHead() {
  const { meta } = CONTENT[getLang()]
  document.title = meta.title
  setMeta('description', meta.description)
  setMeta('color-scheme', getTheme())
  setMeta('theme-color', THEME_COLOR[getTheme()])
}

function save(key: 'theme' | 'lang', value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Sem acesso ao armazenamento: a escolha vale só até a página ser recarregada.
  }
  syncHead()
  listeners.forEach((listener) => listener())
}

export function setTheme(theme: Theme) {
  const apply = () => {
    root.dataset.theme = theme
    save('theme', theme)
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !document.startViewTransition) apply()
  else document.startViewTransition(apply)
}

export function setLang(lang: Lang) {
  root.lang = lang === 'en' ? 'en' : 'pt-BR'
  save('lang', lang)
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme)
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang)
}

/** Textos do site no idioma escolhido. */
export function useContent(): Content {
  return CONTENT[useLang()]
}

syncHead()
