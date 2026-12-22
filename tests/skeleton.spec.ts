import { expect, test } from "@playwright/test"

// Skeleton (docs/mapping/skeleton.md): cỡ đo từ Figma, aria-hidden, dòng SkeletonText cao đúng line-height.

const PAGE = "/docs/components/skeleton"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("skeleton: cỡ theo Figma và aria-hidden", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sizes = await section(page, "size")
    .locator("[data-slot=skeleton]")
    .evaluateAll((els) => els.map((e) => [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height), getComputedStyle(e).borderTopLeftRadius, e.getAttribute("aria-hidden")]))
  expect(sizes.map((s) => s.slice(0, 2))).toEqual([
    [120, 8], [200, 12], [280, 16],
    [24, 24], [40, 40], [56, 56],
    [24, 24], [40, 40], [56, 56],
    [64, 24], [96, 40], [120, 48],
  ])
  expect(sizes.slice(6, 9).map((s) => s[2])).toEqual(["6px", "10px", "14px"])
  expect(sizes.every((s) => s[3] === "true")).toBe(true)
})

test("skeleton text: dòng cao theo line-height, dòng cuối 60%", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "text")
    .locator("[data-slot=skeleton-text]")
    .evaluateAll((els) =>
      els.map((e) => {
        const rows = [...e.children] as HTMLElement[]
        const bars = rows.map((r) => r.firstElementChild as HTMLElement)
        return [rows[0].offsetHeight, bars[0].offsetHeight, Math.round((bars[1].offsetWidth / bars[0].offsetWidth) * 100)]
      })
    )
  expect(m).toEqual([
    [16, 8, 60], [20, 10, 60], [24, 12, 60], [28, 14, 60], [30, 16, 60],
  ])
})

test("skeleton: mẫu ghép sẵn đúng cỡ Figma Skeleton pattern", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/skeleton")
  await page.waitForLoadState("networkidle")
  const sizes = await page.locator("[data-slot=skeleton-patterns] [data-pattern]").evaluateAll((els) =>
    Object.fromEntries(els.map((e) => [e.getAttribute("data-pattern"), [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)]]))
  )
  expect(sizes).toEqual({
    card: [320, 254],
    profile: [320, 200],
    "list-item": [400, 62],
    "table-row": [720, 72],
    "accordion-item": [640, 49],
  })
})
