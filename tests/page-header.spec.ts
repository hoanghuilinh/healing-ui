import { expect, test } from "@playwright/test"

// Page header (docs/mapping/page-header.md): đo theo Figma Page header, Section header; nút xuống dưới chữ ở màn hẹp.

const PAGE = "/docs/components/page-header"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("page-header: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ph = section(page, "page").locator("[data-slot=page-header]")
  const t = ph.first().locator("[data-slot=page-header-title]")
  await expect(t).toHaveCSS("font-size", "20px")
  await expect(t).toHaveCSS("font-weight", "600")
  await expect(ph.first().locator("[data-slot=page-header-description]")).toHaveCSS("font-size", "16px")
  // Desktop: nút cùng hàng chữ, đầu hàng thẳng nhau.
  const text = (await ph.first().locator("[data-slot=page-header-text]").boundingBox())!
  const act = (await ph.first().locator("[data-slot=page-header-actions]").boundingBox())!
  expect(Math.round(act.y)).toBe(Math.round(text.y))
  // Khung 393 (màn hẹp vẫn là desktop theo viewport): kẻ dưới cách 16.
  await expect(ph.first()).toHaveCSS("padding-bottom", "16px")
  const sh = section(page, "section").locator("[data-slot=section-header]")
  await expect(sh.nth(0).locator("[data-slot=section-header-title]")).toHaveCSS("font-size", "16px")
  await expect(sh.nth(1).locator("[data-slot=section-header-title]")).toHaveCSS("font-size", "20px")
  // sm desktop: 24 + 2 + 20 + 20 + 1 = 67 (Figma).
  expect(Math.round((await sh.nth(0).boundingBox())!.height)).toBe(67)
})

test("page-header: màn hẹp nút xuống dưới chữ", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ph = section(page, "page").locator("[data-slot=page-header]").first()
  const text = (await ph.locator("[data-slot=page-header-text]").boundingBox())!
  const act = (await ph.locator("[data-slot=page-header-actions]").boundingBox())!
  expect(Math.round(act.y - (text.y + text.height))).toBe(16)
  await expect(section(page, "section").getByRole("button", { name: "Thêm thao tác cho Lời mời" })).toBeVisible()
})
