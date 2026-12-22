import { test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

// Chụp mọi trang ở 375px và 1280px, sáng và tối, vào thư mục screenshots/ (không commit).
// CI tải thư mục này lên thành artifact để so với Figma bằng mắt.
const WIDTHS = [375, 1280]
const MAX_HEIGHT = 16_000

// Trang độc lập: chạy song song trong cùng file.
test.describe.configure({ mode: "parallel" })

for (const path of PAGES) {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      test(`shot: ${path} ${theme} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
        await page.goto(path)
        const name = (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) + `-${theme}-${width}.png`
        // Chromium không chụp nổi ảnh quá cao (/blocks gom hơn 200 block): chia thành nhiều phần, phần đầu giữ tên cũ.
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        if (height <= MAX_HEIGHT) {
          await page.screenshot({ path: `screenshots/${name}`, fullPage: true })
          return
        }
        test.setTimeout(240_000)
        for (let y = 0, part = 1; y < height; y += MAX_HEIGHT, part++) {
          await page.screenshot({
            path: `screenshots/${part === 1 ? name : name.replace(".png", `-${part}.png`)}`,
            fullPage: true,
            clip: { x: 0, y, width, height: Math.min(MAX_HEIGHT, height - y) },
          })
        }
      })
    }
  }
}
