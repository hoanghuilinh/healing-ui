import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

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
  await ready(page)
  const h = await page
    .locator('section[aria-labelledby="size"] [data-slot="input-group"]')
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
  expect(h).toEqual([32, 36, 40, 44])
})

test("input-group: focus ô thì khung viền 2px border-brand, nút trong ô không làm khung focus", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const brand = await cssColor(page, "--color-border-brand")
  await page.locator("#st-empty").click()
  await expect.poll(() => afterShadow(page, "st-empty")).toContain(`${brand} 0px 0px 0px 2px inset`)
  await page.getByRole("button", { name: "Sao chép link" }).focus()
  await expect.poll(() => afterShadow(page, "bt-link")).not.toContain("2px inset")
})

test("input-group: Field lỗi thì viền border-error, icon lỗi hiện; ô thường không có icon", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const err = await cssColor(page, "--color-border-error")
  expect(await afterShadow(page, "st-invalid")).toContain(`${err} 0px 0px 0px 1px inset`)
  const icon = group(page, "st-invalid").locator("[data-slot=input-group-error-icon]")
  await expect(icon).toBeVisible()
  // Icon lỗi 16 ở mọi cỡ (icon đi kèm ở cỡ md là 20), cách mép phải 12 (Figma).
  await expect(icon.locator("svg")).toHaveCSS("width", "16px")
  await expect(icon).toHaveCSS("padding-right", "12px")
  await expect(group(page, "st-empty").locator("[data-slot=input-group-error-icon]")).toBeHidden()
  await expect(page.locator("#st-invalid")).toHaveAccessibleName("Lỗi")
  await expect(page.locator("#st-invalid")).toHaveAccessibleDescription("Email chưa đúng định dạng.")
})

// Đo từ Figma: khoảng từ phần đầu (icon, ô chọn, chữ) tới chữ gõ ở từng cỡ.
const GAPS = {
  search: ["svg", { xs: 8, sm: 8, md: 8, lg: 8 }],
  "leading-dropdown": ["[data-slot=select-icon] svg", { xs: 8, sm: 8, md: 10, lg: 12 }],
  "trailing-dropdown": ["[data-slot=input-group-text]", { xs: 6, sm: 6, md: 8, lg: 8 }],
} as const

test("input-group: khoảng giữa phần đầu và chữ gõ theo cỡ như Figma", async ({ page }) => {
  await page.goto("/review/input-group")
  await ready(page)
  const types = ["password", "payment-input", "phone-number", "leading-dropdown", "leading-text", "trailing-button", "trailing-dropdown", "search"]
  for (const [type, [part, gaps]] of Object.entries(GAPS))
    for (const [size, gap] of Object.entries(gaps)) {
      const cell = page.locator(`#${size === "md" ? "placeholder" : size} > div`).nth(types.indexOf(type))
      const found = await cell.evaluate((el, part) => {
        const input = el.querySelector("input[data-slot=input-group-control]")!
        const lead = el.querySelector(`[data-align=inline-start] ${part}`)!
        return input.getBoundingClientRect().left + parseFloat(getComputedStyle(input).paddingLeft) - lead.getBoundingClientRect().right
      }, part)
      expect(found, `${type}, size ${size}`).toBeCloseTo(gap, 1)
    }
})

test("input-group: disabled ở nhóm khoá ô, aria-disabled, mờ 50%; chỉ đọc nền bg-secondary", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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
  await ready(page)
  const eye = page.getByRole("button", { name: "Hiện mật khẩu" })
  await expect(eye).toHaveAttribute("aria-pressed", "false")
  await expect(page.locator("#pw-demo")).toHaveAttribute("type", "password")
  await eye.click()
  await expect(eye).toHaveAttribute("aria-pressed", "true")
  await expect(page.locator("#pw-demo")).toHaveAttribute("type", "text")
})

test("input-group: nút xoá chỉ hiện khi có chữ, xoá xong focus về ô", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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
  await ready(page)
  await group(page, "tx-url").locator("[data-slot=input-group-addon]").click()
  await expect(page.locator("#tx-url")).toBeFocused()
})

test("input-group: nút segment cao bằng khung, nút inline nhỏ hơn một bậc", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const seg = await group(page, "bt-invite").locator("[data-slot=button]").evaluate((e) => e.getBoundingClientRect().height)
  expect(seg).toBe(40)
  const inline = await page.getByRole("button", { name: "Sao chép link" }).evaluate((e) => e.getBoundingClientRect().height)
  expect(inline).toBe(32)
})

test("input-group: bộ đếm ở hàng gợi ý, canh phải, đọc kèm mô tả; aria-live khi gần chạm giới hạn", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const input = page.locator("#counter-demo")
  await expect(input).toHaveAccessibleDescription("Hiện trên hồ sơ của bạn. 10/40")
  const aside = page.locator('section[aria-labelledby="counter"] [data-slot=field-description-aside] span')
  await expect(aside).toHaveAttribute("aria-live", "off")
  await input.fill("x".repeat(35))
  await expect(aside).toHaveText("35/40")
  await expect(aside).toHaveAttribute("aria-live", "polite")
  const [row, a] = await Promise.all([
    page.locator('section[aria-labelledby="counter"] [data-slot=field-description]').boundingBox(),
    page.locator('section[aria-labelledby="counter"] [data-slot=field-description-aside]').boundingBox(),
  ])
  expect(Math.round(a!.x + a!.width)).toBe(Math.round(row!.x + row!.width))
})

test("input-group: dropdown (Select trong addon) không viền, rộng như Figma; phím focus thì khung viền brand; chọn đổi giá trị", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.getByRole("combobox", { name: "Quốc gia" })
  await expect(trigger).toHaveText(/VN/)
  // Figma leading-dropdown md: phần "US" rộng 53 (padding trái 12), ô nhập còn 267.
  const [g, t] = await Promise.all([group(page, "phone-md").boundingBox(), trigger.boundingBox()])
  expect(Math.round(t!.x - g!.x)).toBe(12)
  expect(await trigger.evaluate((e) => getComputedStyle(e).boxShadow)).not.toMatch(/[1-9]px inset/)
  // Không trùng id với ô nhập (lỗi khi bọc Field).
  expect(await page.locator("#phone-md").count()).toBe(1)
  const brand = await cssColor(page, "--color-border-brand")
  await page.locator("#phone-md").focus()
  await page.keyboard.press("Shift+Tab")
  await expect(trigger).toBeFocused()
  await expect.poll(() => afterShadow(page, "phone-md")).toContain(`${brand} 0px 0px 0px 2px inset`)
  await page.keyboard.press("Enter")
  await clickItem(page.getByRole("option", { name: /US/ }))
  await expect(trigger).toHaveText(/US/)
  await expect(page.locator("#phone-md")).toHaveAttribute("placeholder", "+1 912 345 678")
})
