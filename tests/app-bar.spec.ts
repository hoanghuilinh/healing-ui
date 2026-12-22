import { expect, test } from "@playwright/test"

// App bar (docs/mapping/app-bar.md): đo theo Figma Navigation bar, Top app bar; header; tiêu đề giữa màn ở iOS.

const PAGE = "/docs/components/app-bar"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)
const h = async (l: import("@playwright/test").Locator) => Math.round((await l.boundingBox())!.height)

test("app-bar: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bars = section(page, "ios").locator("[data-slot=app-bar]")
  // default 56 + kẻ 1; large-title 44 + 6 + 52 + 16 = 118; inline-large 56.
  expect(await h(bars.nth(0))).toBe(57)
  expect(await h(bars.nth(2))).toBe(118)
  expect(await h(bars.nth(3))).toBe(56)
  const t = bars.nth(0).locator("[data-slot=app-bar-title]")
  await expect(t).toHaveCSS("font-size", "16px")
  await expect(t).toHaveCSS("font-weight", "600")
  // Tiêu đề nằm giữa thanh dù cột phải có hai nút.
  const bar = (await bars.nth(0).boundingBox())!
  const tb = (await t.boundingBox())!
  expect(Math.abs(tb.x + tb.width / 2 - (bar.x + bar.width / 2))).toBeLessThan(2)
  await expect(bars.nth(2).locator("[data-slot=app-bar-title]")).toHaveCSS("font-weight", "700")
  const android = section(page, "android").locator("[data-slot=app-bar]")
  expect(await h(android.nth(0))).toBe(64)
  expect(await h(android.nth(2))).toBe(112)
  expect(await h(android.nth(3))).toBe(152)
  await expect(android.nth(0).locator("[data-slot=app-bar-title]")).toHaveCSS("font-size", "20px")
})

test("app-bar: header, nút có tên, overlay chữ trắng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ios = section(page, "ios")
  // header trong main không phải landmark banner: kiểm thẻ.
  expect(await ios.locator("[data-slot=app-bar]").first().evaluate((e) => e.tagName)).toBe("HEADER")
  await expect(ios.getByRole("button", { name: "Quay lại (default)" })).toBeVisible()
  const overlay = section(page, "material").locator("[data-material=overlay] [data-slot=app-bar-title]")
  const color = await overlay.evaluate((e) => getComputedStyle(e).color)
  expect(color).toMatch(/255, 255, 255|oklch\(1 0 0\)/)
})
