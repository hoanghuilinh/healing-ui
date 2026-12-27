import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Time slot: số đo Figma, radio, giờ kín, một ô chọn trên cả picker", async ({ page }) => {
  await page.goto("/docs/components/time-slot")
  await ready(page)
  const geo = (group: string, name: string) =>
    page
      .getByRole("radiogroup", { name: group })
      .getByRole("radio", { name })
      .evaluate((el) => {
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        return { h: r.height, minW: r.width >= 96, pl: cs.paddingLeft, r: cs.borderRadius, fw: cs.fontWeight }
      })
  expect(await geo("Size 2xs", "9:00 AM")).toEqual({ h: 28, minW: true, pl: "8px", r: "8px", fw: "500" })
  expect(await geo("Size xs", "9:00 AM")).toEqual({ h: 32, minW: true, pl: "10px", r: "8px", fw: "500" })
  await expect(page.getByRole("radiogroup", { name: "Size xs" }).getByRole("radio", { name: "10:00 AM (unavailable)" })).toBeDisabled()

  const fri = page.getByRole("radiogroup", { name: "Friday, October 9" })
  const thu = page.getByRole("radiogroup", { name: "Thursday, October 8" })
  await expect(fri.getByRole("radio", { name: "10:00 AM" })).toBeChecked()
  await thu.getByRole("radio", { name: "11:00 AM" }).click()
  await expect(thu.getByRole("radio", { name: "11:00 AM" })).toBeChecked()
  await expect(fri.getByRole("radio", { checked: true })).toHaveCount(0)
  await expect(page.getByTestId("slot-summary")).toContainText("thu 11:00 AM")

  // Mũi tên xuống chuyển và chọn ô kế, bỏ qua giờ kín.
  await thu.getByRole("radio", { name: "10:30 AM" }).click()
  await page.keyboard.press("ArrowDown")
  await expect(thu.getByRole("radio", { name: "11:00 AM" })).toBeChecked()
})
