import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const url = process.argv[2], label = process.argv[3]
const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null })
const p = await b.newPage()
await p.bringToFront()
const cdp = await p.target().createCDPSession()
await cdp.send('Network.enable')
await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 })
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
let bytes = 0, reqs = 0
cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; reqs++ })
await p.evaluateOnNewDocument(() => {
  window.__lt = 0; window.__lcp = 0
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lt += e.duration }).observe({ type: 'longtask', buffered: true }) } catch {}
  try { new PerformanceObserver(l => { const es = l.getEntries(); if (es.length) window.__lcp = es[es.length - 1].startTime }).observe({ type: 'largest-contentful-paint', buffered: true }) } catch {}
})
const t0 = Date.now()
console.error('t goto', Date.now()-t0)
await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 })
console.error('t dcl', Date.now()-t0)
await p.waitForFunction('document.readyState==="complete"', { timeout: 60000 }).catch(()=>{})
const loadMs = Date.now() - t0
console.error('t load', loadMs)
await new Promise(r => setTimeout(r, 2500))
console.error('t measured')
const m = await p.evaluate(() => {
  const n = performance.getEntriesByType('navigation')[0] || {}
  const paint = {}
  for (const e of performance.getEntriesByType('paint')) paint[e.name] = Math.round(e.startTime)
  const res = performance.getEntriesByType('resource')
  let decoded = 0; for (const r of res) decoded += r.decodedBodySize || 0
  return { lcp: Math.round(window.__lcp), longTasksMs: Math.round(window.__lt), fcp: paint['first-contentful-paint'] || null, loadEvent: Math.round(n.loadEventEnd || 0), resources: res.length, decodedKB: Math.round(decoded / 1024) }
})
const scroll = await p.evaluate(async () => {
  const H = document.documentElement.scrollHeight, vh = innerHeight
  const total = H - vh
  const dur = 6000, stepPx = Math.max(1, Math.round(total / (dur / 16.67)))
  let frames = 0, dropped = 0, long = 0, maxDt = 0, last = performance.now(), y = 0
  const start = performance.now()
  await new Promise(res => {
    function tick(t) {
      const dt = t - last; last = t; frames++
      if (dt > 25) { dropped += Math.round(dt / 16.67) - 1; long++ }
      if (dt > maxDt) maxDt = dt
      y = Math.min(total, y + stepPx)
      window.scrollTo({ top: y, behavior: 'instant' })
      if (y >= total || performance.now() - start > dur + 4000) { res(); return }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    setTimeout(res, dur + 6000)
  })
  const elapsed = Math.round(performance.now() - start)
  return { frames, dropped, longFrames: long, maxFrameMs: Math.round(maxDt), elapsedMs: elapsed, pageHeight: H, avgFps: Math.round(frames / (elapsed / 1000)) }
})
const out = { label, url, loadMs, transferKB: Math.round(bytes / 1024), requests: reqs, ...m, scroll }
fs.writeFileSync(`live/perf-${label}.json`, JSON.stringify(out, null, 2))
console.log(JSON.stringify(out, null, 1))
await p.close()
