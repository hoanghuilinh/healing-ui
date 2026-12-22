import { expect, test } from "@playwright/test"

// Accordion (docs/mapping/accordion.md): heading chứa button, mở đóng bằng chuột và Enter, đo padding theo Figma.

const PAGE = "/docs/components/accordion"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("accordion: heading, mở một mục, phím", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const s = section(page, "type")
  const first = s.locator("[data-type=divider]")
  await expect(first.getByRole("heading", { level: 3, name: "Bao lâu thì nhận được hàng?" })).toBeVisible()
  const ship = first.getByRole("button", { name: "Bao lâu thì nhận được hàng?" })
  const ret = first.getByRole("button", { name: "Đổi trả thế nào?" })
  await expect(ship).toHaveAttribute("aria-expanded", "true")
  await ret.click()
  await expect(ret).toHaveAttribute("aria-expanded", "true")
  await expect(ship).toHaveAttribute("aria-expanded", "false")
  await expect(first.getByRole("region", { name: "Đổi trả thế nào?" })).toBeVisible()
  await ret.press("Enter")
  await expect(ret).toHaveAttribute("aria-expanded", "false")
  const locked = section(page, "disabled").getByRole("button", { name: "Hoá đơn doanh nghiệp" })
  await expect(locked).toBeDisabled()
})

test("accordion: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "size")
    .locator("[data-slot=accordion-item]")
    .evaluateAll((els) =>
      els.filter((_, i) => i % 3 === 1).map((e) => {
        const cs = getComputedStyle(e)
        return [cs.paddingTop, cs.paddingLeft, cs.borderTopLeftRadius, Math.round((e.querySelector("[data-slot=accordion-trigger]") as HTMLElement).getBoundingClientRect().height)]
      })
    )
  expect(m).toEqual([
    ["8px", "16px", "12px", 20],
    ["12px", "16px", "12px", 24],
    ["16px", "20px", "16px", 28],
  ])
  const icon = section(page, "icon")
  const title = await icon.locator("[data-slot=accordion-trigger] span.flex-1").first().boundingBox()
  const body = icon.locator("[data-slot=accordion-content] > div").first()
  const [box, pad] = await Promise.all([body.boundingBox(), body.evaluate((e) => parseFloat(getComputedStyle(e).paddingLeft))])
  expect(Math.round(box!.x + pad)).toBe(Math.round(title!.x))
})
