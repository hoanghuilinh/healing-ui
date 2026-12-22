import { expect, test } from "@playwright/test"

// Scroll area (docs/mapping/scroll-area.md): rãnh 12, 16, 20 px, thanh kéo 4 px, viewport nhận focus và cuộn bằng phím,
// nội dung không nằm dưới rãnh, cuộn ngang.

const PAGE = "/docs/components/scroll-area"

test("scroll area: rãnh, thanh kéo, phím", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Các phiên bản" })
  await expect(region).toHaveAttribute("tabindex", "0")
  const root = region.locator("xpath=..")
  const bar = root.locator("[data-slot=scroll-area-scrollbar][data-orientation=vertical]")
  await expect(bar).toBeVisible()
  expect((await bar.boundingBox())!.width).toBe(12)
  // Viền trái 1 px vẽ phía trong bằng inset shadow (Figma stroke inside).
  expect(await bar.evaluate((el) => getComputedStyle(el).boxShadow)).toMatch(/inset$/)
  expect(await bar.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("1px 0px 0px 0px")
  const thumb = bar.locator("[data-slot=scroll-area-thumb]")
  expect((await thumb.boundingBox())!.width).toBe(4)
  await expect(region).toHaveCSS("padding-right", "12px")

  await region.focus()
  await page.keyboard.press("End")
  await expect.poll(() => region.evaluate((el) => el.scrollTop)).toBeGreaterThan(100)

  for (const [size, w] of [
    ["sm", 12],
    ["md", 16],
    ["lg", 20],
  ] as const) {
    const r = page.getByRole("region", { name: `Ví dụ default cỡ ${size}` }).locator("xpath=..")
    const b = r.locator("[data-slot=scroll-area-scrollbar]")
    expect((await b.boundingBox())!.width).toBe(w)
  }
})

test("scroll area: cuộn ngang", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Điểm đến" })
  const bar = region.locator("xpath=..").locator("[data-slot=scroll-area-scrollbar][data-orientation=horizontal]")
  await expect(bar).toBeVisible()
  expect((await bar.boundingBox())!.height).toBe(12)
  await region.focus()
  await page.keyboard.press("ArrowRight")
  await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(20)
})

test("scroll area: rãnh đệm 8, thanh kéo giữa rãnh như Figma", async ({ page }) => {
  await page.goto("/review/scroll-area")
  await page.waitForLoadState("networkidle")
  for (const [i, track] of [[0, 12], [1, 16], [2, 20]] as const) {
    const bar = page.locator("#default [data-slot=scroll-area-scrollbar]").nth(i)
    const b = (await bar.boundingBox())!
    const t = (await bar.locator("[data-slot=scroll-area-thumb]").boundingBox())!
    expect(b.width).toBe(track)
    expect(t.y - b.y).toBe(8)
    expect(t.x - b.x).toBe((track - 4) / 2)
    expect(t.height).toBe(80)
  }
})
