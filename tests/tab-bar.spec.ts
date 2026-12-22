import { expect, test } from "@playwright/test"

// Tab bar (docs/mapping/tab-bar.md): đo theo Figma; nav có tên; aria-current; số đếm đọc kèm ngữ cảnh.

const PAGE = "/docs/components/tab-bar"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("tab-bar: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ios = section(page, "ios").getByRole("navigation", { name: "Điều hướng iOS plain" })
  const item = ios.getByRole("link").first()
  expect(Math.round((await item.boundingBox())!.height)).toBe(50)
  await expect(item.locator("[data-slot=tab-bar-label]")).toHaveCSS("font-size", "10px")
  await expect(item.locator("[data-slot=tab-bar-label]")).toHaveCSS("font-weight", "600")
  expect(Math.round((await ios.locator("[data-slot=tab-bar-icon] svg").first().boundingBox())!.width)).toBe(24)
  // Thanh docked: viền trên 1px, đệm trên 4, ngang 8.
  await expect(ios).toHaveCSS("border-top-width", "1px")
  await expect(ios).toHaveCSS("padding-left", "8px")
  const android = section(page, "android").getByRole("navigation", { name: "Điều hướng Android filled" })
  const a = android.getByRole("link").first()
  expect(Math.round((await a.boundingBox())!.height)).toBe(80)
  const ind = a.locator("[data-slot=tab-bar-icon]")
  expect(await ind.evaluate((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height])).toEqual([64, 32])
  await expect(a.locator("[data-slot=tab-bar-label]")).toHaveCSS("font-size", "12px")
  // Floating: viên thuốc bo tròn, đệm 4.
  const pill = section(page, "floating").locator("[data-slot=tab-bar-items]").first()
  await expect(pill).toHaveCSS("padding-top", "4px")
  await expect(pill).toHaveCSS("border-radius", /px/)
})

test("tab-bar: nav, aria-current, số đếm có ngữ cảnh, đổi mục", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = section(page, "ios").getByRole("navigation", { name: "Điều hướng iOS plain" })
  await expect(nav.getByRole("listitem")).toHaveCount(4)
  await expect(nav.getByRole("link", { name: "Trang chủ" })).toHaveAttribute("aria-current", "page")
  await expect(nav.getByRole("link", { name: "Tin nhắn 3 tin chưa đọc" })).toBeVisible()
  await expect(nav.getByRole("link", { name: "Thông báo có thông báo mới" })).toBeVisible()
  await nav.getByRole("link", { name: "Tìm kiếm" }).click()
  await expect(nav.getByRole("link", { name: "Tìm kiếm" })).toHaveAttribute("aria-current", "page")
  await expect(nav.getByRole("link", { name: "Trang chủ" })).not.toHaveAttribute("aria-current", /.+/)
  await expect(section(page, "floating").getByRole("button", { name: "Tạo mới" })).toBeVisible()
})
