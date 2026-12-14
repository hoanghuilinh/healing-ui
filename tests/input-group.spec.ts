import { expect, test, type Page } from "@playwright/test"

// Hành vi Input group (docs/mapping/input-group.md mục 10 đến 16): chiều cao 4 size, viền focus 2px trên khung,
// lỗi đổi viền và hiện icon, nút mắt aria-pressed, nút xoá chỉ hiện khi có chữ, bấm addon focus ô.

const PAGE = "/docs/components/input-group"
const group = (page: Page, id: string) => page.locator(`[data-slot=input-group]:has(#${id})`)
const afterShadow = (page: Page, id: string) =>
  group(page, id).evaluate((e) => getComputedStyle(e, "::after").boxShadow)
const cssColor = (page: Page, v: string) =>
  page.evaluate((x) => {
    const p = document.createElement("p")
    p.style.color = `var(${x})`
    document.body.append(p)
    const c = getComputedStyle(p).color
    p.remove()
    return c
  }, v)

test("input-group: size xs, sm, md, lg cao 32, 36, 40, 44 như Input", async ({ page }) => {
  await page.goto(PAGE)
  const h = await page
    .locator('section[aria-labelledby="size"] [data-slot="input-group"]')
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
  expect(h).toEqual([32, 36, 40, 44])
})

test("input-group: focus ô thì khung viền 2px border-brand, nút trong ô không làm khung focus", async ({ page }) => {
  await page.goto(PAGE)
  const brand = await cssColor(page, "--color-border-brand")
  await page.locator("#st-empty").click()
  await expect.poll(() => afterShadow(page, "st-empty")).toContain(`${brand} 0px 0px 0px 2px inset`)
  await page.getByRole("button", { name: "Sao chép link" }).focus()
  await expect.poll(() => afterShadow(page, "bt-link")).not.toContain("2px inset")
})

test("input-group: Field lỗi thì viền border-error, icon lỗi hiện; ô thường không có icon", async ({ page }) => {
  await page.goto(PAGE)
  const err = await cssColor(page, "--color-border-error")
  expect(await afterShadow(page, "st-invalid")).toContain(`${err} 0px 0px 0px 1px inset`)
  await expect(group(page, "st-invalid").locator("[data-slot=input-group-error-icon]")).toBeVisible()
  await expect(group(page, "st-empty").locator("[data-slot=input-group-error-icon]")).toBeHidden()
  await expect(page.locator("#st-invalid")).toHaveAccessibleName("Lỗi")
  await expect(page.locator("#st-invalid")).toHaveAccessibleDescription("Email chưa đúng định dạng.")
})

test("input-group: disabled ở nhóm khoá ô, aria-disabled, mờ 50%; chỉ đọc nền bg-secondary", async ({ page }) => {
  await page.goto(PAGE)
  expect(await group(page, "st-disabled").evaluate((e) => getComputedStyle(e).opacity)).toBe("0.5")
  await expect(group(page, "st-disabled")).toHaveAttribute("aria-disabled", "true")
  await expect(page.locator("#st-disabled")).toBeDisabled()
  const secondary = await page.evaluate(() => {
    const p = document.createElement("p")
    p.className = "bg-secondary"
    document.body.append(p)
    const v = getComputedStyle(p).backgroundColor
    p.remove()
    return v
  })
  expect(await group(page, "st-readonly").evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(secondary)
})

test("input-group: nút mắt aria-pressed, đổi type, giữ tên", async ({ page }) => {
  await page.goto(PAGE)
  const eye = page.getByRole("button", { name: "Hiện mật khẩu" })
  await expect(eye).toHaveAttribute("aria-pressed", "false")
  await expect(page.locator("#pw-demo")).toHaveAttribute("type", "password")
  await eye.click()
  await expect(eye).toHaveAttribute("aria-pressed", "true")
  await expect(page.locator("#pw-demo")).toHaveAttribute("type", "text")
})

test("input-group: nút xoá chỉ hiện khi có chữ, xoá xong focus về ô", async ({ page }) => {
  await page.goto(PAGE)
  const clear = page.getByRole("button", { name: "Xoá" })
  await expect(clear).toHaveCount(0)
  await page.locator("#search-demo").fill("badge")
  await clear.click()
  await expect(page.locator("#search-demo")).toHaveValue("")
  await expect(page.locator("#search-demo")).toBeFocused()
  await expect(clear).toHaveCount(0)
})

test("input-group: bấm vào addon thì focus ô", async ({ page }) => {
  await page.goto(PAGE)
  await group(page, "tx-url").locator("[data-slot=input-group-addon]").click()
  await expect(page.locator("#tx-url")).toBeFocused()
})

test("input-group: nút segment cao bằng khung, nút inline nhỏ hơn một bậc", async ({ page }) => {
  await page.goto(PAGE)
  const seg = await group(page, "bt-invite").locator("[data-slot=button]").evaluate((e) => e.getBoundingClientRect().height)
  expect(seg).toBe(40)
  const inline = await page.getByRole("button", { name: "Sao chép link" }).evaluate((e) => e.getBoundingClientRect().height)
  expect(inline).toBe(32)
})
