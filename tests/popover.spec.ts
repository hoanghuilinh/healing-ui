import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Hành vi Popover: mở bằng bấm, tên và mô tả, focus vào khung, Esc đóng và trả focus, nút X và Huỷ đóng,
// rộng 320, mũi tên. Số đo: docs/mapping/popover.md.
const PAGE = "/docs/components/popover"

test("popover: mở, có tên, Esc đóng và trả focus về nút", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.locator("#basic ~ * button, section:has(#basic) button").filter({ hasText: "Chia sẻ" }).first()
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  const dialog = page.getByRole("dialog", { name: "Chia sẻ bản thiết kế" })
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate((el) => (el as HTMLElement).offsetWidth)).toBe(320)
  await expect(dialog).toHaveAccessibleDescription(/Người có link xem được/)
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("popover: nút X tên Close và nút Huỷ đóng khung", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.locator("section:has(#basic) button").filter({ hasText: "Chia sẻ" }).first()
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Chia sẻ bản thiết kế" })
  await settled(dialog)
  await dialog.getByRole("button", { name: "Close" }).click()
  await expect(dialog).toBeHidden()
  await trigger.click()
  await settled(dialog)
  await dialog.getByRole("button", { name: "Huỷ" }).click()
  await expect(dialog).toBeHidden()
})

test("popover: có ô nhập thì focus vào ô khi mở bằng phím", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.locator("section:has(#form) button").filter({ hasText: "Đổi tên" }).first()
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("textbox", { name: "Tên mới" })).toBeVisible()
  const inDialog = await page.evaluate(() => !!document.activeElement?.closest("[data-slot=popover-content]"))
  expect(inDialog).toBe(true)
})

test("popover: arrow hiện và nằm trên mép khung theo side", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await page.locator("section:has(#arrow) button").filter({ hasText: "side bottom" }).click()
  const dialog = page.getByRole("dialog")
  const arrow = dialog.locator("[data-slot=popover-arrow]")
  await expect(arrow).toHaveAttribute("data-side", "bottom")
  await settled(dialog)
  const a = (await arrow.boundingBox())!
  const d = (await dialog.boundingBox())!
  expect(Math.abs(a.y + a.height / 2 - d.y)).toBeLessThanOrEqual(1)
})
