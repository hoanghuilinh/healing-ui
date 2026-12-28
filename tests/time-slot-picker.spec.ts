import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Time slot picker: cột ngày ở desktop (cột 160 ở 848, khe 12), một lựa chọn trên cả picker, dải tuần ở mobile.

test("time slot picker: desktop cột ngày, một lựa chọn", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto("/docs/components/time-slot-picker")
  await ready(page)
  const picker = page.locator('[data-slot="time-slot-picker"]').first()
  const groups = picker.getByRole("radiogroup")
  await expect(groups).toHaveCount(5)
  await expect(groups.first()).toHaveAccessibleName(/Thursday, October 8/)
  const fri = picker.getByRole("radiogroup", { name: /Friday, October 9/ })
  await expect(fri.getByRole("radio", { name: "10:00 AM" })).toBeChecked()
  await expect(
    picker.getByRole("radio", { name: "9:30 AM (unavailable)" }).first()
  ).toBeDisabled()
  await expect(fri.getByRole("radio").first()).toHaveCSS("height", "32px")

  const mon = picker.getByRole("radiogroup", { name: /Monday, October 12/ })
  await expect(async () => {
    await mon.getByRole("radio", { name: "9:30 AM" }).click()
    await expect(mon.getByRole("radio", { name: "9:30 AM" })).toBeChecked({
      timeout: 1000,
    })
  }).toPass()
  await expect(picker.getByRole("radio", { checked: true })).toHaveCount(1)
  await expect(page.getByText("Selected: Monday, October 12")).toBeVisible()
})

test("time slot picker: mobile dải tuần và buổi", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto("/docs/components/time-slot-picker")
  await ready(page)
  const picker = page.locator('[data-slot="time-slot-picker"]').nth(1)
  const fri = picker.getByRole("button", { name: /Friday, October 9/ })
  await expect(
    picker.getByRole("button", { name: /Thursday, October 8, slots available/ })
  ).toHaveAttribute("aria-current", "date")
  await expect(async () => {
    await fri.click()
    await expect(fri).toHaveAttribute("aria-pressed", "true", {
      timeout: 1000,
    })
  }).toPass()
  await expect(
    picker.getByRole("radiogroup", { name: "Morning" })
  ).toBeVisible()
  await expect(
    picker.getByRole("radiogroup", { name: "Afternoon" })
  ).toBeVisible()
  await expect(
    picker.getByRole("radiogroup", { name: "Evening" })
  ).toBeVisible()
  await expect(
    picker.getByRole("button", { name: /Saturday, October 10$/ })
  ).toBeVisible()
  const box = await picker.boundingBox()
  expect(box!.width).toBeLessThanOrEqual(343)
})

test("time slot picker: đặt trong cột hẹp trên màn rộng thì dùng dải tuần", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 900 })
  await page.goto("/review/narrow-calendar")
  await ready(page)
  const picker = page.getByRole("group", { name: "Visit" })
  await expect(picker.getByRole("radiogroup")).toHaveCount(3)
  await expect(
    picker.getByRole("radiogroup", { name: "Morning" })
  ).toBeVisible()
  await picker.getByRole("button", { name: /Friday, October 9/ }).click()
  await picker.getByRole("radio", { name: "2:00 PM" }).click()
  await expect(picker.getByRole("radio", { checked: true })).toHaveCount(1)
})
