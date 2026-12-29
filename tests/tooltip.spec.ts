import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Tooltip: focus hiện ngay, rê chuột chờ khoảng 500 ms, Esc ẩn, role tooltip, cao 32 px một dòng,
// có mô tả rộng 320, icon button tự có tooltip từ accessibleLabel, chip phím tắt. Số đo: docs/mapping/tooltip.md.
const PAGE = "/docs/components/tooltip"

test("tooltip: focus bằng Tab hiện ngay, Esc ẩn, cao 32", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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
  await page.clock.install()
  await page.goto(PAGE)
  await ready(page)
  // Đồng hồ của trang do bài này điều khiển: máy chậm hay đứng hình cũng không làm tooltip hiện sớm, hiện muộn.
  await page.clock.pauseAt(Date.now() + 60_000)
  const trigger = page.locator("section:has(#basic) button").filter({ hasText: "Xuất bản" }).first()
  await trigger.hover()
  await page.clock.runFor(450)
  await expect(page.getByRole("tooltip")).toHaveCount(0)
  await page.clock.runFor(100)
  await expect(page.getByRole("tooltip")).toBeVisible()
})

test("tooltip: icon button tự có tooltip, tên đọc vẫn là aria-label", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const btn = page.locator("section:has(#icon-button)").getByRole("button", { name: "Cài đặt" })
  await btn.hover()
  await expect(page.getByRole("tooltip")).toHaveText("Cài đặt")
})

test("tooltip: có mô tả thì rộng 320; phím tắt có chip", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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

test("tooltip: Help icon 20 (vùng bấm 24), rê chuột hay Enter đều mở lời giải thích; Toggletip chỉ mở khi bấm", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const help = page.getByRole("button", { name: "Trợ giúp: Mã số thuế" })
  const box = await help.boundingBox()
  expect(box?.width).toBe(20)
  expect(box?.height).toBe(20)
  const hit = await help.evaluate((el) => {
    const a = getComputedStyle(el, "::after")
    return [a.position, a.top]
  })
  expect(hit).toEqual(["absolute", "-2px"])
  expect(await help.evaluate((el) => el.querySelector("svg")?.getBoundingClientRect().width)).toBe(16)
  const tip = page.getByRole("dialog", { name: "Mã số thuế" })
  await help.hover()
  await expect(tip).toContainText("10 hoặc 13 chữ số")
  await page.mouse.move(0, 0)
  await expect(tip).toHaveCount(0)
  await help.focus()
  await page.keyboard.press("Enter")
  await expect(tip).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tip).toHaveCount(0)
  await expect(help).toBeFocused()

  const toggle = page.getByRole("button", { name: "Trợ giúp: Hạn mức chuyển khoản" })
  const dialog = page.getByRole("dialog", { name: "Hạn mức chuyển khoản" })
  await toggle.hover()
  await page.waitForTimeout(600)
  await expect(dialog).toHaveCount(0)
  await toggle.click()
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("link", { name: "Xem biểu phí" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(toggle).toBeFocused()
})
