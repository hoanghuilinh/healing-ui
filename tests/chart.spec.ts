import { expect, test, type Page } from "@playwright/test"

// Chart: số đo Figma, tooltip chuột và bàn phím, chú thích bật tắt, mốc trục tròn, khung hẹp, trạng thái Chart card.

const open = async (page: Page, width: number) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto("/docs/components/chart")
  await page.waitForLoadState("networkidle")
  await expect(
    page.locator('[data-slot="area-chart"] .recharts-area-curve').first()
  ).toBeAttached()
}
const ticks = (chart: ReturnType<Page["locator"]>, axis: "x" | "y") =>
  chart.locator(`.recharts-${axis}Axis-tick-labels text`).allTextContents()

test("chart: khung, trục và bảng dữ liệu", async ({ page }) => {
  await open(page, 1440)
  const area = page.locator('[data-slot="area-chart"]').first()
  await expect(area.locator('[data-slot="chart-container"]')).toHaveCSS(
    "height",
    "262px"
  )
  expect(await ticks(area, "y")).toEqual([
    "0",
    "1,000",
    "2,000",
    "3,000",
    "4,000",
  ])
  expect(await ticks(area, "x")).toHaveLength(12)
  await expect(area.locator(".recharts-area-curve").first()).toHaveAttribute(
    "stroke",
    "var(--color-chart-1)"
  )
  await expect(area.locator(".recharts-area-curve").first()).toHaveAttribute(
    "stroke-width",
    "2"
  )
  await expect(area.getByRole("row")).toHaveCount(13)
  await expect(
    area.getByRole("row", { name: "Aug 2,903 2,012 1,700" })
  ).toBeAttached()

  // Hai trục cùng số mốc nên trùng đường lưới.
  const combo = page.locator('[data-slot="combo-chart"]')
  expect(await ticks(combo, "y")).toEqual([
    "0",
    "1,000",
    "2,000",
    "3,000",
    "4,000",
    "0%",
    "6%",
    "12%",
    "18%",
    "24%",
  ])
  // Cột nằm ngang: trục đủ tròn mà không thừa.
  const bars = page.locator('[data-slot="bar-chart"]').nth(3)
  expect(await ticks(bars, "x")).toEqual([
    "0",
    "500",
    "1,000",
    "1,500",
    "2,000",
    "2,500",
  ])
})

test("chart: tooltip bằng chuột và bàn phím", async ({ page }) => {
  await open(page, 1440)
  const marks = page.locator('[data-slot="line-chart"]').nth(1)
  await marks.scrollIntoViewIfNeeded()
  const box = await marks.locator('[data-slot="chart-container"]').boundingBox()
  await page.mouse.move(box!.x + box!.width * 0.4, box!.y + 100)
  const tip = marks.locator('[data-slot="chart-tooltip"]')
  await expect(tip).toBeVisible()
  // Kỳ so sánh ghi tên hiển thị, không lộ khoá dữ liệu.
  await expect(tip).toContainText("Last year")
  await expect(tip).not.toContainText("previous")
  await page.mouse.move(0, 0)

  const line = page.locator('[data-slot="line-chart"]').first()
  const svg = line.getByRole("application", { name: /Website visits/ })
  await svg.focus()
  await expect(async () => {
    await page.keyboard.press("ArrowRight")
    await expect(line.locator('[data-slot="chart-tooltip"]')).toBeVisible({
      timeout: 500,
    })
  }).toPass()
  await expect(line.locator('[data-slot="chart-tooltip"]')).toContainText(
    "Organic"
  )
  await page.keyboard.press("Escape")
})

test("chart: chú thích bật tắt chuỗi, giữ màu và giữ lại một chuỗi", async ({
  page,
}) => {
  await open(page, 1440)
  const line = page.locator('[data-slot="line-chart"]').first()
  const curves = line.locator(".recharts-line-curve")
  await expect(curves).toHaveCount(3)
  const organic = line.getByRole("button", { name: "Organic" })
  const paid = line.getByRole("button", { name: "Paid" })
  const referral = line.getByRole("button", { name: "Referral" })
  await organic.click()
  await expect(organic).toHaveAttribute("aria-pressed", "false")
  await expect(curves).toHaveCount(2)
  await expect(curves.first()).toHaveAttribute("stroke", "var(--color-chart-2)")
  await paid.click()
  await expect(curves).toHaveCount(1)
  await referral.click()
  await expect(referral).toHaveAttribute("aria-pressed", "true")
  await expect(curves).toHaveCount(1)
  await organic.click()
  await expect(curves).toHaveCount(2)
})

test("chart: donut, spark và chart card", async ({ page }) => {
  await open(page, 1440)
  const donut = page.locator('[data-slot="donut-chart"]').first()
  await expect(donut.locator('[data-slot="chart-container"]')).toHaveCSS(
    "height",
    "200px"
  )
  await expect(donut.locator(".recharts-pie-sector")).toHaveCount(5)
  await expect(
    donut.getByRole("row", { name: "Mobile web 310 31%" })
  ).toBeAttached()

  const spark = page.getByRole("img", { name: "Up over 7 days" }).first()
  await expect(spark).toHaveCSS("width", "80px")
  await expect(spark).toHaveCSS("height", "32px")

  const cards = page.locator('[data-slot="chart-card"]')
  const visits = page.getByRole("region", { name: "Website visits" })
  await expect(visits).toContainText("84,502")
  await visits.getByRole("radio", { name: "3 months" }).click()
  await expect(visits.getByRole("row")).toHaveCount(4)

  const orders = cards.nth(1)
  await expect(orders).toContainText("Couldn’t load data")
  const before = (await orders.boundingBox())!.height
  await orders.getByRole("button", { name: "Try again" }).click()
  await expect(orders).toHaveAttribute("aria-busy", "true")
  expect((await orders.boundingBox())!.height).toBe(before)
  await expect(orders.locator('[data-slot="bar-chart"]')).toBeVisible()
  expect(
    Math.abs((await orders.boundingBox())!.height - before)
  ).toBeLessThanOrEqual(1)
})

test("chart: khung hẹp", async ({ page }) => {
  await open(page, 375)
  const area = page.locator('[data-slot="area-chart"]').first()
  await expect(area.locator('[data-slot="chart-container"]')).toHaveCSS(
    "height",
    "222px"
  )
  expect(await ticks(area, "x")).toEqual(["Jan", "Dec"])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true)
})
