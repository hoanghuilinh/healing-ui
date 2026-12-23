import { expect, test, type Page } from "@playwright/test"
import { settled } from "./settled"

// Date picker: cỡ lịch nổi theo Figma (.Date picker menu single-date 328 × 504, dual-dates 808 × 452),
// chọn là nháp (Apply mới đổi, Cancel giữ nguyên), ô gõ ngày, preset.

const URL = "/docs/components/date-picker"

/** Mở trang, chờ React gắn xong sự kiện rồi mới bấm. */
async function openPage(page: Page) {
  await page.goto(URL)
  await page.waitForLoadState("networkidle")
}

test("date picker: cỡ lịch nổi như Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const triggers = page.locator('[data-slot="date-picker-trigger"]')
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(triggers.first()).toHaveText("Select date")
  await expect(triggers.first()).toHaveCSS("height", "32px")

  await triggers.first().click()
  await expect(content).toBeVisible()
  await expect(content).toHaveCSS("width", "328px")
  await expect(content).toHaveCSS("height", "504px")
  await page.keyboard.press("Escape")
  await expect(content).toBeHidden()
  await expect(triggers.first()).toBeFocused()

  await expect(triggers.nth(1)).toHaveText("Oct 8, 2026 – Oct 14, 2026")
  await triggers.nth(1).click()
  await expect(content).toHaveCSS("width", "808px")
  await expect(content).toHaveCSS("height", "452px")
})

test("date picker: chọn là nháp, Apply đổi, Cancel giữ", async ({ page }) => {
  await openPage(page)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').first()
  const dialog = page.getByRole("dialog", { name: "Choose date" })

  await trigger.click()
  await settled(dialog)
  await dialog
    .getByRole("button", { name: "Thursday, October 15, 2026" })
    .click()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expect(trigger).toHaveText("Select date")

  await trigger.click()
  await settled(dialog)
  await dialog
    .getByRole("button", { name: "Thursday, October 15, 2026" })
    .click()
  await expect(dialog.getByRole("textbox", { name: "Date" })).toHaveValue(
    "10/15/2026"
  )
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 15, 2026")
  await expect(page.getByText("Đã chọn: 15/10/2026")).toBeVisible()

  // Gõ ngày: lịch nhảy tới tháng đó; gõ sai thì aria-invalid.
  await trigger.click()
  await settled(dialog)
  const input = dialog.getByRole("textbox", { name: "Date" })
  await input.fill("13/40/2026")
  await input.press("Enter")
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await input.fill("02/03/2027")
  await input.press("Enter")
  await expect(
    dialog.getByRole("button", { name: "Wednesday, February 3, 2027" })
  ).toHaveAttribute("data-selected", "true")
  await dialog.getByRole("button", { name: "Today" }).click()
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 30, 2026")
})

test("date picker: khoảng ngày, preset, ô từ đến", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').nth(1)
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await trigger.click()
  await settled(dialog)

  const lastWeek = dialog.getByRole("button", { name: "Last week" })
  await lastWeek.click()
  await expect(lastWeek).toHaveAttribute("aria-pressed", "true")
  await expect(dialog.getByRole("textbox", { name: "Start date" })).toHaveValue(
    "10/19/2026"
  )
  await expect(dialog.getByRole("textbox", { name: "End date" })).toHaveValue(
    "10/25/2026"
  )
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 19, 2026 – Oct 25, 2026")

  await trigger.click()
  await settled(dialog)
  const end = dialog.getByRole("textbox", { name: "End date" })
  await end.fill("11/02/2026")
  await end.press("Enter")
  await expect(
    dialog.getByRole("button", { name: "Last week" })
  ).toHaveAttribute("aria-pressed", "false")
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 19, 2026 – Nov 2, 2026")
})

test("date picker: showPresetName, nút mở hiện tên khoảng; chọn ngày lẻ thì hiện hai ngày", async ({
  page,
}) => {
  await openPage(page)
  const root = page.locator("section[aria-labelledby=presets]")
  const trigger = root.locator("[data-slot=date-picker-trigger]")
  await expect(trigger).toHaveText("Last 30 days")
  await trigger.click()
  const panel = page.getByRole("dialog", { name: "Choose dates" })
  await settled(panel)
  await panel.getByRole("button", { name: "Last 7 days" }).click()
  await expect(trigger).toHaveText("Last 30 days")
  await panel.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Last 7 days")
  await trigger.click()
  await settled(panel)
  await panel.getByRole("textbox", { name: "Start date" }).fill("10/20/2026")
  await page.keyboard.press("Tab")
  await panel.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 20, 2026 – Oct 30, 2026")
})

