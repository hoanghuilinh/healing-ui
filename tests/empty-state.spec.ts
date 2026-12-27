import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Empty state (docs/mapping/empty-state.md): chữ, khoảng cách theo Figma; hàng nút xếp dọc trên mobile, nút chính trên.

const PAGE = "/docs/components/empty-state"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("empty state: cỡ chữ, khoảng cách theo size", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const measure = (id: string, i = 0) =>
    section(page, id).locator("[data-slot=empty-state]").nth(i).evaluate((root) => {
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
  // xs: Figma Multi-select no-results, khe 12, 2, 12.
  expect(await measure("basic")).toEqual({ title: "16px", desc: "14px", mediaToTitle: 16, titleToDesc: 4, headerToActions: 24, textWidth: 352 })
  expect(await measure("size", 0)).toEqual({ title: "18px", desc: "14px", mediaToTitle: 20, titleToDesc: 8, headerToActions: 32, textWidth: 352 })
  expect(await measure("size", 1)).toEqual({ title: "20px", desc: "16px", mediaToTitle: 20, titleToDesc: 8, headerToActions: 32, textWidth: 352 })
  expect(await measure("xs")).toEqual({ title: "14px", desc: "14px", mediaToTitle: 12, titleToDesc: 2, headerToActions: 12, textWidth: 286 })
  await expect(section(page, "basic").getByRole("heading", { level: 3, name: "Chưa có dự án" })).toBeVisible()
})

test("empty state: mobile xếp dọc, nút chính trên", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await ready(page)
  const sec = section(page, "basic")
  const primary = await sec.getByRole("button", { name: "Tạo dự án" }).boundingBox()
  const secondary = await sec.getByRole("button", { name: "Tìm hiểu thêm" }).boundingBox()
  expect(primary!.y).toBeLessThan(secondary!.y)
  expect(Math.round(primary!.width)).toBe(Math.round(secondary!.width))
})

test("empty state: nền hoa văn đúng số đo Figma ở ba cỡ, icon đúng tâm, nét đứt khép kín", async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 900 })
  await page.goto("/review/empty-state")
  await ready(page)
  const roots = page.locator("#pattern [data-slot=empty-state]")
  await expect(roots).toHaveCount(3)
  const read = await roots.evaluateAll((els) =>
    els.map((root) => {
      const box = root.querySelector("[data-slot=empty-state-pattern]")!.getBoundingClientRect()
      const icon = root.querySelector("[data-slot=featured-icon]")!.getBoundingClientRect()
      const title = root.querySelector("[data-slot=empty-state-title]")!.getBoundingClientRect()
      // Đường kính gồm cả nét 1 px, như số đo của Figma (nét nằm trong hình).
      const rings = [...root.querySelectorAll<SVGCircleElement>("[data-slot=empty-state-pattern] circle")]
      const circles = rings.map((c) => c.getBoundingClientRect())
      const lines = root.querySelector("[data-slot=empty-state-pattern] path")!.getAttribute("d")
      const outer = root.querySelector("[data-slot=empty-state-pattern] circle")!
      return {
        box: [box.width, box.height],
        // getBBox không tính nét; getBoundingClientRect của Firefox thì có.
        rings: rings.map((c) => Math.round(c.getBBox().width * c.getScreenCTM()!.a) + 1),
        centered: [...circles, icon].every((c) => Math.abs(c.x + c.width / 2 - (box.x + box.width / 2)) < 0.6 && Math.abs(c.y + c.height / 2 - (box.y + box.height / 2)) < 0.6),
        toTitle: Math.round(title.top - box.bottom),
        lines,
        wholeDashes: Number(outer.getAttribute("pathLength")) % 8,
      }
    })
  )
  expect(read).toEqual([
    { box: [160, 160], rings: [152, 109, 70], centered: true, toTitle: 16, lines: "M40.5 0V160M120.5 0V160M0 40.5H160M0 120.5H160", wholeDashes: 0 },
    { box: [176, 176], rings: [168, 120, 77], centered: true, toTitle: 20, lines: "M44.5 0V176M132.5 0V176M0 44.5H176M0 132.5H176", wholeDashes: 0 },
    { box: [208, 208], rings: [200, 141, 92], centered: true, toTitle: 20, lines: "M52.5 0V208M156.5 0V208M0 52.5H208M0 156.5H208", wholeDashes: 0 },
  ])
})

test("empty state: hình đầu rộng hơn khung thì thu lại trong khung, trang không cuộn ngang", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto(PAGE)
  await ready(page)
  const root = section(page, "media").locator("[data-slot=empty-state]").nth(1)
  const [media, header] = await root.evaluate((el) =>
    ["empty-state-media", "empty-state-header"].map((s) => el.querySelector(`[data-slot=${s}]`)!.getBoundingClientRect().width)
  )
  // Hàng avatar cần 360, khung chỉ 288.
  expect(media).toBe(header)
  expect(media).toBeLessThan(300)
})
