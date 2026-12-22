import { expect, test } from "@playwright/test"

// Hành vi Context menu (docs/mapping/context-menu.md): chuột phải mở tại con trỏ, khung như Menu, Shift+F10 mở bằng phím,
// Esc đóng; dòng md cao 36.

const PAGE = "/docs/components/context-menu"

test("context-menu: chuột phải mở menu tại con trỏ, dòng md cao 36, Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const area = page.locator('section[aria-labelledby="basic"] [data-slot=context-menu-trigger]')
  await area.scrollIntoViewIfNeeded()
  const box = (await area.boundingBox())!
  const x = Math.round(box.x + 40)
  const y = Math.round(box.y + 30)
  await page.mouse.click(x, y, { button: "right" })
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  // Base UI đặt menu sát điểm bấm (lệch vài px để dòng đầu nằm dưới con trỏ); chờ hết hiệu ứng mở rồi đo.
  await page.waitForTimeout(300)
  const m = (await menu.boundingBox())!
  expect(Math.abs(m.x - x)).toBeLessThanOrEqual(6)
  expect(Math.abs(m.y - y)).toBeLessThanOrEqual(6)
  expect(m.width).toBeGreaterThanOrEqual(216)
  const h = await page.getByRole("menuitem", { name: /Đổi tên/ }).evaluate((e) => e.getBoundingClientRect().height)
  expect(h).toBe(36)
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
})

test("context-menu: focus vùng rồi Shift+F10 mở; ↓ đi dòng; checkbox đổi aria-checked", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const area = page.locator('section[aria-labelledby="checkbox-radio"] [data-slot=context-menu-trigger]')
  await area.focus()
  await page.keyboard.press("Shift+F10")
  await expect(page.getByRole("menu")).toBeVisible()
  const ruler = page.getByRole("menuitemcheckbox", { name: "Thước" })
  await expect(ruler).toHaveAttribute("aria-checked", "false")
  await ruler.click()
  await expect(ruler).toHaveAttribute("aria-checked", "true")
  await expect(page.getByRole("menuitemradio", { name: "100%" })).toHaveAttribute("aria-checked", "true")
})

test("context menu mobile: rộng 250, lề ngang 16, dòng 44, icon 20, chữ Text sm", async ({ page }) => {
  await page.goto("/docs/components/context-menu")
  await page.waitForLoadState("networkidle")
  await page.getByText("Nhấn giữ (hoặc chuột phải) vào ảnh").click({ button: "right" })
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  await expect.poll(() => menu.evaluate((e) => Math.round(e.getBoundingClientRect().width))).toBe(250)
  await expect(menu).toHaveCSS("padding-left", "16px")
  await expect(menu).toHaveCSS("padding-top", "0px")
  const item = menu.getByRole("menuitem", { name: "Copy" })
  expect(Math.round(await item.evaluate((e) => e.getBoundingClientRect().height))).toBe(44)
  expect(await item.locator("svg").evaluate((e) => Math.round(e.getBoundingClientRect().width))).toBe(20)
  // Icon ở cuối dòng (iOS): mép phải icon cách mép khung 16.
  const [m, ic] = await Promise.all([menu.boundingBox(), item.locator("svg").boundingBox()])
  expect(Math.round(m!.x + m!.width - (ic!.x + ic!.width))).toBe(16)
})
