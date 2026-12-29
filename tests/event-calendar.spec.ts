import { expect, test } from "@playwright/test"

import { hydrated, ready } from "./hydrated"
import { settled } from "./settled"

// Event calendar: ô tháng theo Figma (183×157 ở 1280), chip, +N more, agenda, bố cục mobile.

test("event calendar: lưới tháng desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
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
  // Cả ngày (Ava's birthday) đứng đầu, không có giờ.
  await expect(chips.first()).toHaveText(/^Ava's birthday/)

  await cell
    .getByRole("button", { name: "+3 more events on Thursday, October 8" })
    .click()
  const pop = page.getByRole("dialog")
  await expect(pop.locator('[data-slot="event-calendar-event"]')).toHaveCount(6)
  await expect(
    pop.getByRole("button", { name: /^Usability tests/ })
  ).toHaveAttribute("aria-pressed", "true")
  await settled(pop)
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

test("event calendar: bấm ngày của tháng kế bên bằng phím thì sang tháng đó, focus vẫn ở ngày vừa bấm", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  const cal = page.locator('[data-slot="event-calendar"]').first()
  const outside = cal.locator("td[data-outside] > button")
  // Tuần chung của hai tháng: cuối lưới tháng này, đầu lưới tháng kia.
  for (const [day, month] of [
    [outside.last(), "November 2026"],
    [outside.first(), "October 2026"],
  ] as const) {
    const name = await day.getAttribute("aria-label")
    await day.focus()
    await page.keyboard.press("Enter")
    await expect(cal.getByRole("heading", { name: month })).toBeVisible()
    await expect(cal.locator("button:focus")).toHaveAccessibleName(name!)
    await expect(cal.locator("button:focus")).toHaveAttribute(
      "aria-pressed",
      "true"
    )
  }
})

test("event calendar: số tuần tính theo ngày đầu tuần của lịch", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  await hydrated(page)
  // 1/11/2026 là Chủ nhật: tuần từ thứ Hai thì còn ở tuần 44, tuần từ Chủ nhật thì mở đầu tuần 45.
  for (const [cal, week] of [
    [page.locator('[data-slot="event-calendar"]').first(), "Week 44"],
    [page.locator('section[aria-labelledby="week-start"]'), "Week 45"],
  ] as const) {
    await cal.getByRole("button", { name: "Next month" }).click()
    await expect(
      cal.getByRole("heading", { name: "November 2026" })
    ).toBeVisible()
    await expect(cal.getByText(week)).toBeVisible()
  }
})

test("event calendar: agenda", async ({ page }) => {
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  const cal = page.locator('[data-slot="event-calendar"]').nth(3)
  const today = cal.getByRole("region", { name: /^Today/ })
  await expect(
    today.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(6)
  await expect(cal.getByRole("region", { name: /^Tomorrow/ })).toBeVisible()
  await cal.getByRole("radio", { name: "Month" }).click()
  await expect(cal.locator("table")).toBeVisible()
})

test("event calendar: mobile chấm màu và danh sách ngày chọn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  const cal = page.locator('[data-slot="event-calendar"]').first()
  await expect(
    cal.locator("td[data-today] [data-slot='event-calendar-event']").first()
  ).toBeHidden()
  await expect(cal.getByRole("heading", { level: 3 })).toContainText("Oct 8")
  await expect(
    cal.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(6)
  await cal.getByRole("button", { name: /^Friday, October 9\b/ }).click()
  await expect(
    cal.locator('[data-slot="event-calendar-agenda-item"]')
  ).toHaveCount(1)
  const box = await cal.boundingBox()
  expect(box!.width).toBeLessThanOrEqual(375)
})

test("event calendar: mobile, khung thấp thì cả tháng cuộn, danh sách không đè lên lưới ngày", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  // Lịch tuần của docs đứng trong khung cao 912 px: đổi sang tháng thì lưới ngày và danh sách không vừa khung.
  const cal = page.locator('[data-slot="event-calendar"]').nth(1)
  await cal.getByRole("radio", { name: "Month" }).click()
  const last = cal.getByRole("table").getByRole("cell").last()
  const list = cal.getByRole("heading", { level: 3 })
  await expect(list).toBeVisible()
  const edge = await last.evaluate((el) => el.getBoundingClientRect().bottom)
  const top = await list.evaluate(
    (el) => el.parentElement!.getBoundingClientRect().top
  )
  expect(top).toBeGreaterThanOrEqual(edge - 1)
})

