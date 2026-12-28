import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Color swatch group: số đo Figma, radio có tên màu, mũi tên chọn, lỗi", async ({ page }) => {
  await page.goto("/docs/components/color-swatch-group")
  await ready(page)
  const size = async (name: string) => {
    const group = page.getByRole("radiogroup", { name })
    const a = (await group.getByRole("radio", { name: "Gray" }).boundingBox())!
    const b = (await group.getByRole("radio", { name: "Red" }).boundingBox())!
    return { w: a.width, gap: Math.round(b.x - a.x - a.width) }
  }
  expect(await size("Size sm")).toEqual({ w: 20, gap: 8 })
  expect(await size("Size md")).toEqual({ w: 24, gap: 8 })
  expect(await size("Size lg")).toEqual({ w: 28, gap: 8 })

  const group = page.getByRole("radiogroup", { name: "Màu nhãn" })
  await expect(group.getByRole("radio", { name: "Blue" })).toBeChecked()
  await group.getByRole("radio", { name: "Blue" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(group.getByRole("radio", { name: "Violet" })).toBeChecked()
  await expect(page.getByText("Đã chọn: Violet")).toBeVisible()
  const ring = await group.getByRole("radio", { name: "Violet" }).evaluate((el) => getComputedStyle(el).boxShadow)
  expect(ring).toContain(" 0px 0px 0px 6px")

  const bad = page.getByRole("radiogroup", { name: "Màu sự kiện" })
  await expect(bad).toHaveAttribute("aria-invalid", "true")
  await expect(bad).toHaveAccessibleDescription("Chọn một màu cho sự kiện.")
})
