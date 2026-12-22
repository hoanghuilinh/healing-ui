import { expect, test } from "@playwright/test"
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
