import { useCallback, useEffect, useMemo, useState } from 'react'
import { T, type Dict, type Lang } from '../data/content'
import { applyLocaleHead, languageHref, type SiteLocation } from '../seo'

export type Theme = 'dark' | 'light'
export type OnlySection = 'home' | 'stack' | 'work' | 'experience' | 'contact' | null

/* English is the site's primary language; Arabic is the switch. */
export function useSite(site: SiteLocation) {
  const { query: q } = site
  const [lang, setLang] = useState<Lang>(site.lang)
  const [theme, setTheme] = useState<Theme>(q.get('theme') === 'light' ? 'light' : 'dark')
  const snap = q.has('snap')
  const only = (q.get('only') as OnlySection) ?? null

  const t: Dict = useMemo(() => T[lang], [lang])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    html.dataset.theme = theme
    html.dataset.look = theme === 'light' ? 'paper' : 'ink'
    applyLocaleHead(lang)
  }, [lang, theme])

  useEffect(() => {
    document.body.classList.toggle('snap', snap)
    if (only) document.body.classList.add(`only-${only}`)
    if (snap) document.documentElement.style.scrollBehavior = 'auto'
  }, [snap, only])

  const toggleLang = useCallback((event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    const next = lang === 'ar' ? 'en' : 'ar'
    window.history.replaceState(null, '', languageHref(next, new URLSearchParams(window.location.search)) + window.location.hash)
    setLang(next)
  }, [lang])
  const toggleTheme = useCallback(() => setTheme(th => (th === 'dark' ? 'light' : 'dark')), [])

  return { lang, theme, t, toggleLang, toggleTheme, snap, only }
}
