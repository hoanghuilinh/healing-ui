import { expect, test } from "@playwright/test"

// Hành vi Label (không phụ thuộc điểm ảnh): dấu * ẩn với trình đọc màn hình, chữ phụ, màu khi
// control bị khoá, màu dấu * khi trường lỗi, cỡ chữ. Số đo: docs/mapping/label.md.

const color = (page: import("@playwright/test").Page, sel: string) =>
  page.locator(sel).first().evaluate((e) => getComputedStyle(e).color)

test("label: dấu * aria-hidden, tên trường không đọc dấu *", async ({ page }) => {
  await page.goto("/docs/components/label")
  await page.waitForLoadState("networkidle")
  const star = page.locator('section[aria-labelledby="required"] [data-slot="label-required"]')
  await expect(star).toHaveAttribute("aria-hidden", "true")
  await expect(star).toHaveText("*")
  await expect(page.locator("#req-email")).toHaveAccessibleName("Email")
  await expect(page.locator("#opt-company")).toHaveAccessibleName(/Company/)
})

test("label: cỡ sm, md, lg là chữ 14, 16, 18 px, đậm 500", async ({ page }) => {
  await page.goto("/docs/components/label")
  await page.waitForLoadState("networkidle")
  const got = await page
    .locator('section[aria-labelledby="size"] [data-slot="label"]')
    .evaluateAll((els) =>
      els.map((e) => [getComputedStyle(e).fontSize, getComputedStyle(e).fontWeight])
    )
  expect(got).toEqual([
    ["14px", "500"],
    ["16px", "500"],
    ["18px", "500"],
  ])
})

test("label: control khoá thì nhãn đổi màu text-disabled", async ({ page }) => {
  await page.goto("/docs/components/label")
  await page.waitForLoadState("networkidle")
  const on = await color(page, 'label[for="opt-remember"]')
  const off = await color(page, 'label[for="opt-disabled"]')
  expect(off).not.toBe(on)
  const disabled = await page.evaluate(() => {
    const p = document.createElement("p")
    p.className = "text-disabled"
    document.body.append(p)
    const c = getComputedStyle(p).color
    p.remove()
    return c
  })
  expect(off).toBe(disabled)
})

test("label: trong khung data-invalid dấu * đổi sang text-error-primary", async ({ page }) => {
  await page.goto("/docs/components/label")
  await page.waitForLoadState("networkidle")
  const invalid = await color(page, 'section[aria-labelledby="invalid"] [data-slot="label-required"]')
  const err = await color(page, 'section[aria-labelledby="invalid"] [data-slot="field-error"]')
  expect(invalid).toBe(err)
  // Ở theme sáng text-error-required và text-error-primary cùng giá trị nên kiểm thêm class.
  await expect(
    page.locator('section[aria-labelledby="invalid"] [data-slot="label-required"]')
  ).toHaveClass(/in-data-invalid:text-error-primary/)
})
