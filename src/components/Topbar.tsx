import { useEffect, useState } from 'react'
import type { Dict } from '../data/content'

interface Props {
  t: Dict
  lang: string
  theme: string
  langHref: string
  onToggleLang: (event: React.MouseEvent<HTMLAnchorElement>) => void
  onToggleTheme: () => void
}

const IDS = ['home', 'stack', 'work', 'experience', 'contact']

export function Topbar({ t, lang, theme, langHref, onToggleLang, onToggleTheme }: Props) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const seen = new Map<string, number>()
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => seen.set(e.target.id, e.intersectionRatio))
        let best = 'home'
        let ratio = 0
        seen.forEach((r, id) => {
          if (r > ratio) {
            ratio = r
            best = id
          }
        })
        if (ratio > 0) setActive(best)
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85] },
    )
    IDS.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [lang])

  const links = [
    { id: 'home', label: t.nav[0] },
    { id: 'stack', label: t.nav[1] },
    { id: 'work', label: t.nav[2] },
    { id: 'experience', label: t.nav[3] },
    { id: 'contact', label: t.nav[4] },
  ]

  const navLinks = (cls: string) => (
    <nav className={cls}>
      {links.map(l => (
        <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-here' : undefined} aria-current={active === l.id ? 'true' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )

  return (
    <>
    <header className="topbar">
      <span className="bar-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="logo" href="#home">
        {t.logo}
        <b>.</b>
      </a>
      {navLinks('nav nav-top')}
      <div className="toggles">
        <a className="tbtn" href={langHref} hrefLang={lang === 'ar' ? 'en' : 'ar'} onClick={onToggleLang} aria-label={lang === 'ar' ? 'English' : 'العربية'}>
          {lang === 'ar' ? 'EN' : 'ع'}
        </a>
        <button className="tbtn" onClick={onToggleTheme} aria-label="theme">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
    {navLinks('nav nav-dock')}
    </>
  )
}
