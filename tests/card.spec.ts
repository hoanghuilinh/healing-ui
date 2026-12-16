import { expect, test } from "@playwright/test"

// Card (docs/mapping/card.md): padding, bo góc theo size; header, footer dọc ít hơn 4; selected viền 2 px; heading.

const PAGE = "/docs/components/card"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("card: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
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
  await expect(selected).toHaveCSS("border-top-width", "2px")
  await expect(section(page, "header-footer").getByRole("heading", { level: 3, name: "Thành viên" })).toBeVisible()
})

test("card: bấm được cả thẻ, hành động riêng vẫn bấm được", async ({ page }) => {
  await page.goto(PAGE)
  const card = section(page, "interactive").locator("[data-slot=card]").first()
  await card.scrollIntoViewIfNeeded()
  const box = (await card.boundingBox())!
  await page.mouse.click(box.x + box.width - 10, box.y + box.height - 10)
  await expect(page).toHaveURL(/#interactive$/)
  const more = section(page, "header-footer").getByRole("button", { name: "Thêm hành động cho Thành viên" })
  await more.click()
  await expect(page.getByRole("menuitem", { name: "Đổi tên" })).toBeVisible()
})
