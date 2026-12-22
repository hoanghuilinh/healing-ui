import { expect, test } from "@playwright/test"

// Hành vi Time picker: tên ghép nhãn và giá trị, focus vào cột Giờ, ↑ ↓ đổi ngay, Tab sang cột, Enter đóng, Esc trả focus.
const PAGE = "/docs/components/time-picker"

test("time-picker: tên, mở menu, ↑ ↓ đổi giờ, Enter đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Giờ hẹn 09:30 AM" })
  await expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
  expect((await trigger.boundingBox())?.height).toBe(40)
  await trigger.click()
  const menu = page.getByRole("dialog", { name: "Choose time" })
  const hours = menu.getByRole("listbox", { name: "Hours" })
  await expect(hours).toBeFocused()
  await expect(hours.getByRole("option", { selected: true })).toHaveText("09")
  await page.keyboard.press("ArrowDown")
  await expect(hours.getByRole("option", { selected: true })).toHaveText("10")
  await expect(menu).toBeVisible()
  await page.keyboard.press("Tab")
  const minutes = menu.getByRole("listbox", { name: "Minutes" })
  await expect(minutes).toBeFocused()
  await page.keyboard.press("ArrowUp")
  await expect(minutes.getByRole("option", { selected: true })).toHaveText("25")
  await page.keyboard.press("Tab")
  const period = menu.getByRole("listbox", { name: "Period" })
  await page.keyboard.press("ArrowDown")
  await expect(period.getByRole("option", { selected: true })).toHaveText("PM")
  await page.keyboard.press("Enter")
  await expect(menu).toBeHidden()
  await expect(page.getByRole("button", { name: "Giờ hẹn 10:25 PM" })).toBeFocused()
  await expect(page.getByText("Đã chọn: 22:25")).toBeVisible()
})

test("time-picker: Esc trả focus, bấm ô chọn, báo lỗi trước 08:00", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: /^Giờ hẹn/ }).click()
  const menu = page.getByRole("dialog", { name: "Choose time" })
  await menu.getByRole("listbox", { name: "Hours" }).getByRole("option", { name: "07" }).click()
  await expect(page.getByText("Phòng khám mở cửa từ 08:00.")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  const trigger = page.getByRole("button", { name: "Giờ hẹn 07:30 AM" })
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-invalid", "true")
})

test("time-picker: 24h không có cột Period, bước 15", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: /^Giờ nhắc \(24h\)/ }).click()
  const menu = page.getByRole("dialog", { name: "Choose time" })
  await expect(menu.getByRole("listbox")).toHaveCount(2)
  await expect(menu.getByRole("listbox", { name: "Hours" }).getByRole("option")).toHaveCount(24)
  await expect(menu.getByRole("listbox", { name: "Minutes" }).getByRole("option")).toHaveCount(4)
  await expect(menu.getByRole("listbox", { name: "Hours" }).getByRole("option", { selected: true })).toHaveText("14")
})

test("time-picker: chỉ đọc không mở, cỡ 32 36 40", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: /^Chỉ đọc/ }).click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  for (const [size, h] of [["xs", 32], ["sm", 36], ["md", 40]] as const) {
    expect((await page.getByRole("button", { name: `Cỡ ${size} size ${size}` }).boundingBox())?.height).toBe(h)
  }
})

test("time-picker: icon đồng hồ 16 ở xs, sm và 20 ở md, bo 8 (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, w] of [["xs", "16px"], ["sm", "16px"], ["md", "20px"]] as const) {
    const t = page.getByRole("button", { name: `Cỡ ${size} size ${size}` })
    await expect(t.locator("[data-slot=time-picker-icon] svg")).toHaveCSS("width", w)
    await expect(t).toHaveCSS("border-top-left-radius", "8px")
  }
})
