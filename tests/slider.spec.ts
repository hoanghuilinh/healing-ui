import { expect, test } from "@playwright/test"

// Slider (docs/mapping/slider.md): kích thước rãnh, núm theo Figma; tên từ Field và thumbLabels; phím; bấm rãnh.

const PAGE = "/docs/components/slider"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("slider: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "size")
    .locator("[data-slot=slider]")
    .evaluateAll((els) =>
      els.map((e) => {
        const track = e.querySelector("[data-slot=slider-track]")!.getBoundingClientRect()
        const thumb = e.querySelector("[data-slot=slider-thumb]")!
        const t = thumb.getBoundingClientRect()
        return [track.height, t.width, getComputedStyle(thumb).borderTopWidth]
      })
    )
  expect(m).toEqual([
    [4, 16, "2px"],
    [8, 24, "2px"],
  ])
  // Vùng chạm núm sm: lớp before đệm 4 px mỗi phía (24 px).
  const before = await section(page, "size")
    .locator("[data-slot=slider-thumb]")
    .first()
    .evaluate((e) => getComputedStyle(e, "::before").inset)
  expect(before).toBe("-4px")
})

test("slider: nhãn giá trị cách núm đúng như Figma, khung chừa vừa đủ chỗ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const measure = (slider: import("@playwright/test").Locator) =>
    slider.evaluate((e) => {
      const thumb = e.querySelector("[data-slot=slider-thumb]")!.getBoundingClientRect()
      const label = e.querySelector("[data-slot=slider-value]")!.getBoundingClientRect()
      const frame = e.getBoundingClientRect()
      return { under: label.top - thumb.bottom, over: thumb.top - label.bottom, height: label.height, below: frame.bottom - label.bottom }
    })
  const [under, bubble] = await section(page, "value-label").locator("[data-slot=slider]").all()
  const a = await measure(under!)
  expect([a.under, a.height, a.below]).toEqual([8, 24, 0])
  const b = await measure(bubble!)
  expect([b.over, b.height]).toEqual([10, 28])
})

test("slider: tên, phím, bấm rãnh", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const vol = section(page, "field").getByRole("slider", { name: "Âm lượng" })
  await expect(vol).toHaveAttribute("aria-valuenow", "60")
  await vol.focus()
  await page.keyboard.press("ArrowRight")
  await expect(vol).toHaveAttribute("aria-valuenow", "61")
  await page.keyboard.press("PageUp")
  await expect(vol).toHaveAttribute("aria-valuenow", "71")
  await page.keyboard.press("End")
  await expect(vol).toHaveAttribute("aria-valuenow", "100")
  await page.keyboard.press("Home")
  await expect(vol).toHaveAttribute("aria-valuenow", "0")

  const range = section(page, "range")
  await expect(range.getByRole("slider", { name: "Giá thấp nhất" })).toHaveAttribute("aria-valuetext", "25%")
  await expect(range.getByRole("slider", { name: "Giá cao nhất" })).toHaveAttribute("aria-valuetext", "75%")
  await expect(range.locator("[data-slot=slider-value]")).toHaveText(["25%", "75%"])

  // Bấm vào rãnh ở 80% thì giá trị nhảy tới gần 80.
  const ctl = section(page, "size").locator("[data-slot=slider-control]").first()
  await ctl.scrollIntoViewIfNeeded()
  const box = (await ctl.boundingBox())!
  await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2)
  const now = Number(await section(page, "size").getByRole("slider").first().getAttribute("aria-valuenow"))
  expect(Math.abs(now - 80)).toBeLessThanOrEqual(2)

  await expect(section(page, "disabled").getByRole("slider")).toBeDisabled()
  // Figma isDisabled: đoạn tô mờ 50%, núm không mờ.
  await expect(section(page, "disabled").locator("[data-slot=slider-indicator]")).toHaveCSS("opacity", "0.5")
  await expect(section(page, "disabled").locator("[data-slot=slider-thumb]")).toHaveCSS("opacity", "1")
})
