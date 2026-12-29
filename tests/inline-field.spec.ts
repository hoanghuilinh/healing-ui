import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

test("Inline field: số đo Figma, nhãn thật, số, chọn, màu", async ({ page }) => {
  await page.goto("/docs/components/inline-field")
  await ready(page)
  const frame = (name: string) =>
    page.getByRole("textbox", { name }).evaluate((el) => {
      const f = el.closest("[data-slot=inline-field]")!
      const cs = getComputedStyle(f)
      const label = f.querySelector("label")!.getBoundingClientRect()
      return { h: f.getBoundingClientRect().height, pl: cs.paddingLeft, r: cs.borderRadius, labelLeft: Math.round(label.left - f.getBoundingClientRect().left), align: getComputedStyle(el).textAlign }
    })
  expect(await frame("Size xs")).toEqual({ h: 32, pl: "8px", r: "8px", labelLeft: 8, align: "end" })
  expect(await frame("Size sm")).toEqual({ h: 36, pl: "12px", r: "8px", labelLeft: 12, align: "end" })
  expect(await frame("Size md")).toEqual({ h: 40, pl: "12px", r: "8px", labelLeft: 12, align: "end" })

  const panel = page.getByRole("region", { name: "Thuộc tính lớp" })
  const opacity = panel.getByRole("textbox", { name: "Opacity" })
  await expect(opacity).toHaveValue("100")
  await expect(panel.getByRole("button", { name: "Increase" }).nth(2)).toBeDisabled()
  await panel.getByRole("button", { name: "Decrease" }).nth(2).click()
  await expect(opacity).toHaveValue("90")
  const btn = await panel.getByRole("button", { name: "Decrease" }).first().boundingBox()
  expect(btn?.width).toBe(20)

  const font = panel.getByRole("combobox", { name: "Font Inter" })
  await font.click()
  await clickItem(page.getByRole("option", { name: "Roboto" }))
  await expect(panel.getByRole("combobox", { name: "Font Roboto" })).toBeVisible()

  const fill = panel.getByRole("button", { name: "Fill #2970FF" })
  await fill.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")

  // Bấm khoảng trống trong ô đưa focus vào ô giá trị; focus-within có viền brand.
  const name = panel.getByRole("textbox", { name: "Tên" })
  const f = name.locator("xpath=ancestor::*[@data-slot='inline-field']")
  const box = (await f.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + 2)
  await expect(name).toBeFocused()
  expect(await f.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("inset")

  await expect(page.getByRole("textbox", { name: "Radius" })).toBeDisabled()
})
