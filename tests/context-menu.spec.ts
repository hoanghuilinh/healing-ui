import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Hành vi Context menu (docs/mapping/context-menu.md): chuột phải mở tại con trỏ, khung như Menu, Shift+F10 mở bằng phím,
// Esc đóng; dòng md cao 36.

const PAGE = "/docs/components/context-menu"

test("context-menu: chuột phải mở menu tại con trỏ, dòng md cao 36, Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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

const checkboxes = (page: Page) =>
  page.locator('section[aria-labelledby="checkbox-radio"] [data-slot=context-menu-trigger]')

// Phím bấm từ Playwright tới thẳng trang; chỉ Chrome mới đổi Shift+F10 thành lệnh mở menu ở đường đó.
test("context-menu: focus vùng rồi Shift+F10 mở", { tag: "@chromium" }, async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await checkboxes(page).focus()
  await page.keyboard.press("Shift+F10")
  await expect(page.getByRole("menu")).toBeVisible()
})

test("context-menu: checkbox đổi aria-checked", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await checkboxes(page).click({ button: "right" })
  const ruler = page.getByRole("menuitemcheckbox", { name: "Thước" })
  await expect(ruler).toHaveAttribute("aria-checked", "false")
  await ruler.click()
  await expect(ruler).toHaveAttribute("aria-checked", "true")
  await expect(page.getByRole("menuitemradio", { name: "100%" })).toHaveAttribute("aria-checked", "true")
})

test("context menu mobile: rộng 250, lề ngang 16, dòng 44, icon 20, chữ Text sm", async ({ page }) => {
  await page.goto("/docs/components/context-menu")
  await ready(page)
  await page.getByText("Nhấn giữ (hoặc chuột phải) vào ảnh", { exact: true }).click({ button: "right" })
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

const preview = (page: Page, nth: number) =>
  page.locator('section[aria-labelledby="preview"] [data-slot=context-menu-trigger]').nth(nth)

/** Khung thẻ và khung menu, làm tròn px. */
async function frames(page: Page) {
  const menu = page.getByRole("menu")
  await settled(menu)
  const box = async (css: string) => {
    const b = (await page.locator(css).boundingBox())!
    return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
  }
  return { card: await box("[data-slot=context-menu-preview]"), menu: await box("[data-slot=context-menu-content]") }
}

test("context menu có thẻ xem trước: thẻ 250 × 160 trên menu cách 8, trang phía sau có lớp phủ; Esc trả focus", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto(PAGE)
  await ready(page)
  await preview(page, 0).click({ button: "right" })
  const { card, menu } = await frames(page)
  // Figma Mobile context menu 18266:338.
  expect([card.w, card.h]).toEqual([250, 160])
  expect([menu.x, menu.w, menu.y - card.y - card.h]).toEqual([card.x, 250, 8])
  const overlay = page.locator("[data-slot=context-menu-overlay]")
  await expect(overlay).toHaveCSS("opacity", "1")
  expect(await overlay.evaluate((e) => [e.clientWidth, e.clientHeight])).toEqual([1280, 720])
  // Thẻ chỉ để nhìn: không nằm trong menu, trình đọc màn hình bỏ qua.
  await expect(page.locator("[data-slot=context-menu-preview]")).toHaveAttribute("aria-hidden", "true")
  await expect(page.getByRole("menuitem")).toHaveCount(4)

  // Mở bằng chuột: rê qua các dòng chỉ đổi nền, không hiện viền focus của bàn phím.
  for (const name of ["Chia sẻ", "Tải về"]) {
    const item = page.getByRole("menuitem", { name })
    await item.hover()
    await expect(item).toHaveAttribute("data-highlighted", "")
    expect(await item.evaluate((e) => e.matches(":focus-visible"))).toBe(false)
  }

  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(overlay).toHaveCount(0)
  await expect(preview(page, 0)).toBeFocused()

  // Màn thấp (điện thoại nằm ngang): thẻ co lại nhường chỗ, cả thẻ và menu nằm trọn trong màn.
  await page.setViewportSize({ width: 568, height: 320 })
  await preview(page, 0).click({ button: "right" })
  const low = await frames(page)
  expect(low.card.y).toBeGreaterThanOrEqual(8)
  expect(low.menu.y + low.menu.h).toBeLessThanOrEqual(312)
  expect(low.card.h).toBeGreaterThanOrEqual(80)
  expect(low.card.h).toBeLessThan(160)
  expect(low.menu.h).toBe(menu.h)
})

test("context menu nền kính: chữ vẫn đủ 4,5:1 khi phía sau là ảnh đen hoặc trắng", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: theme })
    await preview(page, 1).click({ button: "right" })
    const menu = page.getByRole("menu")
    await settled(menu)
    await expect(menu).toHaveCSS("backdrop-filter", "blur(12px)")
    const worst = await menu.evaluate((root) => {
      const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!
      /** Màu CSS đặt lên một nền đặc, đọc lại bằng canvas nên dùng được cho mọi cách viết màu. */
      const over = (color: string, back: string) => {
        ctx.fillStyle = back
        ctx.fillRect(0, 0, 1, 1)
        ctx.fillStyle = color
        ctx.fillRect(0, 0, 1, 1)
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
        return `rgb(${r}, ${g}, ${b})`
      }
      const lum = (rgb: string) => {
        const [r, g, b] = rgb.match(/\d+/g)!.map((v) => {
          const c = Number(v) / 255
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const glass = getComputedStyle(root).backgroundColor
      return [...root.querySelectorAll("[role=menuitem]")].flatMap((item) =>
        ["black", "white"].map((photo) => {
          const back = over(glass, photo)
          const [a, b] = [lum(back), lum(over(getComputedStyle(item).color, back))].sort((x, y) => y - x)
          return { item: item.textContent, photo, ratio: (a + 0.05) / (b + 0.05) }
        })
      )
    })
    expect(worst).toHaveLength(8)
    expect(worst.filter((w) => w.ratio < 4.5), theme).toEqual([])
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)
  }
})

