import { expect, test } from "@playwright/test"

// Input OTP (docs/mapping/input-otp.md): cỡ ô theo Figma, gạch giữa hai nhóm, gõ tự sang ô kế, dán cả mã,
// Backspace lùi, tên nhóm và ô, lỗi.

const PAGE = "/docs/components/input-otp"

test("input otp: gõ, dán, xoá, tên", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const group = page.getByRole("group", { name: "Mã xác thực" })
  const slots = group.locator("[data-slot=input-otp-slot]")
  await expect(slots).toHaveCount(6)
  await expect(group.locator("[data-slot=input-otp-separator]")).toHaveText("-")
  await expect(slots.nth(1)).toHaveAttribute("aria-label", "Character 2 of 6")
  await expect(slots.first()).toHaveAttribute("autocomplete", "one-time-code")
  const box = (await slots.first().boundingBox())!
  expect(box.width).toBe(46)
  expect(box.height).toBe(46)

  await slots.first().click()
  await page.keyboard.type("12")
  await expect(slots.nth(0)).toHaveValue("1")
  await expect(slots.nth(1)).toHaveValue("2")
  await expect(slots.nth(2)).toBeFocused()
  await page.keyboard.press("Backspace")
  await page.keyboard.press("Backspace")
  await expect(slots.nth(1)).toHaveValue("")

  // Dán cả mã vào ô đầu: tự chia đều 6 ô.
  await slots.first().focus()
  await page.evaluate(() => {
    const el = document.activeElement as HTMLInputElement
    const data = new DataTransfer()
    data.setData("text/plain", "654321")
    // Gán thẳng: Firefox bỏ qua clipboardData đưa vào lúc tạo sự kiện.
    const paste = new ClipboardEvent("paste", { bubbles: true, cancelable: true })
    Object.defineProperty(paste, "clipboardData", { value: data })
    el.dispatchEvent(paste)
  })
  await expect(slots.nth(5)).toHaveValue("1")
  await expect(slots.nth(0)).toHaveValue("6")
})

test("input otp: cỡ, lỗi, khoá", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, px, gap] of [
    ["sm", 46, 8],
    ["md", 80, 12],
    ["lg", 96, 12],
  ] as const) {
    const slots = page.getByRole("group", { name: `Mã, cỡ ${size}` }).locator("[data-slot=input-otp-slot]")
    const a = (await slots.nth(0).boundingBox())!
    const b = (await slots.nth(1).boundingBox())!
    expect(a.width).toBe(px)
    expect(Math.round(b.x - (a.x + a.width))).toBe(gap)
  }
  const invalid = page.getByRole("group", { name: "Mã sai" }).locator("[data-slot=input-otp-slot]").first()
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
  await expect(page.getByRole("group", { name: "Đã khoá" }).locator("[data-slot=input-otp-slot]").first()).toBeDisabled()
})
