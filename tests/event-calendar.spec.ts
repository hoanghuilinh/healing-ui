import { expect, test } from "@playwright/test"

// Event calendar: ô tháng theo Figma (183×157 ở 1280), chip, +N more, agenda, bố cục mobile.

test("event calendar: lưới tháng desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  const cal = page.locator('[data-slot="event-calendar"]').first()
  await expect(cal.getByRole("heading", { name: "October 2026" })).toBeVisible()
  await expect(cal.getByText("Week 41")).toBeVisible()

  const today = cal.locator('button[aria-current="date"]')
  await expect(today).toHaveText("8")
  const cell = cal.locator("td[data-today]")
  const box = await cell.boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(156)

  const chips = cell.locator('[data-slot="event-calendar-event"]')
  await expect(chips).toHaveCount(3)
  await expect(chips.first()).toHaveCSS("height", "24px")
  const usability = chips.filter({ hasText: "Usability tests" })
  await expect(usability).toHaveAttribute("aria-pressed", "true")

  await cell.getByText("+2 more").click()
  const pop = page.getByRole("dialog")
  await expect(pop.locator('[data-slot="event-calendar-event"]')).toHaveCount(5)
  await pop
    .getByRole("button", { name: "Yoga class 6:00 PM Thursday, October 8" })
    .click()
  await page.keyboard.press("Escape")

  await cal.getByRole("button", { name: "Next month" }).click()
  await expect(
    cal.getByRole("heading", { name: "November 2026" })
  ).toBeVisible()
  await cal.getByRole("button", { name: "Today" }).click()
  await expect(cal.getByRole("heading", { name: "October 2026" })).toBeVisible()
})

test("event calendar: agenda", async ({ page }) => {
  await page.goto("/docs/components/event-calendar")
  const cal = page.locator('[data-slot="event-calendar"]').nth(1)
  const today = cal.getByRole("region", { name: /^Today/ })
  await expect(
    today.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(5)
  await expect(cal.getByRole("region", { name: /^Tomorrow/ })).toBeVisible()
  await cal.getByRole("radio", { name: "Month" }).click()
  await expect(cal.locator("table")).toBeVisible()
})

test("event calendar: mobile chấm màu và danh sách ngày chọn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/docs/components/event-calendar")
  const cal = page.locator('[data-slot="event-calendar"]').first()
  await expect(
    cal.locator("td[data-today] [data-slot='event-calendar-event']").first()
  ).toBeHidden()
  await expect(cal.getByRole("heading", { level: 3 })).toContainText("Oct 8")
  await expect(
    cal.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(5)
  await cal.getByRole("button", { name: /^Friday, October 9\b/ }).click()
  await expect(
    cal.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(1)
  const box = await cal.boundingBox()
  expect(box!.width).toBeLessThanOrEqual(375)
})
