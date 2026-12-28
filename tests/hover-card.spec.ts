import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Hover card: focus bằng phím hiện thẻ, Esc đóng, khung rộng 320 bo 12; liên kết vẫn có href.
const PAGE = "/docs/components/hover-card"

test("hover-card: focus hiện thẻ, Esc đóng, khung 320", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const link = page.getByRole("link", { name: "@hoanglinh" })
  await expect(link).toHaveAttribute("href", "#profile")
  await link.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  const card = page.locator("[data-slot=hover-card-content]")
  await expect(card).toBeVisible()
  await expect(card).toContainText("Hoàng Linh")
  await expect.poll(async () => (await card.boundingBox())?.width).toBe(320)
  expect(await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("12px")
  await page.keyboard.press("Escape")
  await expect(card).toBeHidden()
})

test("hover-card: rê chuột mở sau khoảng chờ", async ({ page }) => {
  await page.clock.install()
  await page.goto(PAGE)
  await ready(page)
  // Đồng hồ của trang do bài này điều khiển: máy chậm hay đứng hình cũng không làm thẻ hiện sớm, hiện muộn.
  await page.clock.pauseAt(Date.now() + 60_000)
  await page.getByRole("link", { name: "@hoanglinh" }).hover()
  const card = page.locator("[data-slot=hover-card-content]")
  await page.clock.runFor(550)
  await expect(card).toHaveCount(0)
  await page.clock.runFor(100)
  await expect(card).toBeVisible()
})
