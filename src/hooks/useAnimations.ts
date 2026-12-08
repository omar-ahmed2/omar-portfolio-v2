import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Section reveals + floating decorations.
 * Every section hands its content over on scroll; nothing loops or stalls.
 * Always skipped under prefers-reduced-motion or ?snap=1 (screenshot mode).
 */
export function useAnimations(snap: boolean, deps: unknown[] = []) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || snap) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // floating orbs and asterisks
      document.querySelectorAll('.orb,.ast').forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-18, 18),
          x: gsap.utils.random(-12, 12),
          duration: gsap.utils.random(5, 8),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.4,
        })
      })

      // block reveals: short, calm, one direction
      document.querySelectorAll('.reveal').forEach(el => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // staggered children: cards, rows, chips, links
      document.querySelectorAll('[data-stagger]').forEach(box => {
        const kids = Array.from(box.children)
        if (!kids.length) return
        gsap.from(kids, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: box, start: 'top 86%' },
        })
      })

      // brush strokes draw on scroll
      document.querySelectorAll('.brush .draw, mark.wm .draw').forEach(p => {
        gsap.fromTo(
          p,
          { strokeDashoffset: 100, strokeDasharray: 100 },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: p.closest('h1,h2,.hero-sub') || p, start: 'top 85%' },
          },
        )
      })

      // hero intro
      gsap.from('.hero-name', { y: 70, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.1 })
      gsap.from('.hero-sub,.hero-cta,.eyebrow', { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.3 })
      gsap.from('.strip', { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.45 })

      // scroll-velocity kick, gentle: the page leans into the scroll, never snaps
      const skewSetter = gsap.quickSetter('main', 'skewY', 'deg')
      const clampSkew = gsap.utils.clamp(-1.6, 1.6)
      const proxy = { skew: 0 }
      ScrollTrigger.create({
        onUpdate: self => {
          const v = clampSkew(self.getVelocity() / -900)
          if (Math.abs(v) > Math.abs(proxy.skew)) {
            proxy.skew = v
            gsap.to(proxy, {
              skew: 0,
              duration: 0.7,
              ease: 'power3',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            })
          }
        },
      })
    })
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap, ...deps])
}
