import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      // /blocks gom mọi block thành khung xem (iframe /view/<tên>). Mỗi /view/<tên> đã có test axe riêng trong PAGES, nên ở
      // /blocks chỉ quét khung chính (thẻ iframe vẫn được kiểm tên): quét cả khung con mất hơn 4 phút khi có trên 200 block.
      const blocks = path === "/blocks"
      if (blocks) test.setTimeout(240_000)
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      // Base UI Field gắn aria-labelledby sau hydrate (docs/lessons.md): chờ trang tải xong mới quét, trang nặng mới không lỗi ngẫu nhiên.
      await page.waitForLoadState("networkidle")
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .options(blocks ? { iframes: false } : {})
        .analyze()
      expect(results.violations).toEqual([])
    })
  }
}
