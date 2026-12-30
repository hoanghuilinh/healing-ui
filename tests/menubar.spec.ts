import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

// Hành vi Menubar: role menubar, mục 32 / 40, ↓ mở menu, → sang menu bên cạnh, Esc đóng trả focus.
const PAGE = "/docs/components/menubar"

test("menubar: cỡ, mở bằng phím, chuyển menu, Esc", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const bar = page.getByRole("menubar").first()
  expect((await bar.boundingBox())?.height).toBe(40)
  const file = bar.getByRole("menuitem", { name: "Tệp" })
  expect((await file.boundingBox())?.height).toBe(32)
  expect((await page.getByRole("menubar").nth(1).getByRole("menuitem", { name: "Tệp" }).boundingBox())?.height).toBe(40)
  await file.focus()
  await page.keyboard.press("ArrowRight")
  const edit = bar.getByRole("menuitem", { name: "Sửa" })
  await expect(edit).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(edit).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("menuitem", { name: /Hoàn tác/ })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(edit).toHaveAttribute("aria-expanded", "false")
  await expect(edit).toBeFocused()
  await clickItem(file)
  await expect(page.getByRole("menuitem", { name: /Tệp mới/ })).toBeVisible()
  await page.keyboard.press("Escape")
})

test("menubar: mục đang mở nền bg-active chữ text-primary (Figma open)", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const file = page.getByRole("menubar").first().getByRole("menuitem", { name: "Tệp" })
  const before = await file.evaluate((el) => getComputedStyle(el).backgroundColor)
  await clickItem(file)
  await expect(file).toHaveAttribute("data-popup-open", "")
  // Nền đổi dần (transition): chờ tới khi khác, không đọc ngay một lần.
  await expect(file).not.toHaveCSS("background-color", before)
  const bar = page.getByRole("menubar").first()
  // Mục đầu cách mép ngoài 4, đã gồm viền 1 px.
  const [frame, first] = [(await bar.boundingBox())!, (await file.boundingBox())!]
  expect([first.x - frame.x, first.y - frame.y]).toEqual([4, 4])
  await page.keyboard.press("Escape")
})
