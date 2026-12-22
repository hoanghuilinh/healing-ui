import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

// Hơn 1.000 test độc lập, mỗi trang hai mode sáng, tối: chạy song song (fullyParallel ở playwright.config.ts).
for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      // /blocks/<nhóm> gồm các khung xem (iframe /view/<tên>). Mỗi /view/<tên> đã có test axe riêng trong PAGES, nên ở đây
      // chỉ quét khung chính (thẻ iframe vẫn được kiểm tên).
      const blocks = path.startsWith("/blocks/")
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      // Base UI Field gắn aria-labelledby sau hydrate (docs/lessons.md): chờ trang tải xong mới quét, trang nặng mới không lỗi ngẫu nhiên.
      await page.waitForLoadState("networkidle")
      // options() ghi đè cả runOnly, nên phải gọi trước withTags (gọi sau thì axe chạy mọi luật, kể cả best-practice).
      const results = await new AxeBuilder({ page })
        .options(blocks ? { iframes: false } : {})
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(results.violations).toEqual([])
    })
  }
}
