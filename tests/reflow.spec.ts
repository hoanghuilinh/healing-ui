import { expect, test, type Page } from "@playwright/test"

import { PAGES } from "./pages"

// WCAG 1.4.10 Reflow: không trang nào phải cuộn ngang, từ điện thoại 320 px (cũng là màn 1280 phóng to 400%) tới 1280 px.
// Phần tử tự cuộn trong khung của nó (bảng, khối code, hàng tab) thì được. 1024 là mốc hay vỡ nhất: bố cục desktop của
// Figma vẽ ở 1440, bề rộng cột chép nguyên sang sẽ tràn. Mỗi trang mở một lần rồi đổi bề ngang.
// Section có overflow-hidden thì trang không cuộn nhưng chữ bị cắt mất: kiểm thêm chữ nào lòi khỏi khung cắt.
const WIDTHS = [320, 375, 768, 1024, 1280]

// Mỗi trang một test độc lập: chia cho các worker, nếu không cả file dồn vào một worker (14 phút).
test.describe.configure({ mode: "parallel" })

/** Số px trang tràn ngang và các chữ bị khung overflow-hidden cắt (chữ có dấu ba chấm, chữ trang trí không tính). */
async function measure(page: Page) {
  return page.evaluate(async () => {
    // Hai khung hình: đủ để ResizeObserver, matchMedia chạy xong.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    const cut: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const el = node.parentElement
      if (!node.data.trim() || !el || el.closest("script, style, svg, pre, [inert], [aria-hidden=true], [hidden]")) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      const text = range.getBoundingClientRect()
      if (text.width < 1 || !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue
      for (let box: HTMLElement | null = el; box && box !== document.body; box = box.parentElement) {
        const style = getComputedStyle(box)
        if (style.overflowX === "visible") continue
        const frame = box.getBoundingClientRect()
        // Cuộn được, có dấu ba chấm, hoặc sr-only (1 px): chữ vẫn đọc được hoặc cố ý.
        if (/auto|scroll/.test(style.overflowX) || style.textOverflow === "ellipsis" || frame.width <= 2 || frame.height <= 2) break
        const out = Math.max(text.right - frame.right, frame.left - text.left)
        if (out > 2) cut.push(`"${node.data.trim().slice(0, 40)}" bị cắt ${Math.round(out)} px`)
        if (out > 2) break
      }
    }
    return { extra: document.documentElement.scrollWidth - document.documentElement.clientWidth, cut }
  })
}

for (const path of PAGES) {
  test(`không cuộn ngang, không cắt chữ: ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.setViewportSize({ width: WIDTHS[0], height: 900 })
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    await page.evaluate(() => document.fonts.ready)
    const errors: string[] = []
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      const { extra, cut } = await measure(page)
      if (extra > 0) errors.push(`${width} px: tràn ${extra} px`)
      errors.push(...cut.map((c) => `${width} px: ${c}`))
    }
    expect(errors).toEqual([])
  })
}
