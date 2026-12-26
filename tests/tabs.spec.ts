import { expect, test } from "@playwright/test"

import { background, textColor, token } from "./colors"
import { openPanel } from "./open-panel"

// Tabs (docs/mapping/tabs.md): role tablist, mũi tên đổi tab và panel, bỏ qua tab tắt; đo theo Figma
// (cao theo size, line gạch 2 px, line-filled cao 44, track rãnh padding 4), dọc dùng mũi tên xuống.

const PAGE = "/docs/components/tabs"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("tabs: đo size và type", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const heights = await section(page, "size")
    .getByRole("tablist")
    .evaluateAll((els) => els.map((e) => (e.querySelector("[role=tab]") as HTMLElement).offsetHeight))
  expect(heights).toEqual([32, 36, 40])
  const type = section(page, "type")
  const m = await type.getByRole("tablist").evaluateAll((els) =>
    els.map((l) => {
      const tab = l.querySelector("[role=tab][aria-selected=true]") as HTMLElement
      return { h: tab.offsetHeight, under: getComputedStyle(tab).borderBottomWidth, pad: getComputedStyle(l).paddingTop }
    })
  )
  // pill-brand, pill-gray, line, line-filled-brand, line-filled-gray, line-outline, track, track-compact
  expect(m.map((x) => x.h)).toEqual([36, 36, 36, 44, 44, 44, 36, 36])
  expect(m[2].under).toBe("2px")
  expect(m[6].pad).toBe("4px")
})

test("tabs: phím, panel, tab tắt, dọc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const basic = section(page, "basic")
  await basic.getByRole("tab", { name: "Tổng quan" }).focus()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await expect(basic.getByRole("tab", { name: "Thành viên" })).toHaveAttribute("aria-selected", "true")
  await expect(openPanel(basic)).toHaveText("8 người có quyền chỉnh sửa dự án.")

  const dis = section(page, "disabled")
  await expect(dis.getByRole("tab", { name: "Thanh toán" })).toHaveAttribute("aria-disabled", "true")

  const vertical = section(page, "vertical").getByRole("tablist").first()
  await expect(vertical).toHaveAttribute("aria-orientation", "vertical")
  await vertical.getByRole("tab", { name: "Hồ sơ" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(vertical.getByRole("tab", { name: "Bảo mật" })).toBeFocused()
})

test("tabs: cuộn ngang có nút cuộn, tab chọn bằng phím cuộn vào khung", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const s = section(page, "scroll")
  const list = s.getByRole("tablist")
  const left = s.getByRole("button", { name: "Scroll left" })
  const right = s.getByRole("button", { name: "Scroll right" })
  await expect(left).toBeDisabled()
  await expect(right).toBeEnabled()
  // Nút cuộn không nhận Tab: Tab đi thẳng vào tab đang chọn.
  expect(await right.getAttribute("tabindex")).toBe("-1")
  await right.click()
  await expect.poll(() => list.evaluate((e) => e.scrollLeft)).toBeGreaterThan(0)
  await expect(left).toBeEnabled()
  await list.getByRole("tab", { name: "Tháng 1", exact: true }).click()
  await page.keyboard.press("End")
  const last = list.getByRole("tab", { name: "Tháng 12" })
  await expect(last).toBeFocused()
  await expect(last).toBeInViewport()
  // Đường kẻ dưới vẫn còn (bóng trong ở khung ngoài), gạch tab chọn 2 px.
  expect(await s.locator("[data-slot=tabs-scroll]").evaluate((e) => getComputedStyle(e).boxShadow)).toContain("inset")
})

