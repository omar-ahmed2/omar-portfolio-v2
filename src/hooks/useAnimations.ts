import { useEffect } from 'react'

/**
 * Reveals, staggers, brush draws and counters.
 * No animation library: one IntersectionObserver pass, one shared rAF loop for the numbers,
 * and every property animated is transform, opacity or clip-path. Nothing touches layout.
 */
export function useAnimations(snap: boolean, deps: unknown[] = []) {
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || snap) {
      root.classList.remove('anim')
      return
    }
    root.classList.add('anim')

    /* stagger slots are computed once; CSS owns the timing */
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach(box => {
      Array.from(box.children).forEach((kid, i) => (kid as HTMLElement).style.setProperty('--i', String(Math.min(i, 12))))
    })

    const reveal = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('in')
          reveal.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
    )
    document.querySelectorAll('.reveal,[data-stagger],.brush,mark.wm').forEach(el => reveal.observe(el))

    /* counters: parse the approved text, keep its suffix, count up once */
    type Item = { el: HTMLElement; target: number; suffix: string; start: number; started: boolean; done: boolean }
    const items: Item[] = []
    document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
      const raw = el.dataset.count || ''
      const digits = raw.replace(/[^\d]/g, '')
      if (!digits) return
      const suffix = raw.slice(raw.lastIndexOf(digits[digits.length - 1]) + 1)
      items.push({ el, target: parseInt(digits, 10), suffix, start: 0, started: false, done: false })
      el.textContent = '0' + suffix
    })

    let raf = 0
    const tick = (now: number) => {
      let live = false
      for (const c of items) {
        if (!c.started || c.done) continue
        if (!c.start) c.start = now
        const p = Math.min(1, (now - c.start) / 1100)
        const eased = 1 - Math.pow(1 - p, 3)
        c.el.textContent = Math.round(c.target * eased).toLocaleString('en-US') + c.suffix
        if (p >= 1) c.done = true
        else live = true
      }
      if (live) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    /* anything already on screen at load starts immediately */
    for (const c of items) {
      const r = c.el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) c.started = true
    }
    if (items.some(c => c.started)) kick()

    const counterObs = new IntersectionObserver(
      entries => {
        let any = false
        for (const e of entries) {
          if (!e.isIntersecting) continue
          for (const c of items) if (c.el === e.target || e.target.contains(c.el)) { c.started = true; any = true }
          counterObs.unobserve(e.target)
        }
        if (any) kick()
      },
      { threshold: 0.35 },
    )
    items.forEach(c => counterObs.observe(c.el))

    return () => {
      reveal.disconnect()
      counterObs.disconnect()
      cancelAnimationFrame(raf)
      root.classList.remove('anim')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap, ...deps])
}
