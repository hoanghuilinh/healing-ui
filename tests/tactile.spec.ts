import { expect, test } from "@playwright/test"

// Tactile (Figma Tactile button 18407:1298, Tactile icon button 18407:2069) là hierarchy="tactile" của Button, Icon button.
const section = (page: import("@playwright/test").Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

test("tactile: tone đổi data-tactile-tone, viên thuốc, bóng quầng sáng", async ({ page }) => {
  await page.goto("/docs/components/button")
  await page.waitForLoadState("networkidle")
  const buttons = section(page, "tactile").getByRole("button")
  const tones = await buttons.evaluateAll((els) => els.slice(0, 4).map((e) => e.getAttribute("data-tactile-tone")))
  expect(tones).toEqual(["brand", "gray", "green", "red"])

  const first = buttons.first()
  const style = await first.evaluate((e) => {
    const c = getComputedStyle(e)
    return { radius: parseFloat(c.borderRadius), height: e.getBoundingClientRect().height, bg: c.backgroundImage, shadow: c.boxShadow }
  })
  expect(style.radius).toBeGreaterThanOrEqual(style.height / 2)
  expect(style.bg).toContain("radial-gradient")
  expect(style.bg).toContain("linear-gradient")
  expect(style.shadow).toContain("inset")

  // Hover: đốm sáng to ra (ellipse 85% 50% → 119% 81%).
  await first.hover()
  await expect.poll(() => first.evaluate((e) => getComputedStyle(e).backgroundImage)).toContain("119% 81%")
})

test("tactile icon button: tròn, có tên đọc, tone", async ({ page }) => {
  await page.goto("/docs/components/icon-button")
  await page.waitForLoadState("networkidle")
  const buttons = section(page, "tactile").getByRole("button")
  await expect(buttons.first()).toHaveAccessibleName("Add (default)")
  await expect(buttons.nth(3)).toHaveAttribute("data-tactile-tone", "red")
  const box = await buttons.first().boundingBox()
  expect(Math.abs(box!.width - box!.height)).toBeLessThan(1)
})
