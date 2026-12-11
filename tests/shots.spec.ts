import { test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

// Chụp mọi trang ở 375px và 1280px, sáng và tối, vào thư mục screenshots/ (không commit).
// CI tải thư mục này lên thành artifact để so với Figma bằng mắt.
const WIDTHS = [375, 1280]

for (const path of PAGES) {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      test(`shot: ${path} ${theme} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
        await page.goto(path)
        const name = (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) + `-${theme}-${width}.png`
        await page.screenshot({ path: `screenshots/${name}`, fullPage: true })
      })
    }
  }
}
