import { expect, test, type Page } from "@playwright/test"

import { PAGES } from "./pages"

// WCAG 2.4.7: phần tử đang focus bằng bàn phím phải nhìn ra được. axe không kiểm việc này, và nhìn class cũng không đủ:
// viền có thể bị khung overflow-hidden cắt, bị outline-none tắt nét, bị một state khác đè. Nên chụp vùng quanh phần tử
// trước và sau khi focus rồi đếm điểm ảnh đổi, so với chu vi của nó: vòng dày 2 px khép kín cho khoảng 2 (phần tử nhỏ, góc
// bo lớn thì khoảng 1,6), vòng mất một cạnh thì xuống dưới 1,5.
const MIN_RATIO = 1.5
/** Dấu hiệu focus không phải vòng khép kín, tính bằng data-slot. */
const LOWER_RATIO: Record<string, number> = {
  // Một vạch đậm 2 px giữa vùng kéo rộng 24 px.
  "resizable-handle": 0.8,
  // Tab đang chọn kiểu gạch chân: cạnh dưới đã là gạch cùng màu với viền nên không tính là đổi.
  "tabs-trigger": 1.2,
}
/** Mỗi trang chỉ cần thử vài phần tử giống hệt nhau (cùng data-slot, cùng class). */
const PER_KIND = 2
/**
 * Phần tử có dấu hiệu focus riêng, không phải viền:
 * - ô của Search bar theo mẫu iOS, Android (Figma state=focused): con trỏ gõ cùng nút Cancel hoặc mũi tên quay lại;
 * - ô tìm của Command menu: chiếm cả hàng đầu bảng, con trỏ gõ cùng dòng đang trỏ ngay dưới;
 * - Skip link: nằm ngoài khung nhìn, focus mới hiện (skip-link.spec.ts).
 */
const OWN_SIGN = ["search-bar-input", "command-menu-input", "skip-link"]

// Các trang có ví dụ sống của component. Trang /view là các component đó ghép lại: kiểm một phần tử mỗi loại.
const DOCS = PAGES.filter((p) =>
  /^\/docs\/(components|ai-elements)\/|^\/(charts|typeset|create)$/.test(p)
)
const VIEWS = PAGES.filter((p) => p.startsWith("/view/"))

type Rect = { x: number; y: number; w: number; h: number }
/** parts: link gãy dòng có một mảnh trên mỗi dòng, viền ôm từng mảnh chứ không ôm khung chung. */
type Box = Rect & { parts?: Rect[] }

const FOCUSABLE =
  "a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex], [contenteditable=true]"

/** Gom phần tử nhận focus vào window.__targets, trả về số lượng. wholePage: cả thanh trên, mục lục, mã mẫu của trang docs. */
async function collect(page: Page, perKind: number, wholePage = false) {
  return page.evaluate(
    ({ selector, perKind, ownSign, wholePage }) => {
      // Mục tài liệu (cài đặt, mã mẫu, bảng API) là giao diện của trang docs, không phải ví dụ component.
      const DOC = [
        "installation",
        "usage",
        "composition",
        "comparison",
        "api-reference",
        "shadcn-diff",
      ]
      const root = wholePage
        ? document.body
        : (document.querySelector("#block") ?? document.querySelector("main")!)
      const inDocs = !wholePage && location.pathname.startsWith("/docs/")
      const seen = new Map<string, number>()
      const shown = [...root.querySelectorAll<HTMLElement>(selector)].filter(
        (el) => {
          if (inDocs) {
            const section = el
              .closest("section[aria-labelledby]")
              ?.getAttribute("aria-labelledby")
            if (!section || DOC.includes(section)) return false
          }
          if (
            el.matches(":disabled, [aria-hidden=true]") ||
            el.closest("[inert], pre") ||
            // Link trong vùng soạn thảo: con trỏ gõ đi qua, Tab không dừng ở đó.
            el.parentElement?.closest("[contenteditable=true]")
          )
            return false
          if (ownSign.includes(el.dataset.slot ?? "")) return false
          const box = el.getBoundingClientRect()
          return (
            box.width > 0 &&
            box.height > 0 &&
            el.checkVisibility({ checkVisibilityCSS: true })
          )
        }
      )
      // tabindex -1: chỉ tính khi là một mục của nhóm đi bằng phím mũi tên (cùng loại có mục Tab tới được).
      const roving = new Set(
        shown
          .filter((el) => el.tabIndex >= 0 && el.dataset.slot)
          .map((el) => el.dataset.slot)
      )
      const targets = shown.filter((el) => {
        if (el.tabIndex < 0 && !roving.has(el.dataset.slot)) return false
        const kind = [
          el.tagName,
          el.dataset.slot,
          el.className,
          el.parentElement?.dataset.slot,
        ].join("|")
        const count = seen.get(kind) ?? 0
        seen.set(kind, count + 1)
        return count < perKind
      })
      ;(window as unknown as { __targets: HTMLElement[] }).__targets = targets
      return targets.length
    },
    { selector: FOCUSABLE, perKind, ownSign: OWN_SIGN, wholePage }
  )
}

