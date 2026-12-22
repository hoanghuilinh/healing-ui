import { expect, test } from "@playwright/test"

// Empty state (docs/mapping/empty-state.md): chữ, khoảng cách theo Figma; hàng nút xếp dọc trên mobile, nút chính trên.

const PAGE = "/docs/components/empty-state"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("empty state: cỡ chữ, khoảng cách theo size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const roots = page.locator("[data-slot=empty-state]")
  const measure = (i: number) =>
    roots.nth(i).evaluate((root) => {
      const media = root.querySelector("[data-slot=empty-state-media]")!.getBoundingClientRect()
      const title = root.querySelector("[data-slot=empty-state-title]")!
      const desc = root.querySelector("[data-slot=empty-state-description]")!
      const header = root.querySelector("[data-slot=empty-state-header]")!.getBoundingClientRect()
      const content = root.querySelector("[data-slot=empty-state-content]")!.getBoundingClientRect()
      const t = title.getBoundingClientRect()
      return {
        title: getComputedStyle(title).fontSize,
        desc: getComputedStyle(desc).fontSize,
        mediaToTitle: Math.round(t.top - media.bottom),
        titleToDesc: Math.round(desc.getBoundingClientRect().top - t.bottom),
        headerToActions: Math.round(content.top - header.bottom),
        textWidth: Math.round(header.width),
      }
    })
  // Thứ tự trên trang: basic (sm), size md, size lg, xs (Figma Multi-select no-results: khe 12, 2, 12).
  expect(await measure(0)).toEqual({ title: "16px", desc: "14px", mediaToTitle: 16, titleToDesc: 4, headerToActions: 24, textWidth: 352 })
  expect(await measure(1)).toEqual({ title: "18px", desc: "14px", mediaToTitle: 20, titleToDesc: 8, headerToActions: 32, textWidth: 352 })
  expect(await measure(2)).toEqual({ title: "20px", desc: "16px", mediaToTitle: 20, titleToDesc: 8, headerToActions: 32, textWidth: 352 })
  expect(await measure(3)).toEqual({ title: "14px", desc: "14px", mediaToTitle: 12, titleToDesc: 2, headerToActions: 12, textWidth: 286 })
  await expect(section(page, "basic").getByRole("heading", { level: 3, name: "Chưa có dự án" })).toBeVisible()
})

test("empty state: mobile xếp dọc, nút chính trên", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sec = section(page, "basic")
  const primary = await sec.getByRole("button", { name: "Tạo dự án" }).boundingBox()
  const secondary = await sec.getByRole("button", { name: "Tìm hiểu thêm" }).boundingBox()
  expect(primary!.y).toBeLessThan(secondary!.y)
  expect(Math.round(primary!.width)).toBe(Math.round(secondary!.width))
})