test("event calendar: week, lưới giờ theo Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  const cal = page.locator('[data-slot="event-calendar"]').nth(1)
  await expect(cal.getByText("Oct 5, 2026 – Oct 11, 2026")).toBeVisible()
  const grid = cal.locator('[data-slot="event-calendar-time-grid"]')
  // Deep work 9:00 tới 10:30: cao 90 phút × 96 / 60 trừ 2 × 6.
  const deep = grid.getByRole("button", { name: /^Deep work/ })
  await expect(deep).toHaveCSS("height", "132px")
  // All day ở hàng riêng, giờ cuộn mở ở 8 AM.
  await expect(
    grid.getByRole("button", { name: /^Ava's birthday/ })
  ).toBeVisible()
  const scroller = grid.getByRole("region", { name: "Time grid" })
  await expect
    .poll(() => scroller.evaluate((el) => el.scrollTop))
    .toBe(8 * 96 - 8)
  await expect(grid.locator('[data-slot="event-calendar-now"]')).toContainText(
    "2:20 PM"
  )
  await cal.getByRole("button", { name: "Next week" }).click()
  await expect(cal.getByText("Oct 12, 2026 – Oct 18, 2026")).toBeVisible()
})

test("event calendar: day, aside và mobile 3 ngày", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto("/docs/components/event-calendar")
  await ready(page)
  const day = page.locator('[data-slot="event-calendar"]').nth(2)
  await expect(
    day.getByRole("heading", { name: "October 8, 2026" })
  ).toBeVisible()
  const aside = day.getByRole("complementary", { name: "Details" })
  await expect(aside.getByText("Usability tests")).toBeVisible()
  // Bấm lại tới khi trang hydrate xong (HTML tĩnh có nút nhưng chưa có handler).
  await expect(async () => {
    await day.getByRole("button", { name: /^Lunch with Olivia/ }).click()
    await expect(aside.getByText("Corner bistro")).toBeVisible({
      timeout: 1000,
    })
  }).toPass()
  await day.getByRole("button", { name: "Next day" }).click()
  await expect(
    day.getByRole("heading", { name: "October 9, 2026" })
  ).toBeVisible()

  await page.setViewportSize({ width: 375, height: 900 })
  const week = page.locator('[data-slot="event-calendar"]').nth(1)
  await expect(week.getByText("Oct 8, 2026 – Oct 10, 2026")).toBeVisible()
  await expect(day.getByRole("complementary")).toHaveCount(0)
  await day.getByRole("button", { name: "Saturday, October 10" }).click()
  await expect(
    day.getByRole("heading", { name: "October 10, 2026" })
  ).toBeVisible()
})

test("event calendar: đặt trong cột hẹp trên màn rộng thì dùng bản gọn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 900 })
  await page.goto("/review/narrow-calendar")
  await ready(page)
  const column = (name: string) =>
    page.getByRole("region", { name, exact: true })

  // Tháng: ô có chấm màu, bấm ngày thì danh sách bên dưới đổi theo.
  const month = column("month")
  await expect(month.locator('[data-slot="event-calendar-event"]')).toHaveCount(
    4
  )
  for (const chip of await month
    .locator('[data-slot="event-calendar-event"]')
    .all())
    await expect(chip).toBeHidden()
  await month.getByRole("button", { name: /^Friday, October 9\b/ }).click()
  await expect(month.getByText("Release notes").last()).toBeVisible()

  // Tuần: ba ngày một lần, nút tới đi ba ngày.
  const week = column("week")
  await expect(week.getByText("Oct 8, 2026 – Oct 10, 2026")).toBeVisible()
  await week.getByRole("button", { name: "Next" }).click()
  await expect(week.getByText("Oct 11, 2026 – Oct 13, 2026")).toBeVisible()

  // Ngày: dải bảy ngày trên đầu.
  const day = column("day")
  await day.getByRole("button", { name: "Saturday, October 10" }).click()
  await expect(
    day.getByRole("heading", { name: "October 10, 2026" })
  ).toBeVisible()

  // Cùng màn đó, lịch rộng hết trang vẫn đủ bảy ngày.
  await expect(
    column("wide week").getByText("Oct 5, 2026 – Oct 11, 2026")
  ).toBeVisible()
})

test("event calendar: nhãn giờ tròn nhường chỗ cho giờ hiện tại", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 900 })
  await page.goto("/review/narrow-calendar")
  await ready(page)
  for (const name of ["week", "day", "wide week"]) {
    const grid = page
      .getByRole("region", { name, exact: true })
      .locator('[data-slot="event-calendar-time-grid"]')
    await expect(
      grid.locator('[data-slot="event-calendar-now"]').getByText("2:05 PM")
    ).toBeVisible()
    await expect(grid.getByText("2 PM", { exact: true })).toBeHidden()
    await expect(grid.getByText("3 PM", { exact: true })).toBeVisible()
  }
})
