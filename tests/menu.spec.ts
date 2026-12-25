import { expect, test } from "@playwright/test"

import { settled } from "./settled"

// Hành vi Menu: APG Menu Button (aria-haspopup, aria-expanded, role menu), phím mở và chọn, Esc trả focus,
// cao dòng 32 / 36, danger, checkbox, radio, menu con. Số đo: docs/mapping/menu.md.
const PAGE = "/docs/components/menu"

test("menu: nút mở có aria-haspopup, ↓ mở vào dòng đầu, Esc đóng và trả focus", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Tuỳ chọn" })
  await expect(trigger).toHaveAttribute("aria-haspopup", "menu")
  await trigger.focus()
  await page.keyboard.press("ArrowDown")
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("menuitem", { name: "Đổi tên" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: /Nhân bản/ })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("menu: mở dưới nút cách 8, rộng 216 tới 320; dòng sm cao 32, md cao 36; danger màu lỗi", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Tuỳ chọn" }).click()
  const popup = page.locator("[data-slot=menu-content]")
  await expect(popup).toBeVisible()
  const m = await page.evaluate(() => {
    const p = document.querySelector<HTMLElement>("[data-slot=menu-content]")!
    const t = document.querySelector<HTMLElement>("[data-slot=menu-trigger][aria-expanded=true]")!
    const pos = p.parentElement!.getBoundingClientRect()
    const items = [...p.querySelectorAll<HTMLElement>("[data-slot=menu-item]")]
    const danger = p.querySelector<HTMLElement>("[data-tone=danger]")!
    return {
      gap: Math.round(pos.top - t.getBoundingClientRect().bottom),
      width: p.offsetWidth,
      heights: items.map((i) => i.offsetHeight),
      dangerColor: getComputedStyle(danger).color,
      normalColor: getComputedStyle(items[0]).color,
    }
  })
  expect(m.gap).toBe(8)
  expect(m.width).toBeGreaterThanOrEqual(216)
  expect(m.width).toBeLessThanOrEqual(320)
  expect(new Set(m.heights)).toEqual(new Set([32]))
  expect(m.dangerColor).not.toBe(m.normalColor)
  await page.keyboard.press("Escape")

  await page.getByRole("button", { name: "size md" }).click()
  const h = await page.locator("[data-slot=menu-content] [data-slot=menu-item]").first().evaluate((el) => (el as HTMLElement).offsetHeight)
  expect(h).toBe(36)
})

test("menu: nút ba chấm có tên; checkbox, radio đổi aria-checked", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const dots = page.getByRole("button", { name: "Thêm hành động" })
  await expect(dots).toHaveAttribute("aria-haspopup", "menu")

  await page.getByRole("button", { name: "Hiển thị" }).click()
  const status = page.getByRole("menuitemcheckbox", { name: "Thanh trạng thái" })
  await expect(status).toHaveAttribute("aria-checked", "false")
  await status.click()
  // Dòng bật tắt, chọn một giữ menu mở (Base UI closeOnClick mặc định false).
  await expect(status).toHaveAttribute("aria-checked", "true")
  const byName = page.getByRole("menuitemradio", { name: "Tên" })
  await expect(byName).toHaveAttribute("aria-checked", "false")
  await byName.click()
  await expect(byName).toHaveAttribute("aria-checked", "true")
  await expect(page.getByRole("menuitemradio", { name: "Ngày sửa" })).toHaveAttribute("aria-checked", "false")
})

test("menu: → mở menu con bên phải, ← đóng và về dòng mở", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Tệp" }).click()
  const sub = page.getByRole("menuitem", { name: "Chia sẻ" })
  // Menu vừa mở tự đưa focus vào khung của nó. Đi phím trước lúc đó thì phím rơi vào khung, menu con không mở.
  await expect(page.getByRole("menu")).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("ArrowDown")
  await expect(sub).toBeFocused()
  await page.keyboard.press("ArrowRight")
  const link = page.getByRole("menuitem", { name: "Sao chép link" })
  await expect(link).toBeFocused()
  const right = await page.evaluate(() => {
    const t = document.querySelector<HTMLElement>("[data-slot=menu-sub-trigger]")!.getBoundingClientRect()
    const c = document.querySelector<HTMLElement>("[data-slot=menu-sub-content]")!.getBoundingClientRect()
    return c.left >= t.right
  })
  expect(right).toBe(true)
  await expect(sub).toHaveAttribute("data-popup-open", "")
  await page.keyboard.press("ArrowLeft")
  await expect(link).toBeHidden()
  await expect(sub).toBeFocused()
})

test("menu: MenuHeader sát mép trên, cao 64, cách dòng đầu 6; ↓ vào thẳng dòng đầu (header không là menuitem)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: "Có avatar" })
  await trigger.focus()
  await page.keyboard.press("ArrowDown")
  const menu = page.getByRole("menu")
  await expect(page.getByRole("menuitem", { name: "Hồ sơ" })).toBeFocused()
  // Đang mở thì menu còn phóng to dần: đo tới khi đứng yên.
  const geo = () => menu.evaluate((m) => {
    const box = m.getBoundingClientRect()
    const h = m.querySelector("[data-slot=menu-header]")!.getBoundingClientRect()
    const first = m.querySelector("[role=menuitem]")!.getBoundingClientRect()
    return { top: h.top - box.top, height: h.height, gap: first.top - h.bottom }
  })
  await expect.poll(geo).toEqual({ top: 0, height: 64, gap: 6 })
  await expect(menu.locator("[data-slot=menu-header]")).toContainText("Hoàng Linh")
})

