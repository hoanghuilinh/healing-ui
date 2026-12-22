import { expect, test } from "@playwright/test"

// Hành vi Field (không phụ thuộc điểm ảnh): nhãn, gợi ý, lỗi tự nối với ô; lỗi thay chỗ gợi ý;
// kiểm tra khi rời ô theo match; tone có icon; FieldSet có tên nhóm. Số đo: docs/mapping/field.md.

const sec = (id: string) => `section[aria-labelledby="${id}"]`

test.beforeEach(async ({ page }) => {
  await page.goto("/docs/components/field", { waitUntil: "networkidle" })
})

test("field: nhãn và gợi ý tự nối với ô", async ({ page }) => {
  const input = page.locator(`${sec("basic")} input`)
  await expect(input).toHaveAccessibleName("Email")
  await expect(input).toHaveAccessibleDescription("Dùng để đăng nhập và nhận hoá đơn.")
  await page.locator(`${sec("basic")} label`).click()
  await expect(input).toBeFocused()
})

test("field: invalid hiện lỗi, ẩn gợi ý, ô có aria-invalid", async ({ page }) => {
  const input = page.locator(`${sec("invalid")} input`)
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(page.locator(`${sec("invalid")} [data-slot=field-error]`)).toBeVisible()
  await expect(page.locator(`${sec("invalid")} [data-slot=field-description]`)).toBeHidden()
  await expect(input).toHaveAccessibleDescription("Email chưa đúng định dạng.")
  // Icon lỗi chỉ để nhìn.
  await expect(page.locator(`${sec("invalid")} [data-slot=field-error] > [aria-hidden=true]`)).toHaveCount(1)
})

test("field: kiểm tra khi rời ô hiện đúng lỗi theo match", async ({ page }) => {
  const input = page.locator(`${sec("validation")} input`)
  const error = page.locator(`${sec("validation")} [data-slot=field-error]`)
  await expect(error).toHaveCount(0)
  await input.fill("ab")
  await input.blur()
  await expect(error).toHaveText("Tên cần ít nhất 3 ký tự.")
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await input.fill("")
  await input.blur()
  await expect(error).toHaveText("Nhập tên hiển thị.")
  await input.fill("Olivia")
  await input.blur()
  await expect(error).toHaveCount(0)
})

test("field: tone warning, success luôn có icon; size sm chữ 12 px, md 14 px", async ({ page }) => {
  await expect(page.locator(`${sec("tone")} [data-slot=field-description] > [aria-hidden=true]`)).toHaveCount(2)
  const sizes = await page
    .locator(`${sec("size")} [data-slot=field-description]`)
    .evaluateAll((els) => els.map((e) => getComputedStyle(e).fontSize))
  expect(sizes).toEqual(["12px", "14px"])
})

test("field: FieldSet lấy FieldLegend làm tên nhóm; Field khoá thì ô khoá", async ({ page }) => {
  await expect(page.locator(`${sec("horizontal")} fieldset`)).toHaveAccessibleName("Thông báo")
  await expect(page.locator(`${sec("disabled")} input`)).toBeDisabled()
  await expect(page.locator(`${sec("disabled")} [data-slot=field]`)).toHaveAttribute("data-disabled", "")
})

test(".Hint text Stable: icon 16 (sm, md) và 20 (lg, xl) ở gợi ý và lỗi", async ({ page }) => {
  await page.goto("/review/hint-text")
  await page.waitForLoadState("networkidle")
  const w = await page.evaluate(() =>
    [...document.querySelectorAll("#default [data-slot=field-description] svg")].map((s) => s.getBoundingClientRect().width)
  )
  expect(w).toEqual([16, 16, 20, 20])
  const err = await page.evaluate(() =>
    [...document.querySelectorAll("#invalid [data-slot=field-error] svg")].map((s) => s.getBoundingClientRect().width)
  )
  expect(err).toEqual([16, 16, 20, 20])
})