/** Đưa phần tử thứ i vào giữa màn hình, trả về khung của nó và những khung có thể mang viền thay nó. */
async function place(page: Page, i: number) {
  return page.evaluate((i) => {
    const el = (window as unknown as { __targets: HTMLElement[] }).__targets[i]
    if (!el.isConnected) return null
    ;(document.activeElement as HTMLElement | null)?.blur()
    el.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: "instant",
    })
    const rect = (r: DOMRect) => ({ x: r.x, y: r.y, w: r.width, h: r.height })
    const box = (e: Element): Box => rect(e.getBoundingClientRect())
    const parts = [...el.getClientRects()].map(rect)
    const boxes = [parts.length > 1 ? { ...box(el), parts } : box(el)]
    // Link phủ cả thẻ (::after tuyệt đối): viền ôm khung định vị gần nhất, dù khung đó cao hơn màn hình.
    const after = getComputedStyle(el, "::after")
    if (
      after.content !== "none" &&
      after.position === "absolute" &&
      getComputedStyle(el).position === "static" &&
      el.offsetParent
    )
      boxes.push(box(el.offsetParent))
    // Ô nhập, mục trong nhóm: viền ở khung bọc ngoài, cách vài lớp.
    for (
      let e = el.parentElement, n = 0;
      e && n < 5;
      e = e.parentElement, n++
    ) {
      const b = box(e)
      if (b.w > 1200 || b.h > 760) break
      boxes.push(b)
    }
    const section = el
      .closest("section[aria-labelledby]")
      ?.getAttribute("aria-labelledby")
    const name = (el.getAttribute("aria-label") || el.innerText || el.tagName)
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 40)
    return {
      boxes,
      slot: el.dataset.slot ?? "",
      label: `${section ? `#${section} ` : ""}${el.dataset.slot ?? el.tagName.toLowerCase()} "${name}"`,
    }
  }, i)
}

const focusTarget = (page: Page, i: number) =>
  page.evaluate((i) => {
    const el = (window as unknown as { __targets: HTMLElement[] }).__targets[i]
    el.focus({ preventScroll: true })
    if (document.activeElement !== el || !el.matches(":focus-visible"))
      return null
    // Còn viền mặc định của trình duyệt là component chưa có kiểu focus riêng: dự án cài về sẽ thấy viền mờ của shadcn.
    // Ô range ẩn của Slider thì nút kéo vẽ viền thay.
    return {
      ownStyle:
        getComputedStyle(el).outlineStyle !== "auto" ||
        el.matches("[type=range]"),
    }
  }, i)

/** Số điểm ảnh khác nhau trong từng khung (hai ảnh cùng cỡ, chụp từ góc clip). */
async function changed(
  page: Page,
  before: Buffer,
  after: Buffer,
  clip: Box,
  boxes: Box[]
) {
  if (before.equals(after)) return boxes.map(() => 0)
  return page.evaluate(
    async ({ before, after, clip, boxes }) => {
      const pixels = async (base64: string) => {
        const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
        const bitmap = await createImageBitmap(
          new Blob([bytes], { type: "image/png" })
        )
        const canvas = new OffscreenCanvas(
          bitmap.width,
          bitmap.height
        ).getContext("2d")!
        canvas.drawImage(bitmap, 0, 0)
        return canvas.getImageData(0, 0, bitmap.width, bitmap.height)
      }
      const [a, b] = await Promise.all([pixels(before), pixels(after)])
      const counts = boxes.map(() => 0)
      for (let y = 0; y < a.height; y++)
        for (let x = 0; x < a.width; x++) {
          const k = (y * a.width + x) * 4
          const d =
            Math.abs(a.data[k] - b.data[k]) +
            Math.abs(a.data[k + 1] - b.data[k + 1]) +
            Math.abs(a.data[k + 2] - b.data[k + 2])
          if (d <= 40) continue
          const px = clip.x + x
          const py = clip.y + y
          boxes.forEach((r, n) => {
            if (
              px >= r.x - 6 &&
              px <= r.x + r.w + 6 &&
              py >= r.y - 6 &&
              py <= r.y + r.h + 6
            )
              counts[n]++
          })
        }
      return counts
    },
    {
      before: before.toString("base64"),
      after: after.toString("base64"),
      clip,
      boxes,
    }
  )
}

