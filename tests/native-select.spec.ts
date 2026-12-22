import { expect, test } from "@playwright/test"

// Native select (docs/mapping/native-select.md): thẻ select thật có nhãn từ FieldLabel, cao như Select,
// chọn bằng selectOption, chữ gợi ý màu placeholder, lỗi qua Field invalid.

const PAGE = "/docs/components/native-select"

test("native select: nhãn, chọn, cỡ", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
  const invalid = page.locator("select[aria-invalid=true]")
  await expect(invalid).toHaveCount(1)
  const ring = await invalid.evaluate((el) => getComputedStyle(el).boxShadow)
  expect(ring).not.toBe("none")
  await expect(page.getByRole("combobox", { name: "Đã khoá" })).toBeDisabled()
})

test("native select: khung giống Select từng size", async ({ page }) => {
  await page.goto("/review/native-select")
  await page.waitForLoadState("networkidle")
  for (const size of ["xs", "sm", "md", "lg"]) {
    const row = page.locator(`#row-${size}`)
    const read = (sel: string) =>
      row.locator(sel).evaluate((e) => {
        const cs = getComputedStyle(e)
        const r = e.getBoundingClientRect()
        return { h: Math.round(r.height), radius: cs.borderTopLeftRadius, font: cs.fontSize, shadow: cs.boxShadow.length > 0 }
      })
    const a = await read("[data-slot=select-trigger]")
    const b = await read("[data-slot=native-select]")
    expect(b, size).toEqual(a)
    // Mũi tên cùng cỡ và cách mép phải như Select.
    const icon = async (sel: string) =>
      row.locator(sel).evaluate((e) => {
        const box = e.closest("[data-slot=native-select-wrapper],[data-slot=select-trigger]")!.getBoundingClientRect()
        // Select: icon nằm trong [data-slot=select-icon].
        const r = e.getBoundingClientRect()
        return [Math.round(r.width), Math.round(box.right - r.right)]
      })
    expect(await icon("[data-slot=native-select-icon]"), size).toEqual(await icon("[data-slot=select-icon] svg"))
  }
})
