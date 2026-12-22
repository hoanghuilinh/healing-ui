import { expect, test } from "@playwright/test"

import { hydrated } from "./hydrated"

// Resizable: separator đủ aria, phím đổi kích thước, Home End, Enter thu gọn và khôi phục, kéo chuột.
const PAGE = "/docs/components/resizable"

test("resizable: phím và kéo", async ({ page }) => {
  await page.goto(PAGE)
  const handle = page.getByRole("separator", { name: "Đổi rộng danh sách" })
  await expect(handle).toHaveAttribute("aria-valuenow", "35")
  await expect(handle).toHaveAttribute("aria-orientation", "vertical")
  const controls = await handle.getAttribute("aria-controls")
  const panel = page.locator(`[id="${controls}"]`)
  await expect(panel).toContainText("Danh sách")
  expect((await handle.boundingBox())?.width).toBe(24)
  await handle.focus()
  await page.keyboard.press("ArrowRight")
  await expect(handle).toHaveAttribute("aria-valuenow", "40")
  await page.keyboard.press("Home")
  await expect(handle).toHaveAttribute("aria-valuenow", "20")
  await page.keyboard.press("End")
  await expect(handle).toHaveAttribute("aria-valuenow", "70")
  await page.keyboard.press("Enter")
  await expect(handle).toHaveAttribute("aria-valuenow", "0")
  await page.keyboard.press("Enter")
  await expect(handle).toHaveAttribute("aria-valuenow", "70")
  // Kéo sang trái 10% chiều rộng nhóm.
  const group = await page.locator("[data-slot=resizable-panel-group]").first().boundingBox()
  const box = await handle.boundingBox()
  if (!group || !box) throw new Error("không đo được")
  await page.mouse.move(box.x + 12, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + 12 - group.width * 0.1, box.y + box.height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(handle).toHaveAttribute("aria-valuenow", "60")
})

test("resizable: dọc", async ({ page }) => {
  await page.goto(PAGE)
  const handle = page.getByRole("separator", { name: "Đổi cao trình soạn" })
  await expect(handle).toHaveAttribute("aria-orientation", "horizontal")
  await handle.focus()
  await page.keyboard.press("ArrowUp")
  await expect(handle).toHaveAttribute("aria-valuenow", "55")
})

test("resizable Stable: đường 1 px ở px 12 của vùng 24, tay nắm 9 × 27 ở px 8; focus có vòng focus (Figma Resizable handle)", async ({ page }) => {
  await page.goto("/docs/components/resizable")
  const handle = page.locator("[data-slot=resizable-handle][aria-orientation=vertical]").first()
  // Kích thước khung chốt sau hydrate: đo khi vị trí đã đứng yên.
  await hydrated(handle)
  await expect
    .poll(async () => (await handle.locator("span").first().boundingBox())!.x - (await handle.boundingBox())!.x)
    .toBe(12)
  const hb = (await handle.boundingBox())!
  const line = (await handle.locator("span").first().boundingBox())!
  expect(line.width).toBe(1)
  const grip = handle.locator("span").nth(1)
  const gb = (await grip.boundingBox())!
  expect([gb.x - hb.x, gb.width, gb.height]).toEqual([8, 9, 27])
  await handle.focus()
  await page.keyboard.press("ArrowRight")
  await expect(grip).not.toHaveCSS("box-shadow", "none")
  // Phím vừa dời tay nắm: đo lại vùng 24.
  const hb2 = (await handle.boundingBox())!
  const l2 = (await handle.locator("span").first().boundingBox())!
  expect([l2.x - hb2.x, l2.width]).toEqual([11, 2])
})
