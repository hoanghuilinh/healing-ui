import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi SkipLink: là phần tử đầu tiên khi Tab, ẩn tới khi focus, hiện góc trên trái, Enter chuyển focus vào main.
// Số đo: docs/mapping/skip-link.md.

test("skip-link: Tab đầu tiên hiện liên kết, Enter chuyển focus vào main", async ({ page }) => {
  await page.goto("/docs/components/link")
  await ready(page)
  const skip = page.locator("[data-slot=skip-link]").first()
  expect((await skip.boundingBox())?.width ?? 0).toBeLessThanOrEqual(1)
  await page.keyboard.press("Tab")
  await expect(skip).toBeFocused()
  const box = (await skip.boundingBox())!
  expect(Math.round(box.height)).toBe(38)
  expect(Math.round(box.x)).toBe(12)
  await page.keyboard.press("Enter")
  await expect(page.locator("main#main")).toBeFocused()
  await page.keyboard.press("Tab")
  const inMain = await page.evaluate(() => !!document.activeElement?.closest("main"))
  expect(inMain).toBe(true)
})
