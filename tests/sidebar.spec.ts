import { expect, test, type Locator } from "@playwright/test"

import { background, textColor, token } from "./colors"

// Hành vi Sidebar: rộng 280, thu gọn 68 bằng nút và Ctrl+B, mục cao 36, active aria-current, tooltip khi thu gọn,
// nhóm con mở đóng, mục con active có đường brand 2 px; mobile là ngăn kéo. Số đo: docs/mapping/sidebar.md.
const PAGE = "/docs/components/sidebar"

test("sidebar: rộng 280, mục 36, active, thu gọn 68 có tooltip, nhóm con", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Ứng dụng" })
  await expect(nav).toBeVisible()
  expect((await nav.boundingBox())?.width).toBe(280)
  const home = nav.getByRole("link", { name: "Tổng quan" })
  await expect(home).toHaveAttribute("aria-current", "page")
  expect((await home.boundingBox())?.height).toBe(36)
  expect(await home.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  // Figma Nav item current: icon fg-secondary (đậm hơn icon mục thường fg-quaternary).
  const iconColor = (name: string) =>
    nav.getByRole("link", { name }).locator("svg").first().evaluate((el) => getComputedStyle(el).color)
  expect(await iconColor("Tổng quan")).not.toBe(await iconColor("Hộp thư"))
  // Figma Footer: đệm dưới 20. Đệm trên 12 là của code: danh sách dài đang cuộn không dính vào chân thanh.
  const footer = nav.locator("[data-slot=sidebar-footer]")
  await expect(footer).toHaveCSS("padding-bottom", "20px")
  await expect(footer).toHaveCSS("padding-top", "12px")

  const sub = nav.getByRole("link", { name: "Website" })
  await sub.click()
  await expect(sub).toHaveAttribute("aria-current", "page")
  expect(await sub.evaluate((el) => getComputedStyle(el, "::before").width)).toBe("2px")
  const group = nav.getByRole("button", { name: "Dự án" })
  await expect(group).toHaveAttribute("aria-expanded", "true")
  await group.click()
  await expect(sub).toBeHidden()

  const demo = page.locator("section[aria-labelledby=default]")
  const trigger = demo.getByRole("button", { name: "Collapse sidebar" })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.click()
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(68)
  const expand = demo.getByRole("button", { name: "Expand sidebar" })
  await expect(expand).toBeFocused()
  await expect(expand).toHaveAttribute("aria-expanded", "false")
  const inbox = nav.getByRole("link", { name: "Hộp thư" })
  expect((await inbox.boundingBox())?.width).toBe(36)
  await inbox.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("tooltip", { name: "Hộp thư" })).toBeVisible()

  // Mở rồi thu bằng phím tắt: vẫn đứng ở mục đó, mở rộng thì tooltip tắt.
  await page.keyboard.press("ControlOrMeta+b")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(280)
  await expect(inbox).toBeFocused()
  await expect(page.getByRole("tooltip")).toHaveCount(0)
  await page.keyboard.press("ControlOrMeta+b")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(68)
  await expect(inbox).toBeFocused()
})

test("sidebar: thu gọn thì mục nằm giữa thanh, icon đứng yên suốt lúc thanh trượt", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Ứng dụng" })
  const trigger = page.locator("section[aria-labelledby=default]").getByRole("button", { name: "Collapse sidebar" })
  const frames = await trigger.evaluate(
    (button, nav) =>
      new Promise<{ width: number; logo: number; item: number; icon: number }[]>((resolve) => {
        const left = (css: string) =>
          nav!.querySelector(css)!.getBoundingClientRect().left - nav!.getBoundingClientRect().left
        const seen: { width: number; logo: number; item: number; icon: number }[] = []
        const start = performance.now()
        const step = () => {
          seen.push({
            width: nav!.getBoundingClientRect().width,
            logo: left("[data-slot=sidebar-header] > *"),
            item: left("[data-slot=sidebar-menu-button]"),
            icon: left("[data-slot=sidebar-menu-button] svg"),
          })
          if (performance.now() - start < 350) requestAnimationFrame(step)
          else resolve(seen)
        }
        ;(button as HTMLElement).click()
        requestAnimationFrame(step)
      }),
    await nav.elementHandle()
  )
  // Có đo được lúc đang trượt, không chỉ đầu và cuối.
  expect(frames.filter((f) => f.width > 80 && f.width < 270).length).toBeGreaterThan(2)
  expect(frames.at(-1)!.width).toBe(68)
  // Figma slim: mục 36 từ 16 đến 52, icon 24, logo 22 (lúc mở là 16, 24, 20).
  for (const f of frames) {
    expect(f.item).toBe(16)
    expect(f.icon).toBe(24)
    expect(Math.abs(f.logo - 21)).toBeLessThanOrEqual(1)
  }
})

