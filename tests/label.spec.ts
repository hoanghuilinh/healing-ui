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

test("label: bấm nhãn thì Checkbox, Switch đứng cạnh đổi trạng thái và mang tên đó", async ({ page }) => {
  await page.goto("/docs/components/label")
  await page.waitForLoadState("networkidle")
  const option = page.locator('section[aria-labelledby="option"]')
  const checkbox = option.getByRole("checkbox", { name: "Remember me", exact: true })
  await option.getByText("Remember me", { exact: true }).click()
  await expect(checkbox).toBeChecked()
  const notify = option.getByRole("switch", { name: "Email notifications", exact: true })
  await option.getByText("Email notifications", { exact: true }).click()
  await expect(notify).toBeChecked()
  // Mục khoá: bấm nhãn không đổi gì.
  const sync = option.getByRole("checkbox", { name: /Sync contacts/ })
  await option.getByText("Sync contacts", { exact: true }).click({ force: true })
  await expect(sync).not.toBeChecked()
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
