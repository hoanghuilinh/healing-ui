import { expect, test, type Page } from "@playwright/test"

// Hành vi Input (không phụ thuộc điểm ảnh): chiều cao 4 size, viền focus 2px, viền lỗi, nền chỉ đọc,
// nhãn nối với ô. Số đo: docs/mapping/input.md.

const style = (page: Page, sel: string, prop: string) =>
  page.locator(sel).first().evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop)

/** Màu token: gắn class tạm vào trang rồi đọc màu tính ra. */
const tokenColor = (page: Page, cls: string) =>
  page.evaluate((c) => {
    const p = document.createElement("p")
    p.className = c
    document.body.append(p)
    const v = getComputedStyle(p).color
    p.remove()
    return v
  }, cls)

test("input: size xs, sm, md, lg cao 32, 36, 40, 44", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const h = await page
    .locator('section[aria-labelledby="size"] [data-slot="input"]')
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
  expect(h).toEqual([32, 36, 40, 44])
})

test("input: focus bằng chuột viền 2px màu border-brand", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const before = await style(page, "#st-empty", "box-shadow")
  await page.locator("#st-empty").click()
  await expect(page.locator("#st-empty")).toBeFocused()
  const brand = await page.evaluate(() => {
    const p = document.createElement("p")
    p.style.color = "var(--color-border-brand)"
    document.body.append(p)
    const v = getComputedStyle(p).color
    p.remove()
    return v
  })
  // Bóng có chuyển động 100 ms: đợi tới giá trị cuối.
  await expect
    .poll(() => style(page, "#st-empty", "box-shadow"))
    .toContain(`${brand} 0px 0px 0px 2px inset`)
  expect(await style(page, "#st-empty", "box-shadow")).not.toBe(before)
})

test("input: aria-invalid viền màu border-error, có tên và mô tả lỗi", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const err = await page.evaluate(() => {
    const p = document.createElement("p")
    p.style.color = "var(--color-border-error)"
    document.body.append(p)
    const v = getComputedStyle(p).color
    p.remove()
    return v
  })
  expect(await style(page, "#st-invalid", "box-shadow")).toContain(`${err} 0px 0px 0px 1px inset`)
  await expect(page.locator("#st-invalid")).toHaveAccessibleName("Lỗi")
  await expect(page.locator("#st-invalid")).toHaveAccessibleDescription("Email chưa đúng định dạng.")
})

test("input: chỉ đọc nền bg-secondary, khoá không nền đó và mờ 50%", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const secondary = await page.evaluate(() => {
    const p = document.createElement("p")
    p.className = "bg-secondary"
    document.body.append(p)
    const v = getComputedStyle(p).backgroundColor
    p.remove()
    return v
  })
  expect(await style(page, "#st-readonly", "background-color")).toBe(secondary)
  expect(await style(page, "#st-disabled", "background-color")).not.toBe(secondary)
  expect(await style(page, "#st-disabled", "opacity")).toBe("0.5")
  await expect(page.locator("#st-readonly")).toHaveAttribute("readonly", "")
})

test("input: placeholder màu text-placeholder", async ({ page }) => {
  await page.goto("/docs/components/input")
  await page.waitForLoadState("networkidle")
  const ph = await page
    .locator("#st-empty")
    .evaluate((e) => getComputedStyle(e, "::placeholder").color)
  expect(ph).toBe(await tokenColor(page, "text-placeholder"))
})