test("sidebar: mobile là ngăn kéo, Esc đóng và trả focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await expect(page.getByRole("navigation", { name: "Ứng dụng" })).toHaveCount(0)
  const menu = page.getByRole("button", { name: "Open menu" }).first()
  await menu.click()
  const dialog = page.getByRole("dialog", { name: "Ứng dụng" })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("navigation", { name: "Ứng dụng" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(menu).toBeFocused()
})

const SURFACES = [
  { surface: "gray", bar: "--color-bg-secondary", hover: "--color-bg-secondary-hover", current: "--color-bg-tertiary" },
  { surface: "gray-lighter", bar: "--color-bg-secondary-alt", hover: "--color-bg-secondary-hover", current: "--color-bg-primary-alt" },
] as const

for (const theme of ["light", "dark"] as const) {
  for (const { surface, ...want } of SURFACES) {
    test(`sidebar nền ${surface} (${theme}): thanh, mục trỏ, trang hiện tại, mục con, nút phụ đổi màu theo`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme })
      await page.setViewportSize({ width: 1280, height: 900 })
      await page.goto(PAGE)
      await page.waitForLoadState("networkidle")
      const [bar, hover, current] = await Promise.all([want.bar, want.hover, want.current].map((t) => token(page, t)))
      // Trỏ và trang hiện tại phải khác màu thanh, không thì người dùng không thấy gì đổi.
      expect(hover).not.toBe(bar)
      expect(current).not.toBe(bar)

      const nav = page.getByRole("navigation", { name: `Nền ${surface}`, exact: true })
      expect(await background(nav)).toBe(bar)
      const home = nav.getByRole("link", { name: "Tổng quan" })
      expect(await background(home)).toBe(current)
      await home.hover()
      expect(await background(home)).toBe(current)
      const inbox = nav.getByRole("link", { name: "Hộp thư" })
      await inbox.hover()
      expect(await background(inbox)).toBe(hover)
      for (const button of ["Soạn thư", "Collapse sidebar"]) {
        const flat = nav.getByRole("button", { name: button })
        await flat.hover()
        expect(await background(flat), button).toBe(hover)
      }

      const sub = nav.getByRole("link", { name: "Website" })
      const content = sub.locator("[data-slot=sidebar-menu-sub-button-content]")
      await sub.hover()
      expect(await background(content)).toBe(hover)
      await sub.click()
      await expect(sub).toHaveAttribute("aria-current", "page")
      expect(await background(content)).toBe(current)
      expect(await background(home)).toBe("rgba(0, 0, 0, 0)")
    })
  }
}

for (const theme of ["light", "dark"] as const)
  test(`sidebar nền trắng (${theme}): trỏ vào trang hiện tại thì nền đậm thêm một bậc, chữ giữ màu`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto(PAGE)
    await page.waitForLoadState("networkidle")
    const nav = page.getByRole("navigation", { name: "Ứng dụng", exact: true })
    const home = nav.getByRole("link", { name: "Tổng quan" })
    const inbox = nav.getByRole("link", { name: /^Hộp thư/ })
    expect(await background(home)).toBe(await token(page, "--color-bg-secondary"))
    expect(await textColor(home)).toBe(await token(page, "--color-text-primary"))
    await inbox.hover()
    expect(await background(inbox)).toBe(await token(page, "--color-bg-primary-hover"))
    await home.hover()
    expect(await background(home)).toBe(await token(page, "--color-bg-secondary-hover"))
    expect(await textColor(home)).toBe(await token(page, "--color-text-primary"))
  })

