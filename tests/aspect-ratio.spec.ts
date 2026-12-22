import { expect, test } from "@playwright/test"

// Aspect ratio (docs/mapping/aspect-ratio.md): sáu tỉ lệ Figma đúng chiều cao, bo 12, ảnh phủ kín, rounded none.

const PAGE = "/docs/components/aspect-ratio"

test("aspect ratio: tỉ lệ, bo góc, ảnh phủ kín", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const boxes = page.locator("[data-slot=aspect-ratio]")
  await expect(boxes).toHaveCount(8)
  const ratios = [2.39, 2, 16 / 9, 3 / 2, 2 / 3, 1]
  for (const [i, r] of ratios.entries()) {
    const b = (await boxes.nth(i).boundingBox())!
    expect(Math.abs(b.width / b.height - r)).toBeLessThan(0.02)
    const img = (await boxes.nth(i).locator("img").boundingBox())!
    expect(Math.round(img.width)).toBe(Math.round(b.width))
    expect(Math.round(img.height)).toBe(Math.round(b.height))
  }
  await expect(boxes.first()).toHaveCSS("border-radius", "12px")
  await expect(boxes.first()).toHaveCSS("overflow", "hidden")
  await expect(boxes.first().locator("img")).toHaveCSS("object-fit", "cover")
  await expect(boxes.nth(7)).toHaveCSS("border-radius", "0px")
})

test("aspect ratio: viền ảnh border-image phía ngoài như Figma, none thì bỏ", async ({ page }) => {
  await page.goto("/review/aspect-ratio")
  await page.waitForLoadState("networkidle")
  const box = page.locator("#ratios [data-slot=aspect-ratio]").first()
  const shadow = await box.evaluate((el) => getComputedStyle(el).boxShadow)
  // Viền 1 px phía ngoài (không inset), không chiếm chỗ: khung vẫn rộng 239, cao 100.
  expect(shadow).toContain("0px 0px 0px 1px")
  expect(shadow).not.toContain("inset")
  const b = (await box.boundingBox())!
  expect([b.width, Math.round(b.height)]).toEqual([239, 100])
})
