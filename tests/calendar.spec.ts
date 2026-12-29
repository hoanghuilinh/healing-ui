import { expect, test, type Page } from "@playwright/test"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Calendar: cỡ theo Figma (.Date picker calendar md 280 × 344, sm 224 × 288), phím theo APG, chọn một ngày, nhiều ngày, khoảng ngày.

/** Lịch trong một mục của trang docs. */
const calendar = (page: Page, section: string) =>
  page.locator(`section[aria-labelledby="${section}"] [data-slot=calendar]`)

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/calendar")
  await ready(page)
})

test("calendar: cỡ md, sm và hai tháng; một ô nhận Tab", async ({ page }) => {
  const size = async (section: string) => {
    const b = (await calendar(page, section).boundingBox())!
    return [Math.round(b.width), Math.round(b.height)]
  }
  expect(await size("single")).toEqual([280, 344])
  expect(await size("range")).toEqual([584, 344])
  expect(await size("small")).toEqual([224, 288])
  const cal = calendar(page, "single")
  await expect(cal.locator('button[data-day][tabindex="0"]')).toHaveCount(1)
  // Ngày đang chọn có tên đọc riêng: focus nằm trên nút, aria-selected nằm trên ô.
  await expect(
    cal.getByRole("button", {
      name: "Thursday, October 8, 2026, selected",
      exact: true,
    })
  ).toHaveAttribute("tabindex", "0")
  await expect(
    cal.getByRole("button", { name: "Friday, October 30, 2026", exact: true })
  ).toHaveAttribute("aria-current", "date")
})

test("calendar: khung hẹp thì ô ngày co lại mà vẫn tròn; hai tháng không đủ chỗ thì xếp dọc", async ({
  page,
}) => {
  const narrow = (section: string, width: number) =>
    calendar(page, section).evaluate((el, width) => {
      el.parentElement!.style.width = `${width}px`
    }, width)
  await narrow("single", 238)
  const single = calendar(page, "single")
  expect((await single.boundingBox())!.width).toBe(238)
  const days = await single
    .getByRole("button", { name: /October/ })
    .evaluateAll((all) =>
      all.map((day) => {
        const box = day.getBoundingClientRect()
        return Math.round(box.width) * 100 + Math.round(box.height)
      })
    )
  // Mỗi ô rộng một phần bảy khung.
  expect(days.length).toBe(31)
  expect(new Set(days)).toEqual(new Set([3434]))

  await narrow("range", 358)
  const months = calendar(page, "range").locator("[data-slot=calendar-month]")
  const [first, second] = await months.evaluateAll((all) =>
    all.map((month) => {
      const { x, top, bottom, width } = month.getBoundingClientRect()
      return { x, top, bottom, width }
    })
  )
  expect([first.width, second.width]).toEqual([280, 280])
  expect(second.x).toBe(first.x)
  expect(second.top).toBeGreaterThan(first.bottom)
})

test("calendar: mũi tên, PageDown, Shift+PageUp đổi ngày và tháng; Enter chọn", async ({
  page,
}) => {
  const cal = calendar(page, "single")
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
  const cal = calendar(page, "single")
  await cal.getByRole("combobox", { name: "Month: October" }).click()
  await clickItem(page.getByRole("option", { name: "March" }))
  await expect(cal.locator("[aria-live]").first()).toHaveText("March 2026")
  await cal.getByRole("button", { name: "Next month" }).click()
  await expect(cal.locator("[aria-live]").first()).toHaveText("April 2026")
  await cal.getByRole("combobox", { name: "Year: 2026" }).click()
  await clickItem(page.getByRole("option", { name: "2027" }))
  await expect(cal.locator("[aria-live]").first()).toHaveText("April 2027")
})

test("calendar: khoảng ngày nối dải, bấm lần hai trước ngày đầu thì đảo; ngày khoá không chọn được", async ({
  page,
}) => {
  const range = calendar(page, "range")
  await expect(range.locator("[data-range-middle]")).toHaveCount(5)
  await range
    .getByRole("button", { name: "Tuesday, November 10, 2026" })
    .click()
  await expect(range.locator("[data-selected]")).toHaveCount(1)
  await range.getByRole("button", { name: "Monday, November 2, 2026" }).click()
  await expect(page.getByText("Từ 2/11/2026 đến 10/11/2026")).toBeVisible()
  await expect(range.locator("[data-range-middle]")).toHaveCount(7)
  const small = calendar(page, "small")
  const sat = small.getByRole("button", { name: "Saturday, October 31, 2026" })
  await expect(sat).toHaveAttribute("aria-disabled", "true")
  await sat.click({ force: true })
  await expect(sat).not.toHaveAttribute("data-selected")
})