/**
 * Chu vi phần nhìn thấy được trong màn hình 1280 × 900: cạnh nằm ngoài, hoặc sát mép tới mức viền (rộng 4 px ra ngoài) lọt ra
 * khỏi màn hình thì không tính.
 */
function visiblePerimeter({ x, y, w, h, parts }: Box): number {
  if (parts) return parts.reduce((sum, p) => sum + visiblePerimeter(p), 0)
  const width = Math.max(0, Math.min(x + w, 1280) - Math.max(x, 0))
  const height = Math.max(0, Math.min(y + h, 900) - Math.max(y, 0))
  const sides = [
    y >= 4 && width,
    y + h <= 896 && width,
    x >= 4 && height,
    x + w <= 1276 && height,
  ]
  return sides.reduce<number>((sum, side) => sum + Number(side), 0)
}

async function weakFocus(page: Page, perKind: number, wholePage = false) {
  const weak: string[] = []
  const total = await collect(page, perKind, wholePage)
  for (let i = 0; i < total; i++) {
    const target = await place(page, i)
    if (!target) continue
    const left = Math.max(
      0,
      Math.floor(Math.min(...target.boxes.map((b) => b.x)) - 6)
    )
    const top = Math.max(
      0,
      Math.floor(Math.min(...target.boxes.map((b) => b.y)) - 6)
    )
    const right = Math.min(
      1280,
      Math.ceil(Math.max(...target.boxes.map((b) => b.x + b.w)) + 6)
    )
    const bottom = Math.min(
      900,
      Math.ceil(Math.max(...target.boxes.map((b) => b.y + b.h)) + 6)
    )
    const clip = { x: left, y: top, w: right - left, h: bottom - top }
    if (clip.w < 3 || clip.h < 3) continue
    const shot = () =>
      page.screenshot({
        clip: { x: clip.x, y: clip.y, width: clip.w, height: clip.h },
      })
    const before = await shot()
    // Phần tử không giữ focus (nhường cho mục bên trong) hoặc không vẽ viền khi focus bằng lệnh thì bỏ qua.
    const focused = await focusTarget(page, i)
    if (!focused) continue
    if (!focused.ownStyle)
      weak.push(`${target.label}: không có kiểu focus riêng`)
    const counts = await changed(page, before, await shot(), clip, target.boxes)
    const ratio = Math.max(
      ...counts.map(
        (n, k) => n / Math.max(1, visiblePerimeter(target.boxes[k]))
      )
    )
    if (ratio < (LOWER_RATIO[target.slot] ?? MIN_RATIO))
      weak.push(`${target.label}: ${ratio.toFixed(2)}`)
  }
  return weak
}

async function open(page: Page, path: string) {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(path)
  await page.waitForLoadState("networkidle")
  // Tắt chuyển động để ảnh sau khi focus là ảnh cuối; ẩn tooltip vì nó hiện theo focus, dễ bị tính nhầm là viền.
  await page.addStyleTag({
    content: `*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important }
      [data-slot=tooltip-positioner], [data-slot=tooltip-content], nextjs-portal { display: none !important }`,
  })
  // Một phím bất kỳ để trình duyệt coi người dùng đang đi bằng bàn phím (:focus-visible).
  await page.keyboard.press("Tab")
}

// Thanh trên, mục lục, hộp mã, bảng, link chữ của trang docs dùng viền chung khai ở globals.css: thử một trang là đủ.
test("thấy phần tử đang focus: giao diện của trang tài liệu", async ({
  page,
}) => {
  await open(page, "/docs/components/label")
  expect(await weakFocus(page, 1, true)).toEqual([])
})

for (const path of DOCS)
  test(`thấy phần tử đang focus: ${path}`, async ({ page }) => {
    await open(page, path)
    expect(await weakFocus(page, PER_KIND)).toEqual([])
  })

for (const path of VIEWS)
  test(`thấy phần tử đang focus: ${path}`, async ({ page }) => {
    await open(page, path)
    expect(await weakFocus(page, 1)).toEqual([])
  })
