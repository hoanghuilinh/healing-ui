import { expect, test, type Locator } from "@playwright/test"

import { token } from "./colors"
import { hydrated, ready } from "./hydrated"
import { recordRowScrolls } from "./row-scrolls"
import { settled } from "./settled"
import { standOn } from "./stand-on"

// Hành vi Navigation menu: mục active có aria-current, cao 32 (app) và 28 (website), nút mở panel có aria-expanded,
// panel có thẻ liên kết rộng 320, Esc đóng và trả focus. Số đo: docs/mapping/navigation-menu.md.
const PAGE = "/docs/components/navigation-menu"

test("navigation-menu: cỡ mục, active, mở panel bằng phím, Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const app = page.getByRole("navigation", { name: "Ứng dụng" })
  const active = app.getByRole("link", { name: "Tổng quan" })
  await expect(active).toHaveAttribute("aria-current", "page")
  expect((await active.boundingBox())?.height).toBe(32)
  expect(await active.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  expect(await app.getByRole("link", { name: "Dự án" }).evaluate((el) => getComputedStyle(el).fontWeight)).toBe("500")

  const web = page.getByRole("navigation", { name: "Website" })
  expect((await web.getByRole("button", { name: "Sản phẩm" }).boundingBox())?.height).toBe(28)

  const trigger = app.getByRole("button", { name: "Sản phẩm" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  const card = page.getByRole("link", { name: /Phân tích/ })
  await expect(card).toBeVisible()
  await expect.poll(async () => (await card.boundingBox())?.width).toBe(320)
  await page.keyboard.press("Escape")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).toBeFocused()
})

test("navigation-menu: chữ đệm 2, mũi tên 16, icon thẻ đậm khi hover (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const app = page.getByRole("navigation", { name: "Ứng dụng" })
  const trigger = app.getByRole("button", { name: "Sản phẩm" })
  // Figma Nav button: Text padding 0 2; mũi tên chevron 16 (icon trước chữ 20).
  await expect(trigger.locator("[data-slot=navigation-menu-label]")).toHaveCSS("padding-left", "2px")
  await expect(trigger.locator("[data-slot=navigation-menu-chevron]")).toHaveCSS("width", "16px")
  // Chỉ rê chuột, không bấm: rê vào quá nửa giây rồi mới nhấn thì Base UI hiểu là đóng, máy chậm là khung vừa mở đã mất.
  await trigger.hover()
  const card = page.getByRole("link", { name: /Phân tích/ })
  await expect(card).toBeVisible()
  // Khung còn đang mở thì Playwright cuộn trang để thử lại, khung hết chỗ liền lật lên trên và chuột rơi ra ngoài thẻ.
  await settled(card)
  const icon = card.locator("svg").first()
  const before = await icon.evaluate((el) => getComputedStyle(el).color)
  await card.hover()
  await expect.poll(() => icon.evaluate((el) => getComputedStyle(el).color)).not.toBe(before)
})

// variant line: hàng liên kết trông như Tab type line, size md (Figma 43:2412). Trang thử: /review/nav-line.
const LINE = "/review/nav-line"

test("navigation-menu line: số đo và màu theo Figma, trỏ vào mục khác thì có gạch xám", async ({ page }) => {
  await page.goto(LINE)
  await hydrated(page)
  const row = page.getByRole("navigation", { name: "Short" })
  const list = row.locator("[data-slot=navigation-menu-list]")
  const items = await row.locator("a, button").evaluateAll((els) =>
    els.map((el) => {
      const label = el.querySelector("[data-slot=navigation-menu-label]")!
      const [box, text, frame, first, last] = [el, label, el.closest("ul")!, el.firstElementChild!, el.lastElementChild!].map((part) =>
        part.getBoundingClientRect()
      ) as [DOMRect, DOMRect, DOMRect, DOMRect, DOMRect]
      return {
        x: box.x,
        right: box.right,
        height: box.height,
        top: text.y - box.y,
        line: text.height,
        toBottom: frame.bottom - box.bottom,
        // Gạch dưới dài hơn chữ, icon 2 mỗi bên.
        sides: [first.x - box.x, box.right - last.right].map(Math.round),
      }
    })
  )
  for (const item of items) expect(item).toMatchObject({ height: 36, top: 4, line: 20, toBottom: 0, sides: [2, 2] })
  for (const [i, item] of items.slice(1).entries()) expect(item.x - items[i]!.right).toBeCloseTo(12, 1)
  // Đường kẻ chạy suốt bề ngang của chỗ đặt.
  expect((await list.boundingBox())?.width).toBe((await row.locator("..").boundingBox())!.width - 40)
  expect(await list.evaluate((el) => getComputedStyle(el).boxShadow)).toContain(await token(page, "--color-border-secondary"))

  const [current, other] = [row.getByRole("link", { name: "Overview" }), row.getByRole("link", { name: "Members" })]
  await expect(current).toHaveAttribute("aria-current", "page")
  await expect(current).toHaveCSS("border-bottom-width", "2px")
  await expect(current).toHaveCSS("border-bottom-color", await token(page, "--color-fg-brand-primary"))
  await expect(current).toHaveCSS("color", await token(page, "--color-text-brand-secondary"))
  await expect(current).toHaveCSS("font-weight", "600")
  await expect(current.locator("svg")).toHaveCSS("color", await token(page, "--color-fg-brand-secondary-hover"))
  await expect(other).toHaveCSS("border-bottom-color", "rgba(0, 0, 0, 0)")
  await expect(other).toHaveCSS("color", await token(page, "--color-text-quaternary"))
  await other.hover()
  await expect(other).toHaveCSS("border-bottom-color", await token(page, "--color-border-primary"))
  await expect(other).toHaveCSS("color", await token(page, "--color-text-secondary"))
  // Trỏ vào trang hiện tại: chữ sẫm thêm, gạch vẫn màu brand.
  await current.hover()
  await expect(current).toHaveCSS("color", await token(page, "--color-text-brand-secondary-hover"))
  await expect(current).toHaveCSS("border-bottom-color", await token(page, "--color-fg-brand-primary"))
  // Mục bị khoá: mờ, trỏ vào không đổi gì.
  const locked = row.getByRole("button", { name: "Locked" })
  await expect(locked).toHaveCSS("opacity", "0.5")
  await locked.hover()
  // Màu đổi dần: chờ hết chuyển động rồi mới xem có đổi không.
  await settled(locked)
  await expect(locked).toHaveCSS("border-bottom-color", "rgba(0, 0, 0, 0)")
  await expect(locked).toHaveCSS("color", await token(page, "--color-text-quaternary"))
})

