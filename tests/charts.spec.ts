import { expect, test } from "@playwright/test"

// Trang /charts: mỗi mẫu vẽ được biểu đồ, có bảng số liệu ẩn; Xem mã mở hộp thoại có lệnh cài đúng với import của mẫu.

test("charts: mọi mẫu vẽ được và có tên", async ({ page }) => {
  await page.goto("/charts")
  await page.waitForLoadState("networkidle")
  const examples = page.locator("[data-chart]")
  await expect(examples).toHaveCount(14)
  for (const example of await examples.all()) {
    await expect(
      example.locator("svg:not([aria-hidden]), figure svg, table svg").first()
    ).toBeAttached()
    await expect(example.getByRole("heading", { level: 3 })).toHaveCount(1)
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
