import { expect, test } from "@playwright/test"

// File type icon, Payment method icon: số đo Figma, tên đọc, nhãn theo đuôi tệp.

test("file type icon: cỡ, nhãn, tên đọc, trang trí khi đứng cạnh tên tệp", async ({
  page,
}) => {
  await page.goto("/docs/components/file-type-icon")
  await page.waitForLoadState("networkidle")
  const pdf = page.getByRole("img", { name: "PDF", exact: true }).first()
  const box = (await pdf.boundingBox())!
  expect([box.width, box.height]).toEqual([40, 40])
  await expect(pdf).toHaveText("PDF")
  const sizes = await page
    .locator("[data-slot=file-type-icon][data-size=sm]")
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
  expect(new Set(sizes)).toEqual(new Set([32]))
  const row = page.getByRole("listitem").filter({ hasText: "Budget 2027.xlsx" })
  await expect(row.locator("[data-slot=file-type-icon]")).toHaveAttribute(
    "aria-hidden",
    "true"
  )
  await expect(row.locator("[data-slot=file-type-icon]")).toHaveText("XLSX")
})

test("payment method icon: cỡ 34 × 24, 46 × 32, logo riêng nằm trong thẻ", async ({
  page,
}) => {
  await page.goto("/docs/components/payment-method-icon")
  await page.waitForLoadState("networkidle")
  const size = async (name: string, i: number) => {
    const b = (await page
      .getByRole("img", { name, exact: true })
      .nth(i)
      .boundingBox())!
    return [b.width, b.height]
  }
  expect(await size("Card", 0)).toEqual([34, 24])
  expect(await size("Card", 1)).toEqual([46, 32])
  const wallet = page.getByRole("img", { name: "Sample wallet" }).first()
  const outer = (await wallet.boundingBox())!
  const inner = (await wallet.locator("svg").boundingBox())!
  expect(inner.height).toBeLessThanOrEqual(outer.height - 8)
  expect(inner.width).toBeGreaterThan(10)
})