test("tabs: dưới 768 px hàng tab đổi thành Select, đổi ô là đổi panel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const s = section(page, "mobile")
  await expect(s.getByRole("tablist")).toBeHidden()
  const box = s.getByRole("combobox", { name: "Dự án" })
  await expect(box).toBeVisible()
  await expect(box).toHaveText(/Tổng quan/)
  expect(await box.evaluate((e) => (e as HTMLElement).offsetHeight)).toBe(40)
  await box.click()
  await page.getByRole("option", { name: "Cài đặt" }).click()
  await expect(openPanel(s)).toHaveText("Tên, quyền truy cập.")
  await expect(box).toHaveText(/Cài đặt/)
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(box).toBeHidden()
  await expect(s.getByRole("tab", { name: "Cài đặt" })).toHaveAttribute("aria-selected", "true")
})

test("tab Stable: disabled mờ 50%, chỉ icon vuông 36 (line đệm 10), số đếm xám ở line-filled-gray, line-outline khi chọn", async ({ page }) => {
  await page.goto("/review/tab")
  await page.waitForLoadState("networkidle")
  const disabled = page.locator("#disabled [data-slot=tabs-trigger]").first()
  await expect(disabled).toHaveCSS("opacity", "0.5")
  const icons = page.locator("#icon-only [data-slot=tabs-trigger]")
  for (const i of [0, 2, 6]) {
    const b = (await icons.nth(i).boundingBox())!
    expect([b.width, b.height]).toEqual([36, 36])
  }
  const badges = page.locator("#selected [data-slot=tabs-badge]")
  const color = (i: number) => badges.nth(i).evaluate((el) => getComputedStyle(el).color)
  const unselected = await page.locator("#default [data-slot=tabs-badge]").nth(4).evaluate((el) => getComputedStyle(el).color)
  expect(await color(4)).toBe(unselected)
  expect(await color(5)).toBe(unselected)
  expect(await color(3)).not.toBe(unselected)
})

test("tab divider Stable: vạch 1 px border-secondary, khung rộng 9, cao theo cỡ", async ({ page }) => {
  await page.goto("/review/tab-divider")
  await page.waitForLoadState("networkidle")
  for (const [id, h] of [["sm", 16], ["md", 20], ["lg", 24]] as const) {
    const sep = page.locator(`#${id} [data-slot=tabs-separator]`)
    const b = (await sep.boundingBox())!
    expect([b.width, b.height]).toEqual([1, h])
    await expect(sep).toHaveCSS("margin-left", "4px")
    await expect(sep).toHaveCSS("margin-right", "4px")
  }
  const ref = await page.evaluate(() => {
    const el = document.createElement("div")
    el.className = "bg-(--color-border-secondary)"
    document.body.append(el)
    const c = getComputedStyle(el).backgroundColor
    el.remove()
    return c
  })
  await expect(page.locator("#md [data-slot=tabs-separator]")).toHaveCSS("background-color", ref)
})

test("tabs: hàng dài hơn khung cuộn ngang trong hàng (không cần scrollButtons), tab đang chọn luôn trong khung", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  // Đủ chỗ: hàng không phải khung cuộn, vòng focus nằm ngoài tab như Figma.
  const list = section(page, "type").getByRole("tablist").nth(3)
  const last = list.getByRole("tab").last()
  await expect(list).toHaveCSS("overflow-x", "visible")
  await last.click()
  await page.keyboard.press("Home")
  await page.keyboard.press("End")
  await expect(last).toBeFocused()
  await expect(last.locator("[data-slot=tabs-trigger-content]")).not.toHaveCSS("box-shadow", "none")
  // Thu hẹp: hàng thành khung cuộn, tự cuộn tới tab đang chọn; vòng focus vẽ phía trong để không bị cắt.
  await page.setViewportSize({ width: 320, height: 900 })
  await expect(list).toHaveCSS("overflow-x", "auto")
  await expect
    .poll(async () => {
      const [l, t] = [(await list.boundingBox())!, (await last.boundingBox())!]
      return t.x >= l.x && t.x + t.width <= l.x + l.width + 0.5
    })
    .toBe(true)
  await expect(last.locator("[data-slot=tabs-trigger-content]")).toHaveCSS("outline-offset", "-2px")
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.keyboard.press("Home")
  await expect.poll(() => list.evaluate((e) => e.scrollLeft)).toBeLessThanOrEqual(4)
})

