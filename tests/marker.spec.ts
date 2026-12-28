import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Marker: biến thể theo token (chữ sm text-tertiary, icon 16), separator có hai đường, status, link và nút.

test("marker: biến thể, vai trò, link và nút", async ({ page }) => {
  await page.goto("/docs/components/marker")
  await ready(page)
  const row = page.locator('[data-slot="marker"]', {
    hasText: "Explored 4 files",
  })
  await expect(row).toHaveCSS("font-size", "14px")
  await expect(row).toHaveAttribute("data-variant", "default")
  await expect(row.locator('[data-slot="marker-icon"]')).toHaveAttribute(
    "aria-hidden",
    "true"
  )
  await expect(row.locator('[data-slot="marker-icon"] svg')).toHaveCSS(
    "width",
    "16px"
  )

  const sep = page.locator('[data-slot="marker"][data-variant="separator"]')
  const lines = await sep.evaluate((el) => [
    getComputedStyle(el, "::before").height,
    getComputedStyle(el, "::after").height,
  ])
  expect(lines).toEqual(["1px", "1px"])

  await expect(
    page.getByRole("status").filter({ hasText: "Compacting conversation" })
  ).toBeVisible()
  await expect(
    page.getByRole("link", { name: "View the pull request" })
  ).toBeVisible()
  const btn = page.getByRole("button", { name: "Restore to this point" })
  await btn.focus()
  await expect(btn).toBeFocused()
})
