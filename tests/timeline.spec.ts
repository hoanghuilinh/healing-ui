import { expect, test } from "@playwright/test"

// Timeline: ol, li, aria-current, mốc cuối không có đường nối, cỡ điểm đánh dấu, cột giờ.
const PAGE = "/docs/components/timeline"

test("timeline: cấu trúc và trạng thái", async ({ page }) => {
  await page.goto(PAGE)
  const list = page.locator("ol[data-slot=timeline]").first()
  await expect(list.locator("> li")).toHaveCount(4)
  await expect(list.locator("> li[aria-current=step]")).toContainText("Đang giao")
  await expect(list.locator("> li").first()).toContainText("(Đã xong)")
  await expect(list.locator("> li").first().locator("time")).toHaveAttribute("datetime", "2026-12-17T09:12")
  // Mốc cuối ẩn đường nối, mốc khác có.
  await expect(list.locator("> li").last().locator("[data-slot=timeline-connector]")).toBeHidden()
  await expect(list.locator("> li").first().locator("[data-slot=timeline-connector]")).toBeVisible()
  expect((await list.locator("[data-slot=timeline-marker]").first().boundingBox())?.width).toBe(24)
  const md = page.locator("ol[data-slot=timeline]").nth(1)
  expect((await md.locator("[data-slot=timeline-marker]").first().boundingBox())?.width).toBe(32)
})

test("timeline: ngang, mốc rộng 220", async ({ page }) => {
  await page.goto(PAGE)
  const h = page.locator("ol[data-orientation=horizontal]")
  expect((await h.locator("> li").first().boundingBox())?.width).toBe(220)
})
