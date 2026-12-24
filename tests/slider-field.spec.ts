import { expect, test } from "@playwright/test"

const PAGE = "/docs/components/slider-field"

test("slider field: tên từ nhãn, phím mũi tên đổi giá trị, cao theo size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const slider = page.getByRole("slider", { name: "Độ mờ" }).first()
  await expect(slider).toHaveAttribute("aria-valuenow", "60")
  await slider.focus()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", "61")
  await page.keyboard.press("Shift+ArrowLeft")
  await expect(slider).toHaveAttribute("aria-valuenow", "51")
  const heights = await page
    .locator("[data-slot=slider-field-control]", { hasText: "Label" })
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
  expect(heights).toEqual([32, 36, 40, 44])
  // Thanh tô phủ cả ô theo giá trị (Base UI gắn position:relative lên Track, height:inherit lên Indicator; code phải đè) và không đẩy nhãn.
  const geo = await page
    .locator("[data-slot=slider-field-control]")
    .first()
    .evaluate((c) => {
      const box = c.getBoundingClientRect()
      const fill = c.querySelector("[data-slot=slider-field-indicator]")!.getBoundingClientRect()
      const label = c.querySelector("[data-slot=slider-field-label]")!.getBoundingClientRect()
      return { fill: Math.round((fill.width / box.width) * 100), h: fill.height === box.height, labelX: label.x - box.x }
    })
  expect(geo).toEqual({ fill: 51, h: true, labelX: 8 })
})

test("slider field: Enter mở ô gõ, Enter lưu (làm tròn, giới hạn thang), Esc huỷ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const field = page.locator("[data-slot=slider-field]").first()
  const slider = field.getByRole("slider")
  await slider.focus()
  await page.keyboard.press("Enter")
  const input = field.getByRole("textbox", { name: "Độ mờ" })
  await expect(input).toBeFocused()
  await input.fill("42.6%")
  await page.keyboard.press("Enter")
  await expect(slider).toHaveAttribute("aria-valuenow", "43")
  await expect(field.locator("[data-slot=slider-field-value]")).toContainText("43")
  // Ô gõ biến mất thì focus về thanh kéo, đi tiếp bằng phím được ngay.
  await expect(slider).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", "44")
  await field.locator("[data-slot=slider-field-value]").click()
  await field.getByRole("textbox").fill("500")
  await page.keyboard.press("Enter")
  await expect(slider).toHaveAttribute("aria-valuenow", "100")
  await field.locator("[data-slot=slider-field-value]").click()
  await field.getByRole("textbox").fill("5")
  await page.keyboard.press("Escape")
  await expect(slider).toHaveAttribute("aria-valuenow", "100")
  await expect(slider).toBeFocused()
})