test("calendar: chấm sự kiện có tên đọc, header tĩnh không có nút tháng", async ({
  page,
}) => {
  await page.goto("/docs/components/calendar")
  const demo = calendar(page, "events")
  await expect(demo.locator('[data-slot="calendar-event-dot"]')).toHaveCount(3)
  await expect(
    demo.getByRole("button", { name: "Thursday, October 1, 2026, has events" })
  ).toBeVisible()
  await expect(demo.getByRole("button", { name: "Next month" })).toHaveCount(0)
  await expect(demo.getByRole("grid", { name: "October 2026" })).toBeVisible()
})

test("calendar multiple: bấm để chọn, bấm lại để bỏ, danh sách xếp theo ngày; đủ max thì khoá ngày khác", async ({
  page,
}) => {
  const root = page.locator("section[aria-labelledby=multiple]")
  const cal = calendar(page, "multiple")
  const day = (d: number) =>
    cal.getByRole("button", { name: new RegExp(`October ${d}, 2026`) })
  await expect(cal.getByRole("grid")).toHaveAttribute(
    "aria-multiselectable",
    "true"
  )
  await expect(cal.locator("[data-selected]")).toHaveCount(3)
  await expect(cal.locator('[aria-selected="true"]')).toHaveCount(3)

  await day(2).click()
  await expect(
    root.getByText("Đã chọn 4 trên 5 ngày: 2/10, 6/10, 8/10, 20/10")
  ).toBeVisible()
  await expect(day(2)).toHaveAccessibleName("Friday, October 2, 2026, selected")
  await expect(day(1)).not.toHaveAttribute("aria-disabled")

  await day(30).click()
  await expect(cal.locator("[data-selected]")).toHaveCount(5)
  await expect(day(1)).toHaveAttribute("aria-disabled", "true")
  await expect(day(30)).not.toHaveAttribute("aria-disabled")
  await day(1).click({ force: true })
  await expect(day(1)).not.toHaveAttribute("data-selected")

  // Bỏ một ngày thì chọn được ngày khác.
  await day(8).focus()
  await page.keyboard.press("Enter")
  await expect(
    root.getByText("Đã chọn 4 trên 5 ngày: 2/10, 6/10, 20/10, 30/10")
  ).toBeVisible()
  await expect(day(8)).toBeFocused()
  await day(1).click()
  await expect(day(1)).toHaveAttribute("data-selected", "true")
})

test("calendar: giờ trong giá trị không làm lệch khoảng; mọi ngày trong khoảng đọc là selected", async ({
  page,
}) => {
  await page.goto("/review/date-time")
  await ready(page)
  // Khoảng 3/10 15:00 đến 14/10 11:00.
  await page
    .getByRole("region", { name: "Date picker form" })
    .getByRole("button", { name: /^Oct 3, 2026/ })
    .click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await settled(dialog)
  await expect(dialog.locator("[data-selected]")).toHaveCount(2)
  await expect(dialog.locator("[data-range-middle]")).toHaveCount(10)
  await expect(dialog.getByRole("button", { name: /, selected$/ })).toHaveCount(
    12
  )
})

test("calendar: fromYear, toYear là giới hạn: tới hai đầu thì nút tháng khoá mà không mất focus, phím không đi quá", async ({
  page,
}) => {
  await page.goto("/review/date-time")
  await ready(page)
  // Năm 2026 đến 2027.
  await page
    .getByRole("region", { name: "Date picker form" })
    .getByRole("button", { name: "Oct 8, 2026", exact: true })
    .click()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  await settled(dialog)
  const title = dialog.locator("[aria-live]").first()
  await dialog.getByRole("combobox", { name: "Year: 2026" }).click()
  await expect(page.getByRole("option")).toHaveText(["2026", "2027"])
  await page.keyboard.press("Escape")
  await dialog.getByRole("combobox", { name: "Month: October" }).click()
  await clickItem(page.getByRole("option", { name: "February" }))
  const previous = dialog.getByRole("button", { name: "Previous month" })
  await expect(previous).toBeEnabled()
  await previous.focus()
  await page.keyboard.press("Enter")
  await expect(title).toHaveText("January 2026")
  await expect(previous).toBeDisabled()
  await expect(previous).toBeFocused()

  // Bước tiếp theo rơi ra ngoài khoảng năm thì đứng yên tại chỗ.
  const day = dialog.getByRole("button", { name: "Saturday, January 3, 2026" })
  await day.focus()
  for (const key of ["ArrowUp", "PageUp", "Shift+PageUp"]) {
    await page.keyboard.press(key)
    await expect(day).toBeFocused()
  }
  await page.keyboard.press("Shift+PageDown")
  await expect(title).toHaveText("January 2027")
  await dialog.getByRole("combobox", { name: "Month: January" }).click()
  await clickItem(page.getByRole("option", { name: "December" }))
  await expect(
    dialog.getByRole("button", { name: "Next month" })
  ).toBeDisabled()
})
