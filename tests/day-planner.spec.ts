import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Day planner: thẻ đặt theo giờ (64 mỗi giờ, cách đỉnh 4), giờ hiện tại, dải tuần đổi ngày, thẻ gần giờ không chồng.

test("day planner: thẻ theo giờ và giờ hiện tại", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto("/docs/components/day-planner")
  await ready(page)
  const planner = page.locator('[data-slot="day-planner"]').first()
  await expect(
    planner.getByRole("heading", { name: "October 2026" })
  ).toBeVisible()
  const list = planner.getByRole("list", {
    name: "Events on Thursday, October 8",
  })
  const cards = list.getByRole("listitem")
  await expect(cards).toHaveCount(4)
  // Product demo 1 PM: (13 - 9) × 64 + 4 = 260 như Figma.
  await expect(cards.nth(2)).toHaveCSS("top", "260px")
  await expect(cards.nth(3)).toHaveCSS("top", "484px")
  await expect(cards.nth(2)).toHaveCSS("border-radius", "12px")
  await expect(planner.getByText("Current time, 1 PM")).toBeAttached()
  await expect(
    cards.nth(2).getByRole("button", { name: "More options for Product demo" })
  ).toBeVisible()

  await expect(async () => {
    await planner.getByRole("button", { name: /Monday, October 5/ }).click()
    await expect(
      planner.getByRole("list", { name: "Events on Monday, October 5" })
    ).toBeVisible({ timeout: 1000 })
  }).toPass()
})

test("day planner: thẻ gần giờ tự đẩy xuống", async ({ page }) => {
  await page.goto("/docs/components/day-planner")
  const planner = page.locator('[data-slot="day-planner"]').nth(1)
  const cards = planner.getByRole("listitem")
  await expect(cards).toHaveCount(2)
  await expect
    .poll(async () => {
      const a = await cards.nth(0).boundingBox()
      const b = await cards.nth(1).boundingBox()
      return Math.round(b!.y - (a!.y + a!.height))
    })
    .toBe(8)
})
