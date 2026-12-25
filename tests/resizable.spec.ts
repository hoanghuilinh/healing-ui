import { expect, test } from "@playwright/test"

// Resizable: separator đủ aria, phím đổi kích thước, Home End, Enter thu gọn và khôi phục, kéo chuột.
const PAGE = "/docs/components/resizable"

test("resizable: phím và kéo", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
  const handle = page.getByRole("separator", { name: "Đổi cao trình soạn" })
  await expect(handle).toHaveAttribute("aria-orientation", "horizontal")
  await handle.focus()
  await page.keyboard.press("ArrowUp")
  await expect(handle).toHaveAttribute("aria-valuenow", "55")
})

test("resizable Stable: đường 1 px ở px 12 của vùng 24, tay nắm 9 × 27 ở px 8; focus có vòng focus (Figma Resizable handle)", async ({ page }) => {
  await page.goto("/docs/components/resizable")
  await page.waitForLoadState("networkidle")
  const handle = page.locator("[data-slot=resizable-handle][aria-orientation=vertical]").first()
  const hb = (await handle.boundingBox())!
  const line = (await handle.locator("span").first().boundingBox())!
  expect(line.x - hb.x).toBe(12)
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

test("resizable: nội dung cao hơn vùng thì vùng nhận focus để cuộn bằng phím", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const handle = page.getByRole("separator", { name: "Đổi cao trình soạn" })
  const code = page.locator("[data-slot=resizable-panel]").filter({ hasText: "Trình soạn code" })
  await expect(code).not.toHaveAttribute("tabindex")
  await code.locator("> div").evaluate((el) => ((el as HTMLElement).style.height = "400px"))
  await expect(code).toHaveAttribute("tabindex", "0")
  await handle.focus()
  await page.keyboard.press("Shift+Tab")
  await expect(code).toBeFocused()
  await expect(code).toHaveCSS("outline-style", "solid")
})
