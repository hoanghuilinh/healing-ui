import { test } from "@playwright/test"

import { seconds } from "./hard-mode"
import { PAGES, THEMES } from "./pages"

// Chụp mọi trang ở 375px và 1280px, sáng và tối, vào thư mục screenshots/ (không commit).
// CI tải thư mục này lên thành artifact để so với Figma bằng mắt.
const WIDTHS = [375, 1280]
const MAX_HEIGHT = 16_000

// Trang độc lập: chạy song song trong cùng file.
test.describe.configure({ mode: "parallel" })

// Mỗi trang mở một lần rồi đổi chế độ sáng tối và bề ngang: mở lại 4 lần tốn 12 phút CI cho 556 trang (22/12/2026).
for (const path of PAGES) {
  test(`shot: ${path}`, async ({ page }) => {
    test.setTimeout(seconds(240))
    await page.emulateMedia({ colorScheme: THEMES[0], reducedMotion: "reduce" })
    await page.setViewportSize({ width: WIDTHS[0], height: 900 })
    await page.goto(path)
    // Hàng tin ở xa được trình duyệt bỏ qua (content-visibility), chụp cả trang sẽ ra khung chat trống: vẽ đủ mọi hàng.
    await page.addStyleTag({
      content: '[class*="content-visibility:auto"]{content-visibility:visible!important}',
    })
    const base = path === "/" ? "home" : path.slice(1).replaceAll("/", "-")
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      for (const theme of THEMES) {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
        // Hai khung hình: đủ để ResizeObserver (biểu đồ, hàng tab) và matchMedia chạy xong.
        const height = await page.evaluate(async () => {
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
          return document.documentElement.scrollHeight
        })
        const name = `${base}-${theme}-${width}.png`
        // Chromium không chụp nổi ảnh quá cao: chia thành nhiều phần, phần đầu giữ tên cũ.
        if (height <= MAX_HEIGHT) {
          await page.screenshot({ path: `screenshots/${name}`, fullPage: true })
          continue
        }
        for (let y = 0, part = 1; y < height; y += MAX_HEIGHT, part++) {
          await page.screenshot({
            path: `screenshots/${part === 1 ? name : name.replace(".png", `-${part}.png`)}`,
            fullPage: true,
            clip: { x: 0, y, width, height: Math.min(MAX_HEIGHT, height - y) },
          })
        }
      }
    }
  })
}
