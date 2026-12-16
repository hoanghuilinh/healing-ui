import { expect, test } from "@playwright/test"

// Hành vi Select: tên từ FieldLabel, mở bằng phím, chọn bằng Enter, Esc trả focus, menu dưới ô cách 4 rộng bằng ô,
// cỡ ô 32 đến 44, lỗi theo Field, chỉ đọc không đổi được. Số đo: docs/mapping/select.md.
const PAGE = "/docs/components/select"

test("select: tên từ FieldLabel, mở bằng mũi tên, Enter chọn, focus về ô", async ({ page }) => {
  await page.goto(PAGE)
  const cb = page.getByRole("combobox", { name: "Trái cây" })
  await expect(cb).toHaveAccessibleDescription(/Chọn một giá trị/)
  await cb.focus()
  await page.keyboard.press("ArrowDown")
  const lb = page.getByRole("listbox")
  await expect(lb).toBeVisible()
  await expect(cb).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(lb).toBeHidden()
  await expect(cb).toHaveText("Chuối")
  await expect(cb).toBeFocused()
})

test("select: menu dưới ô cách 4, rộng bằng ô; dòng đã chọn aria-selected; Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  const cb = page.getByRole("combobox", { name: "size md" })
  await cb.click()
  const popup = page.locator("[data-slot=select-content]")
  await expect(popup).toBeVisible()
  // Đo bằng offset (không tính scale của hiệu ứng mở).
  const gap = await popup.evaluate((el) => {
    const trig = document.querySelector('[aria-expanded="true"][data-slot=select-trigger]') as HTMLElement
    const pos = el.parentElement as HTMLElement
    return [pos.getBoundingClientRect().top - trig.getBoundingClientRect().bottom, (el as HTMLElement).offsetWidth, trig.offsetWidth]
  })
  expect(Math.round(gap[0])).toBe(4)
  expect(gap[1]).toBe(gap[2])
  await expect(page.getByRole("option", { name: "Xoài" })).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Escape")
  await expect(popup).toBeHidden()
  await expect(cb).toBeFocused()
})

test("select: 4 cỡ cao 32, 36, 40, 44", async ({ page }) => {
  await page.goto(PAGE)
  for (const [size, h] of [["xs", 32], ["sm", 36], ["md", 40], ["lg", 44]] as const) {
    const cb = page.getByRole("combobox", { name: `size ${size}` })
    expect(await cb.evaluate((el) => (el as HTMLElement).offsetHeight)).toBe(h)
  }
})

test("select: Field lỗi thì aria-invalid và hiện icon; chỉ đọc mở xem được, không đổi được", async ({ page }) => {
  await page.goto(PAGE)
  const invalid = page.getByRole("combobox", { name: "Lỗi" })
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
  await expect(invalid.locator("[data-slot=select-error-icon]")).toBeVisible()
  const ro = page.getByRole("combobox", { name: "Chỉ đọc" })
  await ro.click()
  await page.getByRole("option", { name: "Chuối" }).click()
  await expect(ro).toHaveText("Táo")
})
