import { expect, test } from "@playwright/test"

// Hành vi Carousel: tên APG, nút Trước Sau, chấm, phím ← →, loop, nhiều slide; số đo theo Figma.
const PAGE = "/docs/components/carousel"

test("carousel: tên APG, nút và chấm chuyển slide", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Chủ đề nổi bật" })
  await expect(region).toHaveAttribute("aria-roledescription", "carousel")
  await expect(region.getByRole("group", { name: "1 of 5" })).toHaveAttribute("aria-roledescription", "slide")
  const prev = region.getByRole("button", { name: "Previous slide" })
  const next = region.getByRole("button", { name: "Next slide" })
  await expect(prev).toHaveAttribute("aria-disabled", "true")
  expect((await next.boundingBox())?.width).toBe(36)
  const dots = region.getByRole("button", { name: /^Go to slide/ })
  await expect(dots).toHaveCount(5)
  await expect(dots.first()).toHaveAttribute("aria-current", "true")

  await next.click()
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true")
  await expect(prev).not.toHaveAttribute("aria-disabled", "true")
  await expect(region.locator("[aria-live]")).toHaveText("2 of 5")

  await dots.nth(4).click()
  await expect(dots.nth(4)).toHaveAttribute("aria-current", "true")
  await expect(next).toHaveAttribute("aria-disabled", "true")
  await expect(next).not.toHaveAttribute("disabled")
  const mark = (n: number) => dots.nth(n).locator("[data-slot=carousel-indicator-mark]")
  expect((await mark(4).boundingBox())?.width).toBe(12)
  expect((await mark(0).boundingBox())?.width).toBe(6)
  expect((await dots.nth(0).boundingBox())?.height).toBe(24)
})

test("carousel: phím ← → khi focus trong vùng", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Chủ đề nổi bật" })
  const dots = region.getByRole("button", { name: /^Go to slide/ })
  await region.getByRole("button", { name: "Next slide" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true")
  await page.keyboard.press("ArrowRight")
  await expect(dots.nth(2)).toHaveAttribute("aria-current", "true")
  await page.keyboard.press("ArrowLeft")
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true")
})

test("carousel: lg loop, chấm framed nổi trên ảnh", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Ảnh khu nghỉ dưỡng" })
  const prev = region.getByRole("button", { name: "Previous slide" })
  expect((await prev.boundingBox())?.width).toBe(44)
  await expect(prev).not.toHaveAttribute("aria-disabled", "true")
  await prev.click()
  const dots = region.getByRole("button", { name: /^Go to slide/ })
  await expect(dots.nth(3)).toHaveAttribute("aria-current", "true")
  const viewport = await region.locator("[data-slot=carousel-content]").boundingBox()
  const framed = await region.locator("[data-slot=carousel-indicators]").boundingBox()
  expect(framed!.y + framed!.height).toBeLessThanOrEqual(viewport!.y + viewport!.height)
  expect((await dots.nth(0).locator("[data-slot=carousel-indicator-mark]").boundingBox())?.height).toBe(8)
})

test("carousel: nhiều slide cùng lúc, số chấm là số điểm dừng", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: "Bài tập gợi ý" })
  await expect(region.getByRole("button", { name: /^Go to slide/ })).toHaveCount(3)
  const mark = region.locator("[data-slot=carousel-indicator-mark]").first()
  expect((await mark.boundingBox())?.width).toBe(40)
})

test("carousel Stable: chấm cách ảnh 16, hàng chấm cao bằng chấm, nút chấm vẫn 24 × 24 (Figma controls=dots)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const carousel = page.locator("[data-slot=carousel-indicators]:not(.z-10)").first().locator("xpath=..")
  const view = (await carousel.locator("[data-slot=carousel-content]").boundingBox())!
  const mark = (await carousel.locator("[data-slot=carousel-indicator-mark]").first().boundingBox())!
  expect(Math.round(mark.y - (view.y + view.height))).toBe(16)
  const box = (await carousel.boundingBox())!
  expect(Math.round(box.y + box.height - (mark.y + mark.height))).toBe(0)
  const btn = (await carousel.locator("[data-slot=carousel-indicator]").first().boundingBox())!
  expect(btn.height).toBe(24)
  expect(btn.width).toBeGreaterThanOrEqual(24)
})

test("carousel image Stable: mũi tên md 36 · lg 44 cách mép 16, khung chấm cách đáy 16 (Figma Carousel, Pagination dot group framed)", async ({ page }) => {
  await page.goto("/review/carousel-image")
  await page.waitForLoadState("networkidle")
  for (const [id, arrow] of [
    ["md", 36],
    ["lg", 44],
  ] as const) {
    const root = page.locator(`#${id} [data-slot=carousel]`)
    const box = (await root.boundingBox())!
    const prev = (await root.getByRole("button").first().boundingBox())!
    expect(prev.width).toBe(arrow)
    expect(prev.x - box.x).toBe(16)
    const dots = (await root.locator("[data-slot=carousel-indicators]").boundingBox())!
    expect(Math.round(box.y + box.height - dots.y - dots.height)).toBe(16)
  }
})

test("carousel: chấm trên nền brand (surface on-brand) đạt 3:1 với nền ở hai giao diện", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/view/testimonial-01")
  const section = page.getByRole("region", { name: "Customer testimonials" }).filter({ has: page.locator("[data-slot=carousel]") }).last()
  const marks = section.locator("[data-slot=carousel-indicator-mark]")
  await expect(marks).toHaveCount(3)
  for (const dark of [false, true]) {
    await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), dark)
    const ratios = await section.evaluate((root) => {
      const ctx = new OffscreenCanvas(1, 1).getContext("2d")!
      const channel = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)
      /** Độ sáng của các màu vẽ chồng lên nhau, lớp dưới trước. */
      const light = (...colors: string[]) => {
        ctx.clearRect(0, 0, 1, 1)
        for (const color of colors) {
          ctx.fillStyle = color
          ctx.fillRect(0, 0, 1, 1)
        }
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
        return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
      }
      const back = getComputedStyle(root).backgroundColor
      return [...root.querySelectorAll("[data-slot=carousel-indicator-mark]")].map((mark) => {
        const [a, b] = [light(back), light(back, getComputedStyle(mark).backgroundColor)]
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
      })
    })
    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(3)
  }
})
