const { chromium } = require('@playwright/test')
const crypto = require('crypto')
;(async () => {
  const browser = await chromium.launch()
  for (const noBlur of [false, true]) {
    const hashes = {}
    for (let i = 0; i < 5; i++) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
      await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
      await page.goto('http://localhost:3000/docs/icon-button-group')
      await page.evaluate(() => document.fonts.ready)
      if (noBlur) await page.addStyleTag({ content: '*,*::before,*::after{backdrop-filter:none!important}' })
      const cdp = await page.context().newCDPSession(page)
      await cdp.send('DOM.enable'); await cdp.send('CSS.enable')
      const { root } = await cdp.send('DOM.getDocument', { depth: -1 })
      const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'section[aria-labelledby="on-media"] [data-slot="icon-button"]' })
      for (const nodeId of nodeIds) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['focus', 'focus-visible'] })
      const buf = await page.locator('section[aria-labelledby="on-media"]').screenshot({ animations: 'disabled', caret: 'hide' })
      const h = crypto.createHash('md5').update(buf).digest('hex').slice(0, 8)
      hashes[h] = (hashes[h] || 0) + 1
      await page.close()
    }
    console.log(noBlur ? 'không blur' : 'có blur', JSON.stringify(hashes))
  }
  await browser.close()
})()
