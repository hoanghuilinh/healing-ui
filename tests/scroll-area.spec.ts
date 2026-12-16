import { expect, test } from "@playwright/test"

// Scroll area (docs/mapping/scroll-area.md): rãnh 12, 16, 20 px, thanh kéo 4 px, viewport nhận focus và cuộn bằng phím,
// nội dung không nằm dưới rãnh, cuộn ngang.

const PAGE = "/docs/components/scroll-area"

test("scroll area: rãnh, thanh kéo, phím", async ({ page }) => {
  await page.goto(PAGE)
  const region = page.getByRole("region", { name: "Các phiên bản" })
  await expect(region).toHaveAttribute("tabindex", "0")
  const root = region.locator("xpath=..")
  const bar = root.locator("[data-slot=scroll-area-scrollbar][data-orientation=vertical]")
  await expect(bar).toBeVisible()
  expect((await bar.boundingBox())!.width).toBe(12)
  await expect(bar).toHaveCSS("border-left-width", "1px")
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
  const region = page.getByRole("region", { name: "Điểm đến" })
  const bar = region.locator("xpath=..").locator("[data-slot=scroll-area-scrollbar][data-orientation=horizontal]")
  await expect(bar).toBeVisible()
  expect((await bar.boundingBox())!.height).toBe(12)
  await region.focus()
  await page.keyboard.press("ArrowRight")
  await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(20)
})
