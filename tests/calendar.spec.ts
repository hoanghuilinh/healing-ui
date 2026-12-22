import { expect, test } from "@playwright/test"

// Calendar: cỡ theo Figma (.Date picker calendar md 280 × 344, sm 224 × 288), phím theo APG, chọn ngày, khoảng ngày.
test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/calendar")
})

test("calendar: cỡ md, sm và hai tháng; một ô nhận Tab", async ({ page }) => {
  const cals = page.locator("[data-slot=calendar]")
  const size = async (i: number) => {
    const b = (await cals.nth(i).boundingBox())!
    return [Math.round(b.width), Math.round(b.height)]
  }
  expect(await size(0)).toEqual([280, 344])
  expect(await size(1)).toEqual([584, 344])
  expect(await size(2)).toEqual([224, 288])
  await expect(
    cals.first().locator('button[data-day][tabindex="0"]')
  ).toHaveCount(1)
  await expect(
    cals.first().getByRole("button", { name: "Thursday, October 8, 2026" })
  ).toHaveAttribute("tabindex", "0")
  await expect(
    cals.first().getByRole("button", { name: "Friday, October 30, 2026" })
  ).toHaveAttribute("aria-current", "date")
})

test("calendar: mũi tên, PageDown, Shift+PageUp đổi ngày và tháng; Enter chọn", async ({
  page,
}) => {
  const cal = page.locator("[data-slot=calendar]").first()
  await cal.getByRole("button", { name: "Thursday, October 8, 2026" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(
    cal.getByRole("button", { name: "Friday, October 9, 2026" })
  ).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("End")
  await expect(
    cal.getByRole("button", { name: "Sunday, October 18, 2026" })
  ).toBeFocused()
  await page.keyboard.press("PageDown")
  await expect(
    cal.getByRole("button", { name: "Wednesday, November 18, 2026" })
  ).toBeFocused()
  await expect(cal.locator("[aria-live]").first()).toHaveText("November 2026")
  await page.keyboard.press("Shift+PageUp")
  await expect(
    cal.getByRole("button", { name: "Tuesday, November 18, 2025" })
  ).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByText("Đã chọn: 18/11/2025")).toBeVisible()
  await expect(
    cal.getByRole("button", { name: "Tuesday, November 18, 2025" })
  ).toHaveAttribute("data-selected", "true")
})

test("calendar: ô chọn tháng, năm; nút tháng trước, tháng sau", async ({
  page,
}) => {
  const cal = page.locator("[data-slot=calendar]").first()
  await cal.getByRole("combobox", { name: "Month: October" }).click()
  await page.getByRole("option", { name: "March" }).click()
  await expect(cal.locator("[aria-live]").first()).toHaveText("March 2026")
  await cal.getByRole("button", { name: "Next month" }).click()
  await expect(cal.locator("[aria-live]").first()).toHaveText("April 2026")
  await cal.getByRole("combobox", { name: "Year: 2026" }).click()
  await page.getByRole("option", { name: "2027" }).click()
  await expect(cal.locator("[aria-live]").first()).toHaveText("April 2027")
})

test("calendar: khoảng ngày nối dải, bấm lần hai trước ngày đầu thì đảo; ngày khoá không chọn được", async ({
  page,
}) => {
  const range = page.locator("[data-slot=calendar]").nth(1)
  await expect(range.locator("[data-range-middle]")).toHaveCount(5)
  await range
    .getByRole("button", { name: "Tuesday, November 10, 2026" })
    .click()
  await expect(range.locator("[data-selected]")).toHaveCount(1)
  await range.getByRole("button", { name: "Monday, November 2, 2026" }).click()
  await expect(page.getByText("Từ 2/11/2026 đến 10/11/2026")).toBeVisible()
  await expect(range.locator("[data-range-middle]")).toHaveCount(7)
  const small = page.locator("[data-slot=calendar]").nth(2)
  const sat = small.getByRole("button", { name: "Saturday, October 31, 2026" })
  await expect(sat).toHaveAttribute("aria-disabled", "true")
  await sat.click({ force: true })
  await expect(sat).not.toHaveAttribute("data-selected")
})

test("calendar: chấm sự kiện có tên đọc, header tĩnh không có nút tháng", async ({
  page,
}) => {
  await page.goto("/docs/components/calendar")
  const demo = page.locator('[data-slot="calendar"]').last()
  await expect(demo.locator('[data-slot="calendar-event-dot"]')).toHaveCount(3)
  await expect(
    demo.getByRole("button", { name: "Thursday, October 1, 2026, has events" })
  ).toBeVisible()
  await expect(demo.getByRole("button", { name: "Next month" })).toHaveCount(0)
  await expect(demo.getByRole("grid", { name: "October 2026" })).toBeVisible()
})
