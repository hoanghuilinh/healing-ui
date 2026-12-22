import { expect, test } from "@playwright/test"

// Card (docs/mapping/card.md): padding, bo góc theo size; header, footer dọc ít hơn 4; selected viền 2 px; heading.

const PAGE = "/docs/components/card"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("card: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "size")
    .locator("[data-slot=card]")
    .evaluateAll((els) =>
      els.map((e) => {
        const h = getComputedStyle(e.querySelector("[data-slot=card-header]")!)
        const c = getComputedStyle(e.querySelector("[data-slot=card-content]")!)
        return [getComputedStyle(e).borderTopLeftRadius, h.paddingTop, h.paddingLeft, c.paddingTop]
      })
    )
  expect(m).toEqual([
    ["10px", "8px", "12px", "12px"],
    ["12px", "12px", "16px", "16px"],
    ["16px", "16px", "20px", "20px"],
    ["20px", "20px", "24px", "24px"],
  ])
  const selected = section(page, "interactive").locator("[data-selected]")
  expect(await selected.evaluate((e) => [getComputedStyle(e).borderTopWidth, getComputedStyle(e, "::after").borderTopWidth])).toEqual(["0px", "2px"])
  await expect(section(page, "header-footer").getByRole("heading", { level: 3, name: "Thành viên" })).toBeVisible()
})

test("card: bấm được cả thẻ, hành động riêng vẫn bấm được", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const card = section(page, "interactive").locator("[data-slot=card]").first()
  await card.scrollIntoViewIfNeeded()
  const box = (await card.boundingBox())!
  await page.mouse.click(box.x + box.width - 10, box.y + box.height - 10)
  await expect(page).toHaveURL(/#interactive$/)
  const more = section(page, "header-footer").getByRole("button", { name: "Thêm hành động cho Thành viên" })
  await more.click()
  await expect(page.getByRole("menuitem", { name: "Đổi tên" })).toBeVisible()
})

test("card: header avatar, nút xuống dòng dưới tablet, menu góc", async ({ page }) => {
  const sec = section(page, "header-mobile")
  const box = async () => {
    const r = await sec.evaluate((s) => {
      const q = (sel: string) => s.querySelector(sel)!.getBoundingClientRect()
      const acts = s.querySelectorAll("[data-slot=card-action]")
      return { heading: q("[data-slot=card-heading]"), avatar: q("[data-slot=avatar]"), buttons: acts[0].getBoundingClientRect(), menu: acts[1].getBoundingClientRect() }
    })
    return r
  }
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  let b = await box()
  expect(b.heading.left - b.avatar.right).toBe(8)
  expect(b.buttons.top).toBe(b.menu.top)
  expect(b.menu.left - b.buttons.right).toBe(16)
  await page.setViewportSize({ width: 375, height: 900 })
  b = await box()
  expect(b.buttons.top - b.heading.bottom).toBeGreaterThanOrEqual(16)
  expect(b.menu.top).toBeLessThan(b.heading.bottom)
  const corner = await section(page, "corner-action").evaluate((s) => {
    const c = s.querySelector("[data-slot=card]")!.getBoundingClientRect()
    const a = s.querySelector("[data-slot=card-corner-action]")!.getBoundingClientRect()
    return [a.top - c.top, c.right - a.right]
  })
  expect(corner).toEqual([16, 16])
})
