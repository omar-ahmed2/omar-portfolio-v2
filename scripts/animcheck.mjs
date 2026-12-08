import puppeteer from 'puppeteer-core'
const url = process.argv[2]
const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null })
const p = await b.newPage()
await p.bringToFront()
await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
await p.goto(url, { waitUntil: 'networkidle2' })
await new Promise(r => setTimeout(r, 1800))
const hero = await p.evaluate(() => {
  const g = (s) => { const e = document.querySelector(s); if (!e) return null; const c = getComputedStyle(e); return { op: c.opacity, tr: c.transform } }
  return { anim: document.documentElement.classList.contains('anim'), word: g('.hc-w1'), photo: g('.hc-photo-in'), sub: g('.hero-sub'), cta: g('.hero-cta'), stat: document.querySelector('.fcard-stat b')?.textContent, imgsrc: document.querySelector('.hc-photo img')?.currentSrc }
})
await p.screenshot({ path: 'live/anim-hero.png' })
// scroll through the page in steps, then report anything still hidden
const res = await p.evaluate(async () => {
  const H = document.documentElement.scrollHeight
  for (let y = 0; y < H; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 120)) }
  window.scrollTo({ top: 0, behavior: 'instant' })
  await new Promise(r => setTimeout(r, 600))
  const hidden = []
  document.querySelectorAll('.reveal,[data-stagger]>*,.sec-title>span').forEach(e => {
    const c = getComputedStyle(e)
    if (parseFloat(c.opacity) < 0.9) hidden.push((e.className || e.tagName).toString().slice(0, 40))
  })
  return { hiddenCount: hidden.length, sample: hidden.slice(0, 6), stats: [...document.querySelectorAll('.stat-num')].map(e => e.textContent), counters: [...document.querySelectorAll('[data-count]')].map(e => e.textContent) }
})
await p.evaluate(() => { const s = document.querySelector('#work'); if (s) s.scrollIntoView({ behavior: 'instant', block: 'start' }) })
await new Promise(r => setTimeout(r, 1200))
await p.screenshot({ path: 'live/anim-work.png' })
console.log(JSON.stringify({ hero, res }, null, 1))
await p.close()
