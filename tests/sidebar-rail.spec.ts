import { expect, test } from "@playwright/test"

import { background, token } from "./colors"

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

  // Trỏ vào thì khung icon phải khác màu rail (trước đây trùng nhau nên không thấy đổi).
  const frame = item.locator("[data-slot=sidebar-rail-icon]")
  const rail = await gray.evaluate((el) => getComputedStyle(el).backgroundColor)
  await item.hover()
  await expect(frame).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await expect.poll(() => frame.evaluate((el) => el.getAnimations().length)).toBe(0)
  expect(await frame.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(rail)
})

for (const theme of ["light", "dark"] as const)
  test(`Sidebar rail (${theme}): trỏ vào mục đang chọn thì vẫn giữ nền đang chọn`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.goto("/docs/components/sidebar")
    await page.waitForLoadState("networkidle")
    const full = page.getByRole("navigation", { name: "Rail nền trắng" }).getByRole("button", { name: "Trang chủ" })
    const selected = await token(page, "--color-bg-tertiary")
    expect(await background(full)).toBe(selected)
    await full.hover()
    expect(await background(full)).toBe(selected)

    const home = page.getByRole("navigation", { name: "Rail nền xám" }).getByRole("button", { name: "Trang chủ" })
    const frame = home.locator("[data-slot=sidebar-rail-icon]")
    const raised = await token(page, "--color-bg-primary-alt")
    expect(await background(frame)).toBe(raised)
    await home.hover()
    expect(await background(frame)).toBe(raised)
  })