test("date picker: mobile một tháng, preset là Select", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await openPage(page)
  await page.locator('[data-slot="date-picker-trigger"]').nth(1).click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await expect(dialog.getByRole("grid")).toHaveCount(1)
  await expect(dialog.getByRole("button", { name: "Last week" })).toHaveCount(0)
  await expect(dialog).toHaveCSS("width", "328px")
  await settled(dialog)
  const preset = dialog.getByRole("combobox", { name: "Date ranges" })
  await preset.click()
  await page.getByRole("option", { name: "Last week" }).click()
  await expect(preset).toHaveText("Last week")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("textbox", { name: "Start date" })).toHaveValue(
    "10/19/2026"
  )
  await expect(dialog.getByRole("textbox", { name: "End date" })).toHaveValue(
    "10/25/2026"
  )
})

test("date picker: tablet range một tháng (808 tràn ở 768)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 900 })
  await openPage(page)
  await page.locator('[data-slot="date-picker-trigger"]').nth(1).click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await expect(dialog.getByRole("grid")).toHaveCount(1)
  await expect(dialog).toHaveCSS("width", "328px")
})

test("date picker modal: hộp thoại giữa màn hình, cỡ như menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  await page.getByRole("button", { name: "Modal: one date" }).click()
  const dialog = page.getByRole("dialog", { name: "Choose date" })
  await expect(dialog).toHaveCSS("width", "328px")
  await expect(dialog).toHaveCSS("height", "504px")
  const box = await dialog.boundingBox()
  expect(Math.round(box!.x + box!.width / 2)).toBe(640)
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()

  const trigger = page.getByRole("button", { name: "Modal: date range" })
  await trigger.click()
  const range = page.getByRole("dialog", { name: "Choose dates" })
  await expect(range).toHaveCSS("width", "808px")
  await expect(range).toHaveCSS("height", "452px")
  await settled(range)
  await range.getByRole("button", { name: "This week" }).click()
  await range.getByRole("button", { name: "Apply" }).click()
  await expect(
    page.locator('[data-slot="date-picker-trigger"]', {
      hasText: "Oct 26, 2026 – Nov 1, 2026",
    })
  ).toBeVisible()
})

test("date picker sheet: Bottom sheet, chân tóm tắt khoảng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await openPage(page)
  await page.getByRole("button", { name: "Sheet: date range" }).click()
  const sheet = page.getByRole("dialog", { name: "Select dates" })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByText("No dates selected")).toBeVisible()
  await settled(sheet)
  await sheet.getByRole("button", { name: "Thursday, October 8, 2026" }).click()
  await sheet
    .getByRole("button", { name: "Wednesday, October 14, 2026" })
    .click()
  await expect(sheet.getByText("Oct 8 – Oct 14, 7 days")).toBeVisible()
  await sheet.getByRole("button", { name: "Apply" }).click()
  await expect(sheet).toBeHidden()
  await expect(
    page.locator('[data-slot="date-picker-trigger"]', {
      hasText: "Oct 8, 2026 – Oct 14, 2026",
    })
  ).toHaveCount(2)
})

test("date picker times: cột giờ, đủ ngày và giờ mới Apply được", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await openPage(page)
  const trigger = page
    .locator('[data-slot="date-picker-trigger"]')
    .filter({ hasText: /10:30/ })
  await trigger.click()
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(content).toHaveCSS("width", "528px")
  await expect(content).toHaveCSS("height", "452px")
  await settled(content)
  const slots = content.getByRole("radiogroup", { name: "Available times" })
  await expect(slots.getByRole("radio")).toHaveCount(9)
  await expect(slots.getByRole("radio", { name: "10:30 AM" })).toBeChecked()

  // Thứ bảy chỉ có 3 giờ, vẫn còn 10:30 nên giữ giờ.
  await content.getByRole("button", { name: /October 10, 2026/ }).click()
  await expect(slots.getByRole("radio")).toHaveCount(3)
  await expect(slots.getByRole("radio", { name: "10:30 AM" })).toBeChecked()

  // 13:00 có ở thứ hai, không có ở chủ nhật: đổi sang chủ nhật thì bỏ giờ, Apply khoá.
  await content.getByRole("button", { name: /October 12, 2026/ }).click()
  await slots.getByRole("radio", { name: "1:00 PM" }).click()
  await content.getByRole("button", { name: /October 11, 2026/ }).click()
  const apply = content.getByRole("button", { name: "Apply" })
  await expect(apply).toBeDisabled()
  await slots.getByRole("radio", { name: "9:00 AM" }).click()
  await apply.click()
  await expect(
    page.getByRole("button", { name: "Oct 11, 2026 9:00 AM" })
  ).toBeVisible()
})

test("date picker times: mobile, giờ là Select", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await openPage(page)
  await page
    .locator('[data-slot="date-picker-trigger"]')
    .filter({ hasText: /10:30/ })
    .click()
  const content = page.locator('[data-slot="date-picker-content"]')
  await expect(content).toHaveCSS("width", "328px")
  await expect(content.getByRole("radiogroup")).toHaveCount(0)
  await settled(content)
  await content.getByRole("combobox", { name: "Time" }).click()
  await page.getByRole("option", { name: "12:00 PM" }).click()
  await content.getByRole("button", { name: "Apply" }).click()
  await expect(
    page.getByRole("button", { name: "Oct 8, 2026 12:00 PM" })
  ).toBeVisible()
})
