import { expect, test, type Page } from "@playwright/test"

import { PAGES } from "./pages"

// HTML từ máy chủ phải đúng bố cục ngay từ khung hình đầu. Component chọn bố cục, số cột, chỗ đứng bằng JavaScript thì điện thoại
// vẽ bản desktop trước rồi mới nhảy sang bản hẹp, nội dung bên dưới trôi đi đúng lúc người dùng sắp bấm. Mở mỗi trang hai lần:
// một lần chặn mọi tệp script (đúng hình trước khi JavaScript chạy), một lần bình thường, rồi so chỗ của từng phần.
const DOCS = PAGES.filter((p) => /^\/docs\/(components|ai-elements)\//.test(p))

/** Phần chỉ trình duyệt mới biết. Khung bao quanh vẫn được đo, nên phần này không được làm khung cao thêm hay đổi chỗ. */
const LATE = [
  // Ảnh tải xong thay chữ cái đầu của tên.
  "[data-slot=avatar-image], [data-slot=avatar-fallback]",
  // Số chấm bằng số slide đo được.
  "[data-slot=carousel-indicators], [data-slot=carousel-indicators] *",
  // Nút hút màu chỉ có ở vài trình duyệt, thanh màu cạnh nó hẹp lại.
  "[data-slot=color-picker-eyedropper]",
  "[data-slot=color-picker-hue], [data-slot=color-picker-hue] *",
  "[data-slot=color-picker-alpha], [data-slot=color-picker-alpha] *",
  // Nút nổi "tới tin mới nhất" hiện khi còn tin ở dưới.
  "[data-slot=message-scroller-button], [data-slot=message-scroller-button] *",
  // Thanh cuộn nằm trong rãnh đã chừa sẵn.
  "[data-slot=scroll-area-scrollbar], [data-slot=scroll-area-thumb]",
  // Nút cuộn chỉ hiện khi hàng tab dài hơn khung.
  "[data-slot=tabs-scroll] *",
  // Nút phụ đề, toàn màn hình tuỳ tệp và trình duyệt, thanh thời gian cạnh nó hẹp lại.
  "[data-slot=video-actions-bar] *",
  // Hình của biểu đồ vẽ sau khi đo khung.
  "[data-slot=chart-container] *",
].join()

/** Phím ⌘ hay Ctrl theo máy người dùng; máy chủ ghi ⌘. */
const MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"

/** Chỗ thấy trên trang, chỗ trong nội dung cuộn, bề rộng và chiều cao, đang có hoạt ảnh. */
type Box = {
  seen: number[]
  inner: number[]
  size: number[]
  moving: boolean
}

/**
 * React gắn từng phần của trang vào lúc khác nhau, phần nằm trong Suspense gắn sau cùng, có khi sau cả "networkidle". Phần chưa
 * gắn vẫn là HTML của máy chủ: đo lúc đó thì hai lần luôn giống nhau. Chờ mọi phần được gắn rồi thêm một nhịp cho effect chạy.
 */
async function hydrated(page: Page) {
  await page.waitForFunction(() => {
    const parts = document.querySelectorAll(
      "section[aria-labelledby=examples] [data-slot]"
    )
    return (
      parts.length > 0 &&
      [...parts].every((el) =>
        Object.keys(el).some((key) => key.startsWith("__reactFiber"))
      )
    )
  })
  await page.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTimeout(done, 100))
        )
      )
  )
}

async function boxes(page: Page, path: string, scripts: boolean) {
  if (!scripts) await page.route(/\/_next\/static\/.*\.js/, (r) => r.abort())
  await page.goto(path, { waitUntil: "load" })
  if (scripts) {
    await page.waitForLoadState("networkidle")
    await hydrated(page)
  }
  // React ghép các phần gửi sau vào trang bằng script nằm ngay trong HTML: chờ ghép xong mới đo.
  await page.waitForFunction(
    () => !document.querySelector("template[id^='B:']")
  )
  await page.evaluate(() => document.fonts.ready)
  return page.evaluate((late) => {
    const root = document.querySelector("section[aria-labelledby=examples]")!
    const origin = root.getBoundingClientRect()
    const count: Record<string, number> = {}
    const out: Record<string, Box> = {}
    for (const el of root.querySelectorAll<HTMLElement>("[data-slot]")) {
      const r = el.getBoundingClientRect()
      if (!el.checkVisibility() || !r.width || !r.height || el.matches(late))
        continue
      const [x, y] = [r.left - origin.left, r.top - origin.top]
      let [left, top] = [0, 0]
      for (let a = el.parentElement; a && a !== root; a = a.parentElement) {
        left += a.scrollLeft
        top += a.scrollTop
      }
      const slot = el.dataset.slot!
      const key = `${slot} ${(count[slot] = (count[slot] ?? 0) + 1)}`
      out[key] = {
        seen: [x, y],
        inner: [x + left, y + top],
        size: [r.width, r.height],
        moving: el
          .getAnimations()
          .some((animation) => animation.timeline === document.timeline),
      }
    }
    return out
  }, LATE)
}

const near = (a: number[], b: number[]) =>
  a.every((v, i) => Math.abs(v - b[i]) <= 3)
const text = ({ seen, size }: Box) =>
  `[${[...seen, ...size].map(Math.round).join(", ")}]`

for (const width of [390, 1360])
  for (const path of DOCS)
    test(`vẽ đúng ngay từ máy chủ ở ${width} px: ${path}`, async ({
      browser,
    }) => {
      const open = async (scripts: boolean) => {
        const page = await browser.newPage({
          viewport: { width, height: 900 },
          reducedMotion: "reduce",
          userAgent: MAC,
        })
        const result = await boxes(page, path, scripts)
        await page.close()
        return result
      }
      const before = await open(false)
      const after = await open(true)
      expect(Object.keys(before).length).toBeGreaterThan(0)
      const moved = Object.keys({ ...before, ...after }).flatMap((key) => {
        const [a, b] = [before[key], after[key]]
        // Đang quay, đang hiện dần thì khung bao đổi từng khung hình.
        if (a?.moving || b?.moving) return []
        if (!a) return [`${key}: hiện thêm ${text(b)}`]
        if (!b) return [`${key}: biến mất ${text(a)}`]
        // Khung tự cuộn tới 8 giờ sáng hay tin mới nhất thì chỗ trong nội dung cuộn vẫn như cũ.
        const still = near(a.seen, b.seen) || near(a.inner, b.inner)
        return still && near(a.size, b.size)
          ? []
          : [`${key}: ${text(a)} thành ${text(b)}`]
      })
      expect(moved.slice(0, 8)).toEqual([])
    })