test("menu: khung cao tối đa 320 rồi cuộn (Figma Menu slot)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Tuỳ chọn" }).click()
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  expect(await menu.evaluate((m) => [getComputedStyle(m).maxHeight, getComputedStyle(m).overflowY])).toEqual(["320px", "auto"])
})

test("menu: MenuAccountItem là menuitemradio, cao 60 (đệm 2 + 56), chọn đổi aria-checked và vòng radio", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Đổi tài khoản" }).click()
  const linh = page.getByRole("menuitemradio", { name: /Hoàng Linh/ })
  const studio = page.getByRole("menuitemradio", { name: /Healing Studio/ })
  await expect(linh).toHaveAttribute("aria-checked", "true")
  // Đo sau khi hiệu ứng mở (scale 95% lên 100%) xong.
  await expect
    .poll(() =>
      studio.evaluate((e) => {
        const r = e.getBoundingClientRect()
        const cs = getComputedStyle(e)
        return r.height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom)
      })
    )
    .toBe(60)
  await studio.click()
  await expect(studio).toHaveAttribute("aria-checked", "true")
  await expect(linh).toHaveAttribute("aria-checked", "false")
})

test("menu: dòng có công tắc, cả dòng bật tắt, menu vẫn mở; công tắc canh giữa dòng, cùng hình với Switch", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.locator('section[aria-labelledby="switch"]').getByRole("button", { name: "Thông báo" }).click()
  const menu = page.getByRole("menu")
  await settled(menu)
  // Công tắc chỉ để nhìn: không có role switch lồng trong dòng.
  await expect(menu.getByRole("switch")).toHaveCount(0)
  const push = page.getByRole("menuitemcheckbox", { name: "Thông báo đẩy" })
  const email = page.getByRole("menuitemcheckbox", { name: /Email tổng hợp/ })
  await expect(push).toHaveAttribute("aria-checked", "true")
  await expect(email).toHaveAttribute("aria-checked", "false")

  // Figma Menu item showTrailing: Switch sm 36 × 20, cách mép phải của dòng 6, canh giữa theo chiều dọc (dòng có mô tả cao 48).
  const m = (await menu.boundingBox())!
  for (const [row, height] of [
    [push, 32],
    [email, 48],
  ] as const) {
    const r = (await row.boundingBox())!
    const s = (await row.locator("[data-slot=menu-checkbox-item-switch]").boundingBox())!
    expect([Math.round(r.height), Math.round(s.width), Math.round(s.height)]).toEqual([height, 36, 20])
    expect(Math.abs(s.y - r.y - (r.height - s.height) / 2)).toBeLessThan(0.6)
    expect(Math.round(r.x + r.width - s.x - s.width)).toBe(6)
    expect(Math.round(m.x + m.width - s.x - s.width)).toBe(12)
  }

  // Hình lấy từ một chỗ khác (menu.tsx vẽ lại để không kéo theo Switch): so từng thuộc tính với Switch thật, lúc bật và lúc tắt.
  const look = (el: Element) => {
    const read = (e: Element) => {
      const c = getComputedStyle(e)
      return [c.width, c.height, c.backgroundColor, c.boxShadow, c.borderRadius, c.padding]
    }
    const thumb = el.firstElementChild!
    return [read(el), [...read(thumb), getComputedStyle(thumb).translate]]
  }
  await page.mouse.move(0, 0)
  const marks = []
  for (const row of [push, email]) marks.push(await row.locator("[data-slot=menu-checkbox-item-switch]").evaluate(look))

  // Bấm vào chữ hay vào công tắc đều đổi trạng thái; menu còn mở.
  await push.click({ position: { x: 40, y: 16 } })
  await expect(push).toHaveAttribute("aria-checked", "false")
  await email.locator("[data-slot=menu-checkbox-item-switch]").click()
  await expect(email).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Space")
  await expect(email).toHaveAttribute("aria-checked", "false")
  await expect(menu).toBeVisible()

  // Mô tả dài xuống dòng trước công tắc, cách ít nhất 8.
  const gap = await email.evaluate((row) => {
    const text = row.querySelector("[data-slot=menu-item-description]")!
    text.textContent = "Gồm mọi việc của nhóm trong ngày hôm trước, gửi một lần lúc 8:00 mỗi sáng"
    const range = document.createRange()
    range.selectNodeContents(text)
    const right = Math.max(...[...range.getClientRects()].map((r) => r.right))
    return row.querySelector("[data-slot=menu-checkbox-item-switch]")!.getBoundingClientRect().left - right
  })
  expect(gap).toBeGreaterThanOrEqual(8)

  await page.goto("/docs/components/switch")
  await page.waitForLoadState("networkidle")
  const real = (state: string) =>
    page.locator(`[data-slot=switch][data-size=sm][data-variant=default][data-${state}]:not([data-disabled], [data-invalid], [aria-invalid])`).first()
  expect(marks).toEqual([await real("checked").evaluate(look), await real("unchecked").evaluate(look)])
})
