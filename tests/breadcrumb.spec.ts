import { expect, test } from "@playwright/test"

// Breadcrumb (docs/mapping/breadcrumb.md): cấu trúc ARIA, cỡ theo Figma, nút ba chấm mở Menu, bản mobile.

const PAGE = "/docs/components/breadcrumb"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("breadcrumb: ARIA, chữ, kiểu button", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Breadcrumb", exact: true })
  await expect(nav.getByRole("listitem")).toHaveCount(4)
  await expect(nav.getByRole("link")).toHaveText(["", "Cài đặt", "Nhóm"])
  await expect(nav.getByRole("link", { name: "Trang chủ" })).toBeVisible()
  const current = nav.locator("[aria-current=page]")
  await expect(current).toHaveText("Thành viên")
  await expect(current).toHaveCSS("font-weight", "600")
  await expect(nav.getByRole("link", { name: "Cài đặt" })).toHaveCSS("font-size", "14px")
  await expect(nav.locator("[data-slot=breadcrumb-separator]").first()).toHaveAttribute("aria-hidden", "true")

  const btn = page.getByRole("navigation", { name: "Breadcrumb (nút)" })
  const h = await btn.getByRole("link", { name: "Cài đặt" }).evaluate((e) => e.getBoundingClientRect().height)
  expect(Math.round(h)).toBe(28)
  await expect(btn.locator("[aria-current=page]")).toHaveCSS("border-radius", "6px")

  // text-with-line: kẻ vẽ phía trong như Figma, cao 36 (8 + 20 + 8).
  const line = page.getByRole("navigation", { name: "Breadcrumb (kẻ trên dưới)" })
  expect(Math.round(await line.evaluate((e) => e.getBoundingClientRect().height))).toBe(36)
})

test("breadcrumb: cấp chọn tại chỗ mở Menu", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = section(page, "dropdown").getByRole("button", { name: "Healing", exact: true })
  const box = await trigger.boundingBox()
  expect(Math.round(box!.height)).toBe(24)
  await expect(trigger).toHaveCSS("font-weight", "600")
  // Avatar 24, khe 6, chevron-expand-y 12.
  const gap = await trigger.evaluate((e) => getComputedStyle(e).columnGap)
  expect(gap).toBe("6px")
  expect(Math.round(await trigger.locator("svg").last().evaluate((e) => e.getBoundingClientRect().width))).toBe(12)
  await trigger.click()
  await expect(page.getByRole("menuitem")).toHaveText(["Healing", "Studio", "Cá nhân"])
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

test("breadcrumb: ba chấm mở Menu, mobile có liên kết quay lại", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ellipsis = section(page, "ellipsis").getByRole("button", { name: "Show hidden pages" })
  await ellipsis.click()
  await expect(page.getByRole("menuitem")).toHaveText(["Dự án", "Thiết kế", "Thư viện"])
  await page.keyboard.press("Escape")
  await expect(ellipsis).toBeFocused()

  await page.setViewportSize({ width: 375, height: 800 })
  const mobile = page.getByRole("navigation", { name: "Breadcrumb (mobile)" })
  await expect(mobile.getByRole("list")).toBeHidden()
  const back = mobile.getByRole("link", { name: "Component" })
  await expect(back).toBeVisible()
  // Figma breakpoint=mobile cao 20: liên kết không bị dòng chữ 24 của nav kéo cao.
  expect(Math.round(await mobile.evaluate((e) => e.getBoundingClientRect().height))).toBe(20)
})
