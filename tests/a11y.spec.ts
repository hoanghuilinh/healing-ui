import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      // /blocks gom mọi block (khoảng 320 khung xem iframe /view/<tên>): quét cả nội dung iframe mất hơn 4 phút. Nội dung mỗi khung
      // đã có test axe riêng ở trang /view/<tên> (PAGES), nên ở /blocks chỉ quét trang ngoài và chính thẻ iframe (tiêu đề khung).
      if (path === "/blocks") test.setTimeout(120_000)
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      // Base UI Field gắn aria-labelledby sau hydrate (docs/lessons.md): chờ trang tải xong mới quét, trang nặng mới không lỗi ngẫu nhiên.
      await page.waitForLoadState("networkidle")
      const builder = new AxeBuilder({ page }).withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ])
      if (path === "/blocks") builder.options({ iframes: false })
      const results = await builder.analyze()
      expect(results.violations).toEqual([])
    })
  }
}
