import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(results.violations).toEqual([])
    })
  }
}