test("sidebar nền gray-lighter: trang hiện tại là thẻ nổi, focus thì thấy viền focus, nền tối không có vệt trắng", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Nền gray-lighter", exact: true })
  const home = nav.getByRole("link", { name: "Tổng quan" })
  // Bỏ các lớp bóng trong suốt mà Tailwind luôn ghép vào.
  const layers = (el: Locator) =>
    el.evaluate((node) => getComputedStyle(node).boxShadow.split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => !s.startsWith("rgba(0, 0, 0, 0)")))
  // Sáu lớp như Figma: gờ tối dưới, bốn bóng đổ, viền mảnh.
  const edge = async () => `${await token(page, "--color-border-secondary")} 0px 0px 0px 1px`
  expect(await layers(home)).toHaveLength(6)
  expect((await layers(home)).at(-1)).toBe(await edge())

  await home.focus()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Shift+Tab")
  await expect(home).toBeFocused()
  const ring = await token(page, "--color-focus-ring")
  await expect.poll(async () => (await layers(home)).at(-1)).toBe(`${ring} 0px 0px 0px 4px`)
  expect(await layers(home)).toHaveLength(2)

  await page.keyboard.press("Tab")
  await page.emulateMedia({ colorScheme: "dark" })
  // Viền mảnh lấy border-secondary của giao diện tối.
  await expect.poll(edge).toBe("rgb(38, 38, 38) 0px 0px 0px 1px")
  await expect.poll(async () => (await layers(home)).at(-1)).toBe(await edge())
  expect((await layers(home)).join(" ")).not.toContain("rgb(255, 255, 255)")
})

test("sidebar chấm trạng thái: chấm 8 trong ô 10 trước icon, tên mục đọc số tin chưa đọc", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Hội thoại" })
  const unread = nav.getByRole("link", { name: "Nhóm thiết kế (4 tin chưa đọc)", exact: true })
  const read = nav.getByRole("link", { name: "Ý tưởng mới", exact: true })
  for (const item of [unread, read]) {
    const box = (await item.boundingBox())!
    const dot = (await item.locator("[data-slot=dot]").boundingBox())!
    const icon = (await item.locator("svg").boundingBox())!
    expect([dot.width, dot.height]).toEqual([10, 10])
    // Figma: đệm 8, ô chấm 10, khe 8, icon 20.
    expect(dot.x - box.x).toBe(8)
    expect(icon.x - (dot.x + dot.width)).toBe(8)
  }
  const fill = (item: Locator) => item.locator("[data-slot=dot]").evaluate((el) => getComputedStyle(el, "::before").backgroundColor)
  expect(await fill(read)).toBe(await token(page, "--color-bg-primary"))
  expect(await fill(unread)).not.toBe(await fill(read))
})

test("sidebar: nút thu gọn trong đầu thanh thay chỗ logo, focus vẫn ở nút", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Nền gray", exact: true })
  await nav.getByRole("button", { name: "Collapse sidebar" }).focus()
  await page.keyboard.press("Enter")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(68)
  const expand = nav.getByRole("button", { name: "Expand sidebar" })
  await expect(expand).toBeFocused()
  await expect(expand).toHaveAttribute("aria-expanded", "false")
  const [bar, button] = [(await nav.boundingBox())!, (await expand.boundingBox())!]
  // Nút 28 nằm giữa thanh 68.
  expect(Math.abs(button.x + button.width / 2 - (bar.x + bar.width / 2))).toBeLessThanOrEqual(1)
  await page.keyboard.press("Enter")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(280)
  await expect(nav.getByRole("button", { name: "Collapse sidebar" })).toBeFocused()
})

for (const [width, drawer] of [
  [375, 296],
  [320, 272],
] as const) {
  test(`sidebar điện thoại ${width}: ngăn kéo rộng ${drawer}, cùng nền với thanh`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(PAGE)
    await page.waitForLoadState("networkidle")
    const section = page.locator("section[aria-labelledby=surface]")
    await section.getByRole("button", { name: "Open menu" }).first().click()
    const dialog = page.getByRole("dialog", { name: "Nền gray" })
    await expect(dialog).toBeVisible()
    await expect.poll(async () => (await dialog.boundingBox())?.x).toBe(0)
    expect((await dialog.boundingBox())?.width).toBe(drawer)
    await expect(dialog).toHaveCSS("background-color", await token(page, "--color-bg-secondary"))
    await expect(dialog.getByRole("link", { name: "Tổng quan" })).toHaveCSS("background-color", await token(page, "--color-bg-tertiary"))
  })
}
