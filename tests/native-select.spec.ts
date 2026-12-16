import { expect, test } from "@playwright/test"

// Native select (docs/mapping/native-select.md): thẻ select thật có nhãn từ FieldLabel, cao như Select,
// chọn bằng selectOption, chữ gợi ý màu placeholder, lỗi qua Field invalid.

const PAGE = "/docs/components/native-select"

test("native select: nhãn, chọn, cỡ", async ({ page }) => {
  await page.goto(PAGE)
  const select = page.getByRole("combobox", { name: "Thành phố" }).first()
  await expect(select).toHaveValue("")
  const placeholder = await select.evaluate((el) => getComputedStyle(el).color)
  await select.selectOption("dn")
  await expect(select).toHaveValue("dn")
  const chosen = await select.evaluate((el) => getComputedStyle(el).color)
  expect(chosen).not.toBe(placeholder)

  const heights: Record<string, number> = { xs: 32, sm: 36, md: 40, lg: 44 }
  for (const [size, h] of Object.entries(heights)) {
    const box = (await page.getByRole("combobox", { name: `Thành phố, cỡ ${size}` }).boundingBox())!
    expect(box.height).toBe(h)
  }
})

test("native select: lỗi và disabled", async ({ page }) => {
  await page.goto(PAGE)
  const invalid = page.locator("select[aria-invalid=true]")
  await expect(invalid).toHaveCount(1)
  const ring = await invalid.evaluate((el) => getComputedStyle(el).boxShadow)
  expect(ring).not.toBe("none")
  await expect(page.getByRole("combobox", { name: "Đã khoá" })).toBeDisabled()
})
