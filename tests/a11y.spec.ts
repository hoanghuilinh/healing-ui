import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { PAGES, THEMES } from "./pages"

for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      // /blocks nhúng mọi block bằng iframe, axe quét cả iframe: thời gian tăng theo số block (40 block khoảng 35 giây trên CI).
      // Vẫn quét đủ, chỉ nới thời gian chờ: 30 giây cộng 2 giây mỗi block.
      if (path === "/blocks") test.setTimeout(30_000 + BLOCK_VIEW_PAGES.length * 2_000)
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      // Base UI Field gắn aria-labelledby sau hydrate (docs/lessons.md): chờ trang tải xong mới quét, trang nặng mới không lỗi ngẫu nhiên.
      await page.waitForLoadState("networkidle")
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(results.violations).toEqual([])
    })
  }
}