test("menu cỡ mobile có viền mảnh quanh khung, cả ở chế độ tương phản cao", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto(PAGE)
  await ready(page)
  await page.getByRole("button", { name: "Lệnh của ảnh solid" }).click()
  const menu = page.getByRole("menu")
  await settled(menu)
  // Giao diện tối: nền menu trùng nền trang, chỉ còn viền cho biết mép.
  expect(await menu.evaluate((e) => getComputedStyle(e).boxShadow)).toMatch(/0px 0px 0px 1px/)
  await page.emulateMedia({ forcedColors: "active" })
  await expect(menu).toHaveCSS("border-top-width", "1px")
})

test.describe("màn cảm ứng", { tag: "@chromium" }, () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 393, height: 740 } })

  test("context menu: nhấn giữ nửa giây mở thẻ và menu trong màn hình; chạm ra ngoài thì đóng", async ({ page }) => {
    await page.clock.install()
    await page.goto(PAGE)
    await ready(page)
    const photo = preview(page, 1)
    await photo.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }))
    const b = (await photo.boundingBox())!
    const point = { x: b.x + b.width / 2, y: b.y + b.height / 2 }
    const cdp = await page.context().newCDPSession(page)
    // Chạm nhanh không mở menu.
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] })
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await page.waitForTimeout(650)
    await expect(page.getByRole("menu")).toHaveCount(0)

    // Trình duyệt giả lập còn gửi thêm một cú bấm khi nhả tay (điện thoại thật thì không); Base UI bỏ qua cú bấm tới trong
    // nửa giây sau khi mở. Dừng đồng hồ của trang tới lúc cú bấm đã tới, để máy chậm không làm quá nửa giây đó.
    await page.evaluate(() => {
      document.addEventListener("click", () => (document.body.dataset.clicked = ""), { capture: true, once: true })
    })
    await page.clock.pauseAt(new Date(Date.now() + 1000))
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] })
    await page.clock.runFor(520)
    await expect(page.getByRole("menu")).toBeVisible()
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect(page.locator("body[data-clicked]")).toBeAttached()
    await page.clock.resume()
    const { card, menu } = await frames(page)
    expect([card.w, card.h, menu.y - card.y - card.h]).toEqual([250, 160, 8])
    expect(card.x).toBeGreaterThanOrEqual(8)
    expect(card.x + card.w).toBeLessThanOrEqual(385)
    expect(card.y).toBeGreaterThanOrEqual(8)
    expect(menu.y + menu.h).toBeLessThanOrEqual(732)
    // Nhả tay sau khi nhấn giữ: menu còn mở.
    await page.waitForTimeout(400)
    await expect(page.getByRole("menu")).toBeVisible()
    await page.touchscreen.tap(370, card.y > 60 ? 30 : 725)
    await expect(page.getByRole("menu")).toHaveCount(0)
  })
})
