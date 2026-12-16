import { expect, test } from "@playwright/test"

// Hành vi Tooltip: focus hiện ngay, rê chuột chờ khoảng 500 ms, Esc ẩn, role tooltip, cao 32 px một dòng,
// có mô tả rộng 320, icon button tự có tooltip từ accessibleLabel, chip phím tắt. Số đo: docs/mapping/tooltip.md.
const PAGE = "/docs/components/tooltip"

test("tooltip: focus bằng Tab hiện ngay, Esc ẩn, cao 32", async ({ page }) => {
  await page.goto(PAGE)
  const trigger = page.locator("section:has(#basic) button").filter({ hasText: "Xuất bản" }).first()
  await trigger.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  const tip = page.getByRole("tooltip")
  await expect(tip).toBeVisible()
  await expect(tip).toHaveText("Xuất bản phiên bản mới")
  expect(await tip.evaluate((el) => (el as HTMLElement).offsetHeight)).toBe(32)
  await page.keyboard.press("Escape")
  await expect(tip).toBeHidden()
})

test("tooltip: rê chuột chờ khoảng 500 ms rồi mới hiện", async ({ page }) => {
  await page.goto(PAGE)
  const trigger = page.locator("section:has(#basic) button").filter({ hasText: "Xuất bản" }).first()
  await trigger.hover()
  await page.waitForTimeout(250)
  await expect(page.getByRole("tooltip")).toHaveCount(0)
  await expect(page.getByRole("tooltip")).toBeVisible({ timeout: 1500 })
})

test("tooltip: icon button tự có tooltip, tên đọc vẫn là aria-label", async ({ page }) => {
  await page.goto(PAGE)
  const btn = page.locator("section:has(#icon-button)").getByRole("button", { name: "Cài đặt" })
  await btn.hover()
  await expect(page.getByRole("tooltip")).toHaveText("Cài đặt")
})

test("tooltip: có mô tả thì rộng 320; phím tắt có chip", async ({ page }) => {
  await page.goto(PAGE)
  await page.locator("section:has(#description) button").filter({ hasText: "Đồng bộ" }).first().hover()
  const tip = page.getByRole("tooltip")
  await expect(tip).toContainText("Tải bản mới nhất")
  expect(await tip.evaluate((el) => (el as HTMLElement).offsetWidth)).toBe(320)
  await page.mouse.move(0, 0)
  await expect(tip).toBeHidden()
  await page.locator("section:has(#shortcut)").getByRole("button", { name: "Sao chép" }).hover()
  await expect(page.locator("[data-slot=tooltip-shortcut]")).toBeVisible()
  expect(await page.locator("[data-slot=tooltip-shortcut]").evaluate((el) => (el as HTMLElement).offsetHeight)).toBe(18)
})
