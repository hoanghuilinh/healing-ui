import { expect, test } from "@playwright/test"

// Date picker: cỡ lịch nổi theo Figma (.Date picker menu single-date 328 × 504, dual-dates 808 × 452),
// chọn là nháp (Apply mới đổi, Cancel giữ nguyên), ô gõ ngày, preset.

const URL = "/docs/components/date-picker"

test("date picker: cỡ lịch nổi như Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  await page.goto(URL)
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
  await page.goto(URL)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').first()
  const dialog = page.getByRole("dialog", { name: "Choose date" })

  await trigger.click()
  await dialog
    .getByRole("button", { name: "Thursday, October 15, 2026" })
    .click()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expect(trigger).toHaveText("Select date")

  await trigger.click()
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
  await page.goto(URL)
  const trigger = page.locator('[data-slot="date-picker-trigger"]').nth(1)
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await trigger.click()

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
  const end = dialog.getByRole("textbox", { name: "End date" })
  await end.fill("11/02/2026")
  await end.press("Enter")
  await expect(
    dialog.getByRole("button", { name: "Last week" })
  ).toHaveAttribute("aria-pressed", "false")
  await dialog.getByRole("button", { name: "Apply" }).click()
  await expect(trigger).toHaveText("Oct 19, 2026 – Nov 2, 2026")
})

test("date picker: mobile một tháng, không có preset", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto(URL)
  await page.locator('[data-slot="date-picker-trigger"]').nth(1).click()
  const dialog = page.getByRole("dialog", { name: "Choose dates" })
  await expect(dialog.getByRole("grid")).toHaveCount(1)
  await expect(dialog.getByRole("button", { name: "Last week" })).toHaveCount(0)
  await expect(dialog).toHaveCSS("width", "328px")
})
