import { expect, test } from "@playwright/test"

test("Sidebar rail: số đo Figma Nav item (vertical), chọn mục", async ({ page }) => {
  await page.goto("/docs/components/sidebar")
  await page.waitForLoadState("networkidle")
  const full = page.getByRole("navigation", { name: "Rail nền trắng" })
  const home = full.getByRole("button", { name: "Trang chủ" })
  expect(Math.round((await home.boundingBox())!.height)).toBe(56)
  expect(await home.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  const inbox = full.getByRole("button", { name: "Hộp thư" })
  await inbox.click()
  await expect(inbox).toHaveAttribute("data-active", "")
  expect(await inbox.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")

  const gray = page.getByRole("navigation", { name: "Rail nền xám" })
  const item = gray.getByRole("button", { name: "Lịch" })
  expect(Math.round((await item.boundingBox())!.height)).toBe(60)
  const box = (await item.locator("[data-slot=sidebar-rail-icon]").boundingBox())!
  expect([box.width, box.height]).toEqual([40, 40])
})
