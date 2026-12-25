import { expect, test } from "@playwright/test"

import { settled } from "./settled"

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

test("app-bar trong thẻ modal: đệm theo Figma, tiêu đề là tên hộp thoại, không thêm vùng banner", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const demo = section(page, "modal")
  const opener = demo.getByRole("button", { name: "Sự kiện mới" })
  await opener.click()
  const dialog = page.getByRole("dialog", { name: "Sự kiện mới", exact: true })
  await settled(dialog)
  const bar = dialog.locator("[data-slot=app-bar]")
  // 12 + nút 44 + 12, kẻ 1. Thanh nằm sát mép trên của thẻ, rộng bằng thẻ.
  const [b, d] = [(await bar.boundingBox())!, (await dialog.boundingBox())!]
  expect([b.x - d.x, b.y - d.y, b.width, b.height]).toEqual([0, 0, 393, 69])
  const button = (await dialog.getByRole("button", { name: "Huỷ" }).boundingBox())!
  expect([button.x - b.x, button.y - b.y, button.height]).toEqual([16, 12, 44])
  const title = dialog.getByRole("heading", { name: "Sự kiện mới" })
  await expect(title).toHaveCSS("font-size", "16px")
  const t = (await title.boundingBox())!
  expect(Math.abs(t.x + t.width / 2 - 393 / 2)).toBeLessThan(2)
  await expect(page.getByRole("banner")).toHaveCount(0)
  await dialog.getByRole("button", { name: "Huỷ" }).click()
  await expect(dialog).toHaveCount(0)
  await expect(opener).toBeFocused()

  // Tiêu đề lớn: 16 + 44 + 6 + (30 + 20) + 16, kẻ 1. Display xs trên điện thoại cao dòng 30 (từ 768 là 32, bằng số 134 của Figma).
  // Ô tìm ở phần dưới: 36 + 8.
  await demo.getByRole("button", { name: "Chọn địa điểm" }).click()
  const places = page.getByRole("dialog", { name: "Địa điểm", exact: true })
  await settled(places)
  expect(await h(places.locator("[data-slot=app-bar]"))).toBe(133 + 44)
  await expect(places.getByRole("heading", { name: "Địa điểm" })).toHaveCSS("font-weight", "700")
  await places.getByRole("searchbox", { name: "Tìm địa điểm" }).fill("thư viện")
  await expect(places.getByText("1 nơi gần bạn")).toBeVisible()
})

test("app-bar: ô tìm trong phần dưới tiêu đề thẳng hàng với tiêu đề, không cộng lề hai lần", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = section(page, "accessory").locator("[data-slot=app-bar]").first()
  const [frame, title, field] = await Promise.all(
    [bar, bar.locator("[data-slot=app-bar-title]"), bar.locator("[data-slot=search-bar-field]")].map(async (l) => (await l.boundingBox())!)
  )
  expect([title.x - frame.x, field.x - frame.x, frame.x + frame.width - (field.x + field.width)]).toEqual([16, 16, 16])
  // Cuối thanh: ô tìm, lề 8, kẻ 1.
  expect(frame.y + frame.height - (field.y + field.height)).toBe(9)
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
