import { expect, test } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { hydrated } from "./hydrated"

// Phần hình của block không có chữ nên phép thử về chữ, về chiều cao trang không thấy khi nó hỏng. Bốn lỗi từng nằm im nhiều tuần:
// 1. Khung điện thoại, thẻ có tỉ lệ riêng (aspect-ratio) đứng trong hàng flex thì bị ép cao bằng hàng: phải có items-start.
// 2. Logo, hình vẽ chỉ có nét (stroke) mà cả thẻ svg lẫn hình không đặt fill thì trình duyệt tô đen phần trong.
// 3. Hai nửa flex-1 mà một bên có đệm thì không bằng nhau: dùng grid hai cột, hoặc w-1/2 kèm flex-none.
// 4. Luật đổi cả logo sang một màu (giao diện tối, nền brand) tô luôn phần trong của hình chỉ có nét: tách luật fill và stroke.
const WIDTHS = [1440, 768, 393]
const GROUPS = 10

for (let group = 0; group < GROUPS; group++) {
  const pages = BLOCK_VIEW_PAGES.filter((_, i) => i % GROUPS === group)
  test(
    `hình trong block không méo, không bị tô đen, hai nửa bằng nhau (${group + 1}/${GROUPS})`,
    {
      tag: "@chromium",
    },
    async ({ page }) => {
      test.slow()
      const wrong: string[] = []
      for (const path of pages) {
        await page.setViewportSize({ width: WIDTHS[0]!, height: 960 })
        await page.goto(path)
        await hydrated(page)
        for (const width of WIDTHS) {
          await page.setViewportSize({ width, height: 960 })
          const found = await page.evaluate((desktop) => {
            const out: string[] = []
            const name = (el: Element) =>
              `${el.tagName.toLowerCase()} ${(el.getAttribute("data-slot") ?? el.getAttribute("class") ?? "").slice(0, 60)}`
            for (const el of document.querySelectorAll<HTMLElement>(
              "#block *"
            )) {
              const style = getComputedStyle(el)
              const parent = el.parentElement!
              const box = getComputedStyle(parent)
              if (
                /\d+ \/ \d/.test(style.aspectRatio) &&
                el.offsetHeight &&
                /flex/.test(box.display)
              ) {
                const before = el.offsetHeight
                const inline = el.getAttribute("style")
                if (box.flexDirection.startsWith("row"))
                  el.style.alignSelf = "flex-start"
                else el.style.flex = "none"
                const free = el.offsetHeight
                if (inline === null) el.removeAttribute("style")
                else el.setAttribute("style", inline)
                if (Math.abs(free - before) > 2)
                  out.push(`bị ép ${before} thay vì ${free}: ${name(el)}`)
              }
              if (
                !desktop ||
                !/flex/.test(style.display) ||
                !style.flexDirection.startsWith("row") ||
                el.offsetWidth < 600
              )
                continue
              const halves = [...el.children].filter((child) => {
                const s = getComputedStyle(child)
                return (
                  s.position !== "absolute" &&
                  s.flexGrow === "1" &&
                  /^0(px|%)$/.test(s.flexBasis)
                )
              })
              if (halves.length !== 2) continue
              const [padA, padB] = halves.map((half) => {
                const { paddingLeft, paddingRight } = getComputedStyle(half)
                return parseFloat(paddingLeft) + parseFloat(paddingRight)
              })
              // Đệm bằng nhau mà vẫn lệch là do chữ bên trong dài ngắn khác nhau (nút Previous, Next của Pagination).
              if (padA === padB) continue
              const [a, b] = halves.map((h) => h.getBoundingClientRect().width)
              if (Math.abs(a! - b!) > 3)
                out.push(
                  `hai nửa ${Math.round(a!)} và ${Math.round(b!)}: ${name(el)}`
                )
            }
            if (!desktop) return out
            for (const svg of document.querySelectorAll("#block svg"))
              for (const el of svg.querySelectorAll(
                "path, circle, rect, ellipse, polygon, polyline, text"
              )) {
                if (
                  el.closest(
                    "defs, clipPath, mask, pattern, symbol, .recharts-wrapper"
                  )
                )
                  continue
                const s = getComputedStyle(el)
                if (s.fill !== "rgb(0, 0, 0)" || s.fillOpacity === "0") continue
                let given = false
                for (
                  let at: Element | null = el;
                  at && at !== svg.parentElement;
                  at = at.parentElement
                )
                  if (
                    at.hasAttribute("fill") ||
                    (at as SVGElement).style.fill ||
                    /\bfill-/.test(at.getAttribute("class") ?? "")
                  )
                    given = true
                const { width, height } = el.getBoundingClientRect()
                if (!given && width && height)
                  out.push(`không ai đặt fill: ${name(el)} trong ${name(svg)}`)
              }
            return out
          }, width === WIDTHS[0])
          wrong.push(...new Set(found.map((f) => `${path} ${width}: ${f}`)))
        }
        for (const theme of ["light", "dark"]) {
          const filled = await page.evaluate((theme) => {
            document.documentElement.classList.toggle("dark", theme === "dark")
            return [...document.querySelectorAll("#block svg [stroke]")]
              .filter((el) => {
                if (el.closest("defs, clipPath, mask, pattern, symbol"))
                  return false
                for (
                  let at: Element | null = el;
                  at && at.tagName !== "svg";
                  at = at.parentElement
                )
                  if (
                    at.hasAttribute("fill") ||
                    (at as SVGElement).style.fill ||
                    /\bfill-/.test(at.getAttribute("class") ?? "")
                  )
                    return false
                return getComputedStyle(el).fill !== "none"
              })
              .map((el) => el.closest("svg")!.outerHTML.slice(0, 90))
          }, theme)
          wrong.push(
            ...new Set(
              filled.map((f) => `${path} ${theme}, nét bị tô đặc: ${f}`)
            )
          )
        }
      }
      expect(wrong).toEqual([])
    }
  )
}