// Figma Tab (43:2412): nền và chữ của tab đang chọn, rồi đang chọn và đang trỏ. Họ line-filled, line-outline: nền ở ô bên trong.
const NONE = "transparent"
const SELECTED = [
  { type: "pill-brand", rest: "--color-bg-brand-primary-alt", hover: "--color-bg-brand-primary-alt", brand: true },
  { type: "pill-gray", rest: "--color-bg-tertiary", hover: "--color-bg-tertiary-hover" },
  { type: "line", rest: NONE, hover: NONE, brand: true },
  { type: "line-filled-brand", rest: "--color-bg-brand-primary-alt", hover: "--color-bg-brand-primary-alt", brand: true, inner: true },
  { type: "line-filled-gray", rest: "--color-bg-secondary", hover: "--color-bg-secondary-hover", inner: true },
  { type: "line-outline", rest: "--color-bg-primary", hover: "--color-bg-primary-hover", inner: true },
  { type: "track", rest: "--color-bg-primary-alt", hover: "--color-bg-primary-hover" },
  { type: "track-compact", rest: "--color-bg-primary-alt", hover: "--color-bg-primary-hover" },
] as const

for (const theme of ["light", "dark"] as const)
  test(`tabs (${theme}): trỏ vào tab đang chọn thì vẫn giữ nền, chữ của tab đang chọn`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.goto(PAGE)
    await page.waitForLoadState("networkidle")
    const color = (name: string) => (name === NONE ? "rgba(0, 0, 0, 0)" : token(page, name))
    for (const item of SELECTED) {
      const tab = section(page, "type").getByRole("tablist", { name: `Tabs ${item.type}`, exact: true }).getByRole("tab", { selected: true })
      const box = "inner" in item ? tab.locator("[data-slot=tabs-trigger-content]") : tab
      const text = "brand" in item ? "--color-text-brand-secondary" : "--color-text-secondary"
      expect(await background(box), item.type).toBe(await color(item.rest))
      expect(await textColor(tab), item.type).toBe(await color(text))
      await tab.hover()
      expect(await background(box), `${item.type}, đang trỏ`).toBe(await color(item.hover))
      expect(await textColor(tab), `${item.type}, đang trỏ`).toBe(await color("brand" in item ? `${text}-hover` : text))
    }
  })

