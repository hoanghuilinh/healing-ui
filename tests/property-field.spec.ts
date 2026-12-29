import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

test("Property field: số đo Figma, tên nút gồm nhãn và giá trị, mở menu", async ({ page }) => {
  await page.goto("/docs/components/property-field")
  await ready(page)
  const panel = page.getByRole("region", { name: "Thuộc tính task" })
  const status = panel.getByRole("button", { name: "Status In progress" })
  const geo = await status.evaluate((el) => {
    const row = el.closest("[data-slot=property-field]")!
    const label = row.querySelector("[data-slot=property-field-label]")!.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return { labelW: label.width, gap: Math.round(el.getBoundingClientRect().left - label.right), h: el.getBoundingClientRect().height, pad: cs.padding, r: cs.borderRadius }
  })
  expect(geo).toEqual({ labelW: 128, gap: 8, h: 40, pad: "4px 12px", r: "8px" })

  await status.click()
  await expect(status).toHaveAttribute("aria-expanded", "true")
  await clickItem(page.getByRole("menuitemradio", { name: "Done" }))
  await expect(panel.getByRole("button", { name: "Status Done" })).toBeVisible()

  await page.mouse.move(0, 0)
  const priority = panel.getByRole("button", { name: "Priority Empty" })
  await expect(priority.locator("svg")).toBeHidden()
  await priority.hover()
  await expect(priority.locator("svg")).toBeVisible()
  await priority.click()
  await clickItem(page.getByRole("menuitemradio", { name: "Cao" }))
  await expect(panel.getByRole("button", { name: "Priority Cao" })).toBeVisible()

  await expect(panel.getByRole("button", { name: "Add assignee" })).toBeVisible()
  await expect(panel.getByRole("textbox", { name: "Due date" })).toHaveValue("20/12/2026")
  // Tag xuống dòng khi hẹp, ô giãn cao.
  await page.setViewportSize({ width: 360, height: 800 })
  const labels = panel.getByRole("button", { name: /^Labels/ })
  expect((await labels.boundingBox())!.height).toBeGreaterThan(40)
})
