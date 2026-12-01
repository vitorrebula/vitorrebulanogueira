import { Moon, Sun } from '@phosphor-icons/react'
import { setLang, setTheme, useContent, useLang, useTheme, type Lang } from '../lib/preferences'

const LANGS: { id: Lang; label: string; name: string; tag: string }[] = [
  { id: 'pt', label: 'PT', name: 'Português', tag: 'pt-BR' },
  { id: 'en', label: 'EN', name: 'English', tag: 'en' },
]

export function PreferenceToggles() {
  const { nav } = useContent()
  const lang = useLang()
  const theme = useTheme()
  const themeLabel = theme === 'dark' ? nav.useLight : nav.useDark

  return (
    <div className="flex items-center gap-1">
      <div role="group" aria-label={nav.language} className="flex items-center font-mono text-xs tracking-[0.1em]">
        {LANGS.map(({ id, label, name, tag }, i) => (
          <span key={id} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="text-line">
                /
              </span>
            )}
            <button
              type="button"
              lang={tag}
              title={name}
              aria-pressed={lang === id}
              onClick={() => setLang(id)}
              className={`flex h-10 min-w-9 items-center justify-center transition-colors ${
                lang === id ? 'text-accent' : 'text-muted hover:text-paper'
              }`}
            >
              {label}
            </button>
          </span>
        ))}
      </div>

      <button
        type="button"
        aria-label={themeLabel}
        title={themeLabel}
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
      >
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  )
}
