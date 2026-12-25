import { readFileSync } from "node:fs"
import { expect, test } from "@playwright/test"

import { CHART_GUIDE } from "../src/lib/chart-docs"

// Trang /charts: mỗi mẫu vẽ được biểu đồ; loại nào trong bảng chọn cũng có mẫu; Xem mã mở hộp thoại có lệnh cài đúng
// với import của mẫu.

/** Hình của mẫu: SVG (Recharts, radar, sankey), hoặc HTML (heatmap, tracker, bar list, bullet, delta bar). */
const DRAWN =
  'figure svg, table svg, [data-mark], [role="meter"], [data-slot="bar-list"] li, [data-slot="delta-bar"]'

test("charts: mọi mẫu vẽ được và có tên", async ({ page }) => {
  await page.goto("/charts")
  await page.waitForLoadState("networkidle")
  const examples = page.locator("[data-chart]")
  await expect(examples).toHaveCount(34)
  for (const example of await examples.all()) {
    await expect(example.getByRole("heading", { level: 3 })).toHaveCount(1)
    const drawn = example.locator('[data-slot="chart-card"]').locator(DRAWN)
    const box = await drawn.first().boundingBox()
    expect(box?.width).toBeGreaterThan(0)
    expect(box?.height).toBeGreaterThan(0)
  }
})

test("charts: loại nào trong bảng chọn cũng có mẫu", async ({ page }) => {
  await page.goto("/charts")
  const slugs = await page
    .locator("[data-chart]")
    .evaluateAll((all) => all.map((el) => el.getAttribute("data-chart")))
  const code = slugs
    .map((slug) => readFileSync(`src/components/charts/${slug}.tsx`, "utf8"))
    .join("\n")
  for (const { title, charts } of CHART_GUIDE) {
    await expect(
      page.getByRole("heading", { level: 2, name: title })
    ).toHaveCount(1)
    // Trang Map chart gồm ba bản đồ: world-map-chart, vietnam-province-map-chart, vietnam-map-chart.
    for (const chart of Object.keys(charts))
      expect(code, chart).toMatch(new RegExp(`ui/(world-|vietnam-)?${chart}"`))
  }
})

test("charts: Xem mã có lệnh cài và mã, đóng thì trả focus", async ({
  page,
}) => {
  await page.goto("/charts")
  await page.waitForLoadState("networkidle")
  const button = page.getByRole("button", { name: "Xem mã: Spark: trong bảng" })
  await button.click()
  const dialog = page.getByRole("dialog", { name: "Spark: trong bảng" })
  await expect(dialog).toContainText(
    "shadcn@latest add @healing/chart-card @healing/spark-chart @healing/table"
  )
  await expect(dialog).toContainText("export function SparkTable()")
  await expect(dialog).not.toContainText("@/registry/")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(button).toBeFocused()
})

test.describe("chưa chạy script", () => {
  test.use({ javaScriptEnabled: false })

  // HTML dựng sẵn vẽ biểu đồ theo cỡ tạm 640 px: điện thoại chậm thấy trang này vài giây trước khi đo được khung.
  test("charts: hình thu vừa khung, trang không cuộn ngang", async ({
    page,
  }) => {
    await page.goto("/charts")
    await expect(page.locator(".recharts-wrapper").first()).toBeVisible()
    for (const width of [320, 375, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      const extra = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
      )
      expect(extra, `${width} px`).toBe(0)
    }
  })
})