test("tabs: nút cuộn không làm hàng cao thêm, nằm trong rãnh ở track; bấm một lần tới hết phần còn ngắn", async ({ page }) => {
  await page.goto("/review/tabs")
  await page.waitForLoadState("networkidle")
  const rows = page.locator("#scroll [data-slot=tabs-scroll]")
  await expect(rows).toHaveCount(15)
  await expect(page.locator("#scroll").getByRole("button", { name: "Scroll right" })).toHaveCount(15)
  // Theo Figma: cao của hàng, vị trí nút trái và tab đầu so với góc trên trái của hàng.
  const FIGMA: Record<string, [number, number, number, number, number]> = {
    "pill-brand/sm": [32, 0, 0, 36, 0],
    "pill-brand/md": [36, 0, 2, 36, 0],
    "pill-brand/lg": [40, 0, 4, 36, 0],
    "line/sm": [32, 0, -2, 36, 0],
    "line/md": [36, 0, -2, 36, 0],
    "line/lg": [40, 0, 0, 36, 0],
    "line-filled-brand/sm": [40, 0, 0, 36, 0],
    "line-filled-brand/md": [44, 0, 2, 36, 0],
    "line-filled-brand/lg": [48, 0, 4, 36, 0],
    "track/sm": [40, 4, 4, 40, 4],
    "track/md": [44, 4, 6, 40, 4],
    "track/lg": [52, 6, 10, 42, 6],
    "track-compact/sm": [32, 0, 0, 36, 0],
    "track-compact/md": [36, 0, 2, 36, 0],
    "track-compact/lg": [40, 0, 4, 36, 0],
  }
  const measured = await rows.evaluateAll((els) =>
    Object.fromEntries(
      els.map((el) => {
        const f = el.getBoundingClientRect()
        const list = el.querySelector<HTMLElement>("[data-slot=tabs-list]")!
        const b = el.querySelector("button:not([role=tab])")!.getBoundingClientRect()
        const t = el.querySelector("[role=tab]")!.getBoundingClientRect()
        return [`${list.dataset.type}/${list.dataset.size}`, [f.height, b.x - f.x, b.y - f.y, t.x - f.x, t.y - f.y].map(Math.round)]
      })
    )
  )
  expect(measured).toEqual(FIGMA)
  // Rãnh (nền, viền) ở khung ngoài, bao cả nút.
  const track = rows.filter({ has: page.getByRole("tablist", { name: "Scroll track md" }) })
  expect(await track.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)")
  expect(await track.getByRole("tablist").evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgba(0, 0, 0, 0)")
  // Khung cuộn cắt phần tràn ra ngoài, nên quanh tab phải còn 4 px cho bóng và vòng focus.
  expect(
    await track.getByRole("tab").first().evaluate((e) => e.getBoundingClientRect().y - e.closest("[role=tablist]")!.getBoundingClientRect().y)
  ).toBe(4)
  await track.getByRole("button", { name: "Scroll right" }).click()
  await expect(track.getByRole("button", { name: "Scroll right" })).toBeDisabled()
  await expect.poll(() => track.getByRole("tablist").evaluate((e) => Math.round(e.scrollWidth - e.clientWidth - e.scrollLeft))).toBe(0)
})

test("tabs line: chữ cách mép trên đúng 4 px như Figma, cả ba cỡ; nút cuộn canh giữa theo chữ", async ({ page }) => {
  await page.goto("/review/tabs")
  await page.waitForLoadState("networkidle")
  for (const [size, line] of [["sm", 20], ["md", 20], ["lg", 24]] as const) {
    const row = page.locator("#scroll [data-slot=tabs-scroll]", { has: page.getByRole("tablist", { name: `Scroll line ${size}`, exact: true }) })
    const measured = await row.evaluate((el) => {
      const tab = el.querySelector("[role=tab]")!
      const style = getComputedStyle(tab)
      const top = parseFloat(style.paddingTop)
      // Phần còn lại giữa hai đệm: bằng đúng một dòng chữ thì chữ mới đứng ngay dưới đệm trên.
      const line = tab.clientHeight - top - parseFloat(style.paddingBottom)
      const button = el.querySelector("button:not([role=tab])")!.getBoundingClientRect()
      return { top, line, off: button.y + button.height / 2 - (tab.getBoundingClientRect().y + top + line / 2) }
    })
    expect(measured, size).toEqual({ top: 4, line, off: 0 })
  }
})

test("tabs: đi bằng phím mũi tên trong hàng cuộn, tab đang focus luôn nằm trọn trong khung", async ({ page }) => {
  await page.goto("/review/tabs")
  await page.waitForLoadState("networkidle")
  for (const name of ["Scroll line md", "Scroll track md", "Scroll track-compact lg"]) {
    const list = page.getByRole("tablist", { name })
    await list.getByRole("tab").first().focus()
    for (const key of [...Array(6).fill("ArrowRight"), ...Array(6).fill("ArrowLeft")]) {
      await page.keyboard.press(key)
      await expect
        .poll(() =>
          list.evaluate((el) => {
            const f = el.getBoundingClientRect()
            const r = document.activeElement!.getBoundingClientRect()
            return Math.max(f.left - r.left, r.right - f.right) < 0.5
          })
        , { message: `${name}, ${key}`, timeout: 2000 })
        .toBe(true)
    }
    await expect(list.getByRole("tab").first()).toBeFocused()
  }
})
