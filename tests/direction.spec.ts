import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Direction provider: trong vùng rtl, mũi tên trái đi tới tab kế tiếp, mũi tên phải giảm Slider.

test("direction provider: rtl đảo chiều phím mũi tên", async ({ page }) => {
  await page.goto("/docs/components/direction-provider")
  await ready(page)
  const demo = page.getByTestId("direction-demo")
  await expect(page.getByTestId("direction-readout")).toHaveText(
    "useDirection(): rtl"
  )

  await demo.getByRole("tab", { name: "Overview" }).focus()
  await page.keyboard.press("ArrowLeft")
  await expect(demo.getByRole("tab", { name: "Billing" })).toBeFocused()

  const slider = demo.getByRole("slider", { name: "Volume" })
  await slider.focus()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", "39")

  await page.getByRole("button", { name: "Switch to ltr" }).click()
  await expect(page.getByTestId("direction-readout")).toHaveText(
    "useDirection(): ltr"
  )
  await slider.focus()
  await page.keyboard.press("ArrowRight")
  await expect(slider).toHaveAttribute("aria-valuenow", "40")
})
