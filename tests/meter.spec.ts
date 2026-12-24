import { expect, test } from "@playwright/test"

// Hành vi Meter: role meter, aria-valuetext có tên vùng, khung theo size, nét theo size. Số đo: docs/mapping/meter.md.
const PAGE = "/docs/components/meter"

test("meter: role, aria-valuetext có vùng, khung 202 / 266 / 332", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const zones = page.locator("section[aria-labelledby=zones]").getByRole("meter")
  await expect(zones).toHaveCount(3)
  await expect(zones.nth(0)).toHaveAttribute("aria-valuetext", /Poor$/)
  await expect(zones.nth(1)).toHaveAttribute("aria-valuetext", /Fair$/)
  await expect(zones.nth(2)).toHaveAttribute("aria-valuetext", "82%, Good")
  await expect(zones.nth(2)).toHaveAccessibleName("Health")
  const sizes = page.locator("section[aria-labelledby=size]").getByRole("meter")
  const w = await sizes.evaluateAll((els) => els.map((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height]))
  expect(w).toEqual([
    [202, 108],
    [266, 150],
    [332, 192],
  ])
  const sw = await sizes.evaluateAll((els) => els.map((e) => e.querySelector("path")?.getAttribute("stroke-width")))
  expect(sw).toEqual(["12", "16", "20"])
  const custom = page.locator("section[aria-labelledby=custom]").getByRole("meter").first()
  await expect(custom).toHaveAttribute("aria-valuetext", "720, Good")
  await expect(custom).toHaveAttribute("aria-valuemax", "850")
})

test("meter: vạch giá trị đủ cỡ, viền trắng phía ngoài (Figma)", async ({ page }) => {
  await page.goto("/review/meter")
  await page.waitForLoadState("networkidle")
  const marker = page.locator("#zones [data-size=md] svg rect").last()
  await expect(marker).toHaveAttribute("width", "4")
  await expect(marker).toHaveAttribute("height", "24")
  const paint = await marker.evaluate((el) => getComputedStyle(el).paintOrder)
  expect(paint).toContain("stroke")
})

test.describe("trước khi trang chạy JavaScript", () => {
  test.use({ javaScriptEnabled: false })

  test("meter: tên đọc có sẵn trong HTML từ máy chủ", async ({ page }) => {
    await page.goto(PAGE)
    const meters = await page.getByRole("meter").all()
    expect(meters.length).toBeGreaterThan(5)
    for (const meter of meters) await expect(meter).toHaveAccessibleName(/\S/)
  })
})