test("navigation-menu line: là liên kết trong nav, mũi tên đi giữa các mục, mục có khung vẫn mở được", async ({ page }) => {
  await page.goto(LINE)
  await hydrated(page)
  const row = page.getByRole("navigation", { name: "Short" })
  await expect(row.getByRole("tab")).toHaveCount(0)
  await row.getByRole("link", { name: "Overview" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(row.getByRole("link", { name: "Members" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  const more = row.getByRole("button", { name: "More" })
  await expect(more).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(more).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("link", { name: "Billing" }).first()).toBeVisible()
  // Khung đang mở thì chữ của mục sẫm như lúc trỏ, dù con trỏ ở chỗ khác.
  await expect(more).toHaveCSS("color", await token(page, "--color-text-secondary"))
})

test("navigation-menu line: hàng dài hơn khung thì cuộn ngang, trang hiện tại luôn nằm trọn trong khung", async ({ page }) => {
  await recordRowScrolls(page, "[data-slot=navigation-menu-list]")
  await page.goto(LINE)
  await hydrated(page)
  const row = page.getByRole("navigation", { name: "Long" })
  const list = row.locator("[data-slot=navigation-menu-list]")
  const hidden = (name: string) =>
    row.getByRole("link", { name }).evaluate((el) => {
      const [box, frame] = [el.getBoundingClientRect(), el.closest("ul")!.getBoundingClientRect()]
      return Math.max(frame.left - box.left, box.right - frame.right, 0)
    })
  const hasRing = (link: Locator) =>
    link.evaluate((el) => /rgba?\((?!0, 0, 0, 0\))/.test(getComputedStyle(el).boxShadow))
  expect(await list.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  // Mở trang ở mục cuối: hàng đứng sẵn ở đó, không trượt đi trước mắt người xem, trang không cuộn.
  await expect(page.locator("html")).toHaveAttribute("data-scrolls", /^instant( instant)*$/)
  await expect.poll(() => hidden("Billing")).toBeLessThan(1)
  expect(await hidden("Overview")).toBeGreaterThan(100)
  expect(await page.evaluate(() => [scrollX, scrollY])).toEqual([0, 0])
  // Trang đổi từ nơi khác: hàng trượt theo.
  // Bấm bằng phím: vừa bấm chuột vào nút thì Shift Tab của Safari đứng yên ở nút đó, trang trống cũng vậy.
  await standOn(page.getByRole("button", { name: "Go to Overview" }))
  await page.keyboard.press("Enter")
  await expect(row.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page")
  await expect.poll(() => hidden("Overview")).toBeLessThan(1)
  await expect(page.locator("html")).toHaveAttribute("data-scrolls", /smooth$/)
  // Vòng focus nằm trong mục, không bị khung cuộn cắt; hàng ngắn vẫn dùng vòng ngoài.
  await page.keyboard.press("Shift+Tab")
  const last = row.getByRole("link", { name: "Billing" })
  await expect(last).toBeFocused()
  // Đọc từng phần: các bản Chrome xếp chữ của outline theo thứ tự khác nhau.
  await expect(last).toHaveCSS("outline-color", await token(page, "--color-focus-ring"))
  await expect(last).toHaveCSS("outline-style", "solid")
  await expect(last).toHaveCSS("outline-width", "2px")
  await expect(last).toHaveCSS("outline-offset", "-2px")
  expect(await hasRing(last)).toBe(false)
  await expect.poll(() => hidden("Billing")).toBeLessThan(1)
  const short = page.getByRole("navigation", { name: "Short" }).getByRole("link", { name: "Members" })
  await short.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(short).toHaveCSS("outline-style", "none")
  await expect.poll(() => hasRing(short)).toBe(true)
  // Không thấy thanh cuộn.
  await expect(list).toHaveCSS("scrollbar-width", "none")
})

test("navigation-menu line: tương phản cao vẫn có đường kẻ của hàng, chỉ trang hiện tại có gạch", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" })
  await page.goto(LINE)
  await hydrated(page)
  const row = page.getByRole("navigation", { name: "Short" })
  const line = (name: string) => row.getByRole("link", { name }).evaluate((el) => getComputedStyle(el).borderBottomColor)
  const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(await line("Members")).toBe(canvas)
  expect(await line("Overview")).not.toBe(canvas)
  const list = row.locator("[data-slot=navigation-menu-list]")
  await expect(list).toHaveCSS("border-bottom-width", "1px")
  await expect(list).toHaveCSS("border-bottom-style", "solid")
})
