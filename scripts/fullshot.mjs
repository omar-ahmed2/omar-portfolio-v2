import puppeteer from 'puppeteer-core'
const [,, outDir = 'shots7'] = process.argv
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null })
const shots = [
  { name: 'full-desktop-1440.png', width: 1440, height: 900, mobile: false },
  { name: 'full-mobile-390.png', width: 390, height: 844, mobile: true },
]
for (const s of shots) {
  const page = await browser.newPage()
  await page.setViewport({ width: s.width, height: s.height, deviceScaleFactor: 1, isMobile: s.mobile, hasTouch: s.mobile })
  await page.goto('http://localhost:8899/?snap=1', { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise(r => setTimeout(r, 3000))
  await page.evaluate(async () => {
    await new Promise(res => {
      let y = 0
      const step = () => {
        window.scrollTo(0, y); y += window.innerHeight * 0.8
        if (y < document.body.scrollHeight) setTimeout(step, 60); else { window.scrollTo(0, 0); setTimeout(res, 400) }
      }
      step()
    })
  })
  const h = await page.evaluate(() => document.body.scrollHeight)
  await page.screenshot({ path: `${outDir}/${s.name}`, fullPage: true })
  console.log(s.name, 'pageHeight', h)
  await page.close()
}
await browser.disconnect()
