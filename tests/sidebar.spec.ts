import { expect, test, type Locator, type Page } from "@playwright/test"

import { background, textColor, token } from "./colors"
import { hydrated, ready } from "./hydrated"
import { settled } from "./settled"
import { takeNext } from "./taken-key"

// Hành vi Sidebar: rộng 280, thu gọn 68 bằng nút và Ctrl+B, mục cao 36, active aria-current, tooltip khi thu gọn,
// nhóm con mở đóng, mục con active có đường brand 2 px; mobile là ngăn kéo. Số đo: docs/mapping/sidebar.md.
const PAGE = "/docs/components/sidebar"

test("sidebar: rộng 280, mục 36, active, thu gọn 68 có tooltip, nhóm con", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await ready(page)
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
  // Ô soạn thảo đã dùng Ctrl+B để in đậm thì thanh đứng yên; lần bấm sau mới mở.
  await takeNext(page, "b")
  await page.keyboard.press("ControlOrMeta+b")
  await page.keyboard.press("ControlOrMeta+b")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(280)
})

test("sidebar: thu gọn thì mục nằm giữa thanh, icon đứng yên suốt lúc thanh trượt", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  // Bấm trước khi React nối xong thì không có chuyển động nào để đo.
  await hydrated(page, "[data-slot^=sidebar]")
  const nav = page.getByRole("navigation", { name: "Ứng dụng" })
  const trigger = page.locator("section[aria-labelledby=default]").getByRole("button", { name: "Collapse sidebar" })
  const frames = await trigger.evaluate(async (button, nav) => {
    const left = (css: string) =>
      nav!.querySelector(css)!.getBoundingClientRect().left - nav!.getBoundingClientRect().left
    ;(button as HTMLElement).click()
    // React ghi trạng thái mới trong microtask; lấy ngay các chuyển động rồi tự đặt từng mốc thời gian. Chụp theo khung hình
    // thì máy bận là lỡ hết lúc đang trượt.
    await Promise.resolve()
    const slides = nav!.parentElement!.getAnimations({ subtree: true })
    return [20, 60, 100, 140, 1000].map((at) => {
      for (const slide of slides) {
        slide.pause()
        slide.currentTime = at
      }
      return {
        width: nav!.getBoundingClientRect().width,
        logo: left("[data-slot=sidebar-header] > *"),
        item: left("[data-slot=sidebar-menu-button]"),
        icon: left("[data-slot=sidebar-menu-button] svg"),
      }
    })
  }, await nav.elementHandle())
  // Có đo được lúc đang trượt, không chỉ đầu và cuối.
  expect(frames.filter((f) => f.width > 68 && f.width < 280)).toHaveLength(4)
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
  await ready(page)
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
      await ready(page)
      const [bar, hover, current] = await Promise.all([want.bar, want.hover, want.current].map((t) => token(page, t)))
      // Trỏ và trang hiện tại phải khác màu thanh, không thì người dùng không thấy gì đổi.
      expect(hover).not.toBe(bar)
      expect(current).not.toBe(bar)

      const nav = page.getByRole("navigation", { name: `Nền ${surface}`, exact: true })
      expect(await background(nav)).toBe(bar)
      // Vạch báo còn mục khuất ẩn đi nhờ một mảng cùng màu thanh, nên biến này phải theo nền.
      expect(await nav.evaluate((el) => {
        const probe = el.appendChild(document.createElement("i"))
        probe.style.backgroundColor = "var(--sidebar-bg)"
        const color = getComputedStyle(probe).backgroundColor
        probe.remove()
        return color
      })).toBe(bar)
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
    await ready(page)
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
  await ready(page)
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
  await ready(page)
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
  await ready(page)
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
    await ready(page)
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

// Phần dưới đo trên block sidebar-01 đến 05 (thanh thật, cao cả màn hình) và /review/sidebar.
async function openView(page: Page, name: string, width: number, height: number) {
  await page.setViewportSize({ width, height })
  await page.goto(name.startsWith("/") ? name : `/view/${name}`)
  await hydrated(page)
}
const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main", exact: true })
const boxOf = async (el: Locator) => (await el.boundingBox())!

for (const [width, height] of [
  [844, 390],
  [667, 375],
  [1280, 480],
  [320, 256],
] as const)
  test(`sidebar màn thấp ${width} × ${height}: cả thanh cùng cuộn, tới được mục đầu, mục cuối và chân thanh`, async ({ page }) => {
    await openView(page, "sidebar-01", width, height)
    if (width < 768) await page.getByRole("button", { name: "Open menu" }).click()
    const nav = mainNav(page)
    // Ngăn kéo trượt vào xong mới đo: đang trượt thì chỗ lăn chuột còn nằm ngoài màn hình.
    await settled(nav)
    // Danh sách hiện đủ, không phải một khung con vài px tự cuộn.
    const list = nav.locator("[data-slot=sidebar-content]")
    const [inner, outer] = await list.evaluate((el) => [el.scrollHeight - el.clientHeight, el.clientHeight])
    expect(inner).toBeLessThanOrEqual(1)
    expect(outer).toBeGreaterThan(400)
    const frame = await boxOf(nav)
    // Con lăn chuột (như ngón tay) kéo được cả thanh: scrollIntoView bên dưới cuộn được cả khung đã cấm cuộn nên chưa đủ.
    const account = nav.getByRole("button", { name: "Account menu" })
    expect((await boxOf(account)).y).toBeGreaterThan(frame.y + frame.height)
    await page.mouse.move(frame.x + 40, frame.y + 60)
    // Trong WebKit cú lăn ngay sau khi ngăn kéo mở có lúc rơi mất (Playwright chỉ chờ một khung hình): lăn tới khi tới nơi.
    await expect(async () => {
      await page.mouse.wheel(0, 5000)
      const { y, height: tall } = await boxOf(account)
      expect(y + tall).toBeLessThanOrEqual(frame.y + frame.height + 0.5)
    }).toPass()
    for (const target of [
      nav.getByRole("link", { name: "Healing UI", exact: true }).first(),
      nav.getByRole("button", { name: "Users" }),
      nav.getByRole("link", { name: "Settings" }),
      account,
    ]) {
      await target.evaluate((el) => el.scrollIntoView({ block: "nearest", behavior: "instant" }))
      const { y, height: tall } = await boxOf(target)
      expect(y).toBeGreaterThanOrEqual(frame.y - 0.5)
      expect(y + tall).toBeLessThanOrEqual(frame.y + frame.height + 0.5)
      await target.click({ trial: true })
    }
  })

test("sidebar: chân thanh cao tới đâu danh sách vẫn giữ ít nhất 160", async ({ page }) => {
  // 700 trừ đầu thanh 120, chân thanh 388 còn 192; 645 thì chỉ còn 137.
  for (const height of [700, 645]) {
    await openView(page, "sidebar-01", 1280, height)
    const nav = mainNav(page)
    expect((await boxOf(nav.locator("[data-slot=sidebar-content]"))).height, `${height}`).toBeGreaterThanOrEqual(160)
    await nav.evaluate((el) => el.scrollTo({ top: 9999, behavior: "instant" }))
    const card = await boxOf(nav.locator("[data-slot=sidebar-footer] > :last-child"))
    expect(card.y + card.height, `${height}`).toBe(height - 20)
  }
})

/** Màu của một hàng điểm ảnh sát mép trên và mép dưới danh sách, lấy ở khoảng trống bên trái các mục. */
async function listEdges(page: Page) {
  const list = mainNav(page).locator("[data-slot=sidebar-content]")
  await expect.poll(() => list.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  const { x, y, height } = await boxOf(list)
  const color = async (at: number) => {
    const shot = await page.screenshot({ clip: { x: x + 4, y: at, width: 4, height: 1 } })
    return page.evaluate(async (base64) => {
      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
      const canvas = new OffscreenCanvas(4, 1).getContext("2d")!
      canvas.drawImage(await createImageBitmap(new Blob([bytes])), 0, 0)
      const [r, g, b] = canvas.getImageData(1, 0, 1, 1).data
      return `rgb(${r}, ${g}, ${b})`
    }, shot.toString("base64"))
  }
  return [await color(y), await color(y + height - 1)]
}

for (const theme of ["light", "dark"] as const)
  test(`sidebar (${theme}): danh sách còn mục khuất phía nào thì phía đó có vạch, vừa khung thì không có`, async ({ page, browserName }) => {
    await page.emulateMedia({ colorScheme: theme })
    await openView(page, "sidebar-01", 1280, 800)
    const [line, bar] = [await token(page, "--color-border-secondary"), await token(page, "--color-bg-primary")]
    const list = mainNav(page).locator("[data-slot=sidebar-content]")
    const scrollTo = (top: number) => list.evaluate((el, y) => el.scrollTo({ top: y, behavior: "instant" }), top)
    expect(await list.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(100)
    // Playwright giấu thanh cuộn của Firefox bằng scrollbar-width: none.
    if (browserName !== "firefox") await expect(list).toHaveCSS("scrollbar-width", "thin")
    expect(await listEdges(page)).toEqual([bar, line])
    await scrollTo(60)
    expect(await listEdges(page)).toEqual([line, line])
    await scrollTo(9999)
    expect(await listEdges(page)).toEqual([line, bar])
    await openView(page, "sidebar-01", 1280, 1200)
    expect(await listEdges(page)).toEqual([bar, bar])
  })

test("sidebar điện thoại: nút X cách mép trên 10, mép phải 12 ở mọi bề ngang; bấm thì đóng và trả focus", async ({ page }) => {
  for (const [width, theme] of [
    [320, "light"],
    [375, "dark"],
    [767, "light"],
  ] as const) {
    await page.emulateMedia({ colorScheme: theme })
    await openView(page, "sidebar-01", width, 800)
    const menu = page.getByRole("button", { name: "Open menu" })
    await menu.click()
    const close = page.getByRole("dialog").getByRole("button", { name: "Close menu" })
    await expect(async () => {
      expect(await boxOf(close), `${width}`).toEqual({ x: width - 48, y: 10, width: 36, height: 36 })
    }).toPass()
    // Nút nằm ngoài khung của ngăn kéo: phải thấy được thật. Lệnh click không đủ, nó tự cuộn khung để lộ nút.
    const seen = await close.evaluate((el) => {
      const { x, y } = el.getBoundingClientRect()
      return el.contains(document.elementFromPoint(x + 18, y + 18))
    })
    expect(seen, `${width}`).toBe(true)
    // Đứng trên lớp phủ tối ở cả hai giao diện nên icon luôn sáng.
    expect(await textColor(close), theme).toBe("rgb(255, 255, 255)")
    // Chân ngăn kéo: thẻ tài khoản cách đáy 16 (trên máy tính 20).
    const card = await boxOf(page.getByRole("dialog").locator("[data-slot=sidebar-footer] > :last-child"))
    expect(800 - card.y - card.height, `${width}`).toBe(16)
    await close.click()
    await expect(page.getByRole("dialog")).toHaveCount(0)
    await expect(menu).toBeFocused()
  }
})

test("sidebar điện thoại: bấm liên kết thì ngăn kéo đóng, mở ở tab khác thì ngăn kéo ở lại", async ({ page, context }) => {
  await openView(page, "sidebar-01", 375, 800)
  await page.getByRole("button", { name: "Open menu" }).click()
  const drawer = page.getByRole("dialog")
  const inNewTab = async (link: Locator, options?: Parameters<Locator["click"]>[0]) => {
    const [tab] = await Promise.all([context.waitForEvent("page"), link.click(options)])
    await tab.close()
  }
  await inNewTab(drawer.getByRole("link", { name: /^Documentation/ }))
  await inNewTab(drawer.getByRole("link", { name: "Analytics" }), { modifiers: ["ControlOrMeta"] })
  // Hai lần bấm trên không đóng: chờ qua thời gian trượt đóng (300 ms) rồi mới tin.
  await page.waitForTimeout(500)
  await expect(drawer).toBeVisible()
  // Trang phía sau ngăn kéo đang ẩn với trình đọc màn hình nên getByRole không thấy tiêu đề.
  await expect(page.locator("h1")).toHaveText("Overview")
  await settled(drawer)
  await drawer.getByRole("link", { name: "Analytics" }).click()
  await expect(drawer).toHaveCount(0)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Analytics")
})

test("sidebar: tooltip chỉ có ở thanh chỉ còn icon, collapsible none và rail không đổi theo Ctrl B", async ({ page }) => {
  const tip = page.locator("[data-slot=tooltip-content]")
  await openView(page, "sidebar-05", 1280, 900)
  for (const press of [false, true]) {
    if (press) await page.keyboard.press("Control+b")
    expect((await boxOf(mainNav(page))).width).toBe(68)
    await mainNav(page).getByRole("button", { name: "Projects" }).hover()
    await expect(tip).toHaveText("Projects")
    await page.mouse.move(900, 500)
    await expect(tip).toHaveCount(0)
  }
  await openView(page, "sidebar-02", 1280, 900)
  await page.keyboard.press("Control+b")
  await expect(mainNav(page).locator("[aria-expanded=true]")).toHaveCount(0)
  expect((await boxOf(mainNav(page))).width).toBe(280)
  await mainNav(page).getByRole("button", { name: "Projects" }).hover()
  // Tooltip hiện sau 500 ms (đo ở trên), tên mục đã thấy trên thanh nên không được có.
  await page.waitForTimeout(900)
  await expect(tip).toHaveCount(0)
})

test("sidebar thu gọn: mục là một người vẫn thấy ảnh đại diện, chữ và huy hiệu thì ẩn", async ({ page }) => {
  await openView(page, "/review/sidebar", 1280, 900)
  const row = page.getByRole("navigation", { name: "Collapsed" }).getByRole("link", { name: "Phoenix Baker" })
  const [frame, avatar] = [await boxOf(row), await boxOf(row.locator("[data-slot=avatar]"))]
  expect(frame).toMatchObject({ width: 36, height: 36 })
  expect(avatar).toEqual({ x: frame.x + 8, y: frame.y + 8, width: 20, height: 20 })
  expect((await boxOf(row.getByText("Phoenix Baker"))).width).toBeLessThanOrEqual(1)
  expect((await boxOf(row.getByText("Admin"))).width).toBeLessThanOrEqual(1)
})

test("sidebar: danh sách ngoài Sidebar lấy màu theo surface của nó", async ({ page }) => {
  await openView(page, "/review/sidebar", 1280, 900)
  for (const [surface, current, hover] of [
    ["white", "--color-bg-secondary", "--color-bg-primary-hover"],
    ["gray", "--color-bg-tertiary", "--color-bg-secondary-hover"],
    ["gray-lighter", "--color-bg-primary-alt", "--color-bg-secondary-hover"],
  ] as const) {
    const list = page.getByRole("list", { name: surface, exact: true })
    expect(await background(list.getByRole("link", { name: "Home" })), surface).toBe(await token(page, current))
    const other = list.getByRole("link", { name: "Inbox" })
    await other.hover()
    expect(await background(other), surface).toBe(await token(page, hover))
  }
})

test("sidebar: số đếm là Count badge md, vạch ngăn cách hai bên 8, nhóm có tên cách nhau 20, trong ngăn kéo 12", async ({ page }) => {
  await openView(page, "sidebar-01", 1280, 1200)
  const count = mainNav(page).locator("[data-slot=sidebar-menu-badge]", { hasText: "5" }).or(mainNav(page).locator("[data-slot=sidebar-menu-badge]", { hasText: "8" }))
  expect(await boxOf(count)).toMatchObject({ width: 20, height: 20 })
  await expect(count).toHaveCSS("background-color", await token(page, "--color-utility-neutral-100"))
  await expect(count).toHaveCSS("color", await token(page, "--color-utility-neutral-700"))
  await expect(count).toHaveCSS("font-variant-numeric", "tabular-nums")
  // Mũi tên của nhóm cách số đếm 12.
  const group = mainNav(page).locator("button:has([data-slot=sidebar-menu-badge])").first()
  const [number, arrow] = [await boxOf(group.locator("[data-slot=sidebar-menu-badge]")), await boxOf(group.locator("svg").last())]
  expect(arrow.x - (number.x + number.width)).toBe(12)

  await openView(page, "sidebar-03", 1280, 1200)
  const rows = mainNav(page).locator("[data-slot=sidebar-content] li > :is(a, button)")
  const line = await boxOf(mainNav(page).locator("[data-slot=sidebar-separator]").first())
  const [above, below] = [await boxOf(rows.nth(2)), await boxOf(rows.nth(3))]
  expect([line.y - (above.y + above.height), below.y - (line.y + 1)]).toEqual([8, 8])
  expect([line.x - above.x, above.width - line.width]).toEqual([4, 8])

  for (const [width, gap] of [
    [1280, 20],
    [375, 12],
  ] as const) {
    await openView(page, "sidebar-04", width, 1200)
    if (width < 768) await page.getByRole("button", { name: "Open menu" }).click()
    const groups = mainNav(page).locator("[data-slot=sidebar-group]")
    const [first, second] = [await boxOf(groups.nth(0)), await boxOf(groups.nth(1))]
    expect(second.y - (first.y + first.height), `${width}`).toBe(gap)
  }
})
