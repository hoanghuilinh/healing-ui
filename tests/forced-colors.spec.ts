import { expect, test, type Locator, type Page } from "@playwright/test"

import { DOCS, open, weakFocus } from "./focus-pixels"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Windows "Contrast themes" (forced-colors): trình duyệt bỏ box-shadow và gradient, thay màu nền, màu chữ bằng vài màu hệ
// thống. Khung vẽ bằng bóng, trạng thái chỉ khác màu nền đều biến mất nếu component không khai thêm viền. axe không kiểm
// việc này, nên mỗi trang chụp hai lần rồi so: giao diện thường và tương phản cao.

declare global {
  interface Window {
    /** Giải mã ảnh chụp ngay trong trang, khỏi thêm thư viện đọc PNG. */
    readPixels: (png: string) => Promise<ImageData>
    frameTargets?: HTMLElement[]
  }
}

test.beforeEach(({ page }) =>
  page.addInitScript(() => {
    window.readPixels = async (png) => {
      const bytes = Uint8Array.from(atob(png), (c) => c.charCodeAt(0))
      const bitmap = await createImageBitmap(
        new Blob([bytes], { type: "image/png" })
      )
      const { width, height } = bitmap
      const canvas = new OffscreenCanvas(width, height).getContext("2d")!
      canvas.drawImage(bitmap, 0, 0)
      return canvas.getImageData(0, 0, width, height)
    }
  })
)

const forcedColors = (page: Page) =>
  page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" })

const picture = async (page: Page) =>
  (await page.screenshot()).toString("base64")

/** Màu hệ thống viết thành rgb, để so với màu trình duyệt vẽ. */
const system = (page: Page, name: string) =>
  page.evaluate((name) => {
    const probe = document.createElement("i")
    probe.style.cssText = `forced-color-adjust:none;background:${name}`
    document.body.append(probe)
    const color = getComputedStyle(probe).backgroundColor
    probe.remove()
    return color
  }, name)

/** Kéo cửa sổ cao bằng trang để chụp một lần được cả trang. */
async function wholePage(page: Page) {
  const height = await page.evaluate(() =>
    Math.min(12000, document.documentElement.scrollHeight)
  )
  await page.setViewportSize({ width: 1280, height: Math.max(900, height) })
}

/** Khung không cần giữ, tính bằng data-slot. */
const NO_FRAME = [
  // Ảnh có màu của chính nó.
  "aspect-ratio",
  "carousel-content",
  // Quầng nền quanh đĩa: viền nằm ở đĩa bên trong.
  "featured-icon",
  "featured-icon-background",
  // Hình nhỏ nằm trong Badge, Avatar đã có viền.
  "badge-avatar",
  "avatar-badge",
]

type Frame = { label: string; sides: (number | null)[] }

/**
 * Đo khung của các phần tử khớp selector có tự vẽ nền, viền hoặc bóng. Mỗi cạnh lấy 15 điểm, tính tỉ lệ điểm có màu đổi ít
 * nhất threshold khi đi từ ngoài vào trong; null là cạnh trùng hoặc nằm ngoài mép khung cắt (thuộc về khung đó). Lần gọi
 * đầu gom phần tử, lần sau đo lại đúng các phần tử ấy.
 */
async function frames(page: Page, selector: string, threshold: number) {
  return page.evaluate(
    async ({ png, selector, threshold, skip }): Promise<Frame[]> => {
      const paints = (s: CSSStyleDeclaration) =>
        !/^(transparent|rgba\(.*, 0\)|.*\/ 0\))$/.test(s.backgroundColor) ||
        s.backgroundImage !== "none" ||
        s.boxShadow !== "none" ||
        parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth) > 0
      window.frameTargets ??= [
        ...document.querySelectorAll<HTMLElement>(selector),
      ].filter((el) => {
        const { width, height } = el.getBoundingClientRect()
        if (width < 8 || height < 8 || skip.includes(el.dataset.slot!))
          return false
        if (el.closest("svg, pre, .sr-only")) return false
        const shown = { checkVisibilityCSS: true, opacityProperty: true }
        if (!el.checkVisibility(shown)) return false
        return [undefined, "::before", "::after"].some((pseudo) => {
          const s = getComputedStyle(el, pseudo)
          const drawn =
            !pseudo || (s.content !== "none" && s.position === "absolute")
          return drawn && paints(s)
        })
      })

      const { data, width, height } = await window.readPixels(png)
      type Point = [number, number]
      const visibleShare = (lines: Point[][]) => {
        const known = lines.filter((line) =>
          line.every(([x, y]) => x >= 0 && y >= 0 && x < width && y < height)
        )
        if (known.length === 0) return null
        const changed = known.filter((line) => {
          const [first, ...rest] = line.map(
            ([x, y]) => (Math.floor(y) * width + Math.floor(x)) * 4
          )
          return rest.some(
            (k) =>
              Math.abs(data[k] - data[first]) +
                Math.abs(data[k + 1] - data[first + 1]) +
                Math.abs(data[k + 2] - data[first + 2]) >=
              threshold
          )
        })
        return changed.length / known.length
      }

      const ACROSS = [-3, -2, -1, 0, 1, 2, 3]
      const ALONG = Array.from({ length: 15 }, (_, i) => (i + 0.5) / 15)
      const across = (points: number[], at: (t: number, o: number) => Point) =>
        visibleShare(points.map((t) => ACROSS.map((o) => at(t, o))))
      return window.frameTargets.map((el) => {
        const r = el.getBoundingClientRect()
        const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
        // Chừa góc bo: chỉ đo phần thẳng của cạnh.
        const corner = Math.max(
          4,
          Math.min(radius, r.width / 2, r.height / 2) * 0.6
        )
        const xs = ALONG.map((t) => r.x + corner + (r.width - 2 * corner) * t)
        const ys = ALONG.map((t) => r.y + corner + (r.height - 2 * corner) * t)
        const clip = { left: -1e9, top: -1e9, right: 1e9, bottom: 1e9 }
        for (
          let p = el.parentElement;
          p && p !== document.body;
          p = p.parentElement
        ) {
          const { overflowX, overflowY } = getComputedStyle(p)
          if (!/hidden|clip|auto|scroll/.test(overflowX + overflowY)) continue
          const q = p.getBoundingClientRect()
          clip.left = Math.max(clip.left, q.left + 0.5)
          clip.top = Math.max(clip.top, q.top + 0.5)
          clip.right = Math.min(clip.right, q.right - 0.5)
          clip.bottom = Math.min(clip.bottom, q.bottom - 0.5)
        }
        const section = el
          .closest("section[aria-labelledby]")
          ?.getAttribute("aria-labelledby")
        const text = el.innerText?.trim().replace(/\s+/g, " ").slice(0, 30)
        return {
          label: `#${section} ${el.dataset.slot} "${text}" ${Math.round(r.width)}×${Math.round(r.height)}`,
          sides: [
            r.top > clip.top ? across(xs, (x, o) => [x, r.top + o]) : null,
            r.right < clip.right
              ? across(ys, (y, o) => [r.right - 1 - o, y])
              : null,
            r.bottom < clip.bottom
              ? across(xs, (x, o) => [x, r.bottom - 1 - o])
              : null,
            r.left > clip.left ? across(ys, (y, o) => [r.left + o, y]) : null,
          ],
        }
      })
    },
    { png: await picture(page), selector, threshold, skip: NO_FRAME }
  )
}

const SIDES = ["trên", "phải", "dưới", "trái"]

/** Phần tử có khung (ít nhất ba cạnh thấy được) ở giao diện thường mà mất từ hai cạnh trở lên ở tương phản cao. */
function lostFrames(normal: Frame[], forced: Frame[]) {
  return normal.flatMap(({ label, sides }, i) => {
    const known = sides.filter((v) => v !== null)
    const framed = known.filter((v) => v >= 0.75).length
    if (known.length < 2 || framed < Math.min(3, known.length)) return []
    const lost = SIDES.filter((_, k) => {
      const [before, after] = [sides[k], forced[i].sides[k]]
      // Nét đứt chỉ phủ khoảng nửa cạnh nên ngưỡng ở đây thấp hơn.
      return before !== null && before >= 0.75 && after !== null && after < 0.35
    })
    return lost.length >= 2 ? [`${label}: mất cạnh ${lost.join(", ")}`] : []
  })
}

/**
 * Hai việc quanh màu Highlight, dấu hiệu "đang chọn" của tương phản cao:
 * - mục đang chọn phải có màu này (nền, viền, gạch chân), mục cùng loại chưa chọn thì không;
 * - mảng tô Highlight có chữ phải đặc: trình duyệt lót nền Canvas dưới từng dòng chữ nếu component không tắt
 *   forced-color-adjust, nhìn như chữ bị bôi trắng.
 */
async function weakHighlight(page: Page) {
  await page.evaluate(() => {
    const probe = document.createElement("i")
    probe.id = "highlight-probe"
    probe.style.cssText =
      "position:absolute;left:0;top:0;width:8px;height:8px;z-index:99999;forced-color-adjust:none;background:Highlight"
    document.body.append(probe)
  })
  return page.evaluate(
    async (png) => {
      const probe = document.getElementById("highlight-probe")!
      const fill = getComputedStyle(probe).backgroundColor
      probe.remove()
      const { data, width, height } = await window.readPixels(png)
      const sample = (4 * width + 4) * 4
      /** Số điểm màu Highlight và tổng số điểm trong khung của phần tử, nới ra hoặc thu vào grow px. */
      const count = (el: Element, grow: number) => {
        const r = el.getBoundingClientRect()
        let marked = 0
        let total = 0
        for (
          let y = Math.max(0, Math.round(r.top - grow));
          y < Math.min(height, r.bottom + grow);
          y++
        )
          for (
            let x = Math.max(0, Math.round(r.left - grow));
            x < Math.min(width, r.right + grow);
            x++
          ) {
            const k = (y * width + x) * 4
            total++
            if (
              [0, 1, 2].every(
                (i) => Math.abs(data[k + i] - data[sample + i]) < 24
              )
            )
              marked++
          }
        return { marked, share: marked / Math.max(1, total) }
      }
      const name = (el: HTMLElement) =>
        `#${el.closest("section[aria-labelledby]")?.getAttribute("aria-labelledby")} ${el.dataset.slot ?? el.tagName.toLowerCase()} "${el.innerText?.trim().replace(/\s+/g, " ").slice(0, 30)}"`
      const shown = (el: HTMLElement) =>
        !el.closest("pre") &&
        el.checkVisibility({ checkVisibilityCSS: true, opacityProperty: true })

      const problems = new Set<string>()
      const ON =
        "[aria-checked=true], [aria-checked=mixed], [aria-selected=true], [aria-pressed=true], [aria-current]:not([aria-current=false])"
      const usable = (el: HTMLElement) =>
        shown(el) &&
        !el.matches(":disabled, [data-disabled], [aria-disabled=true]")
      for (const el of document.querySelectorAll<HTMLElement>(
        `main section[aria-labelledby] :is(${ON})[data-slot]`
      )) {
        if (!usable(el)) continue
        const same = el
          .closest("section[aria-labelledby]")!
          .querySelectorAll<HTMLElement>(`[data-slot="${el.dataset.slot}"]`)
        const others = [...same].filter(
          (o) =>
            !o.matches(ON) &&
            usable(o) &&
            // Mục của cây chứa cả mục con: không so một mục với mục cha hay mục con của nó.
            !o.contains(el) &&
            !el.contains(o)
        )
        if (others.length === 0) continue
        const on = count(el, 4).marked
        const off = Math.min(...others.map((o) => count(o, 4).marked))
        if (on < off + 10)
          problems.add(
            `${name(el)}: đang chọn có ${on} điểm Highlight, chưa chọn ${off}`
          )
      }
      for (const el of document.querySelectorAll<HTMLElement>("main *")) {
        if (getComputedStyle(el).backgroundColor !== fill) continue
        if (!shown(el) || !el.innerText?.trim()) continue
        const { share } = count(el, -1)
        if (share < 0.6)
          problems.add(
            `${name(el)}: chỉ ${Math.round(share * 100)}% mảng là màu Highlight`
          )
      }
      return [...problems]
    },
    await picture(page)
  )
}

for (const path of DOCS)
  test(`tương phản cao giữ khung, trạng thái, vòng focus: ${path}`, async ({
    page,
  }) => {
    // Hai ảnh cho mỗi loại phần tử nhận focus: trang nhiều loại (Color picker) mất 27 giây trên CI, sát giới hạn 30.
    test.slow()
    await open(page, path)
    await wholePage(page)
    const normal = await frames(page, "main [data-slot]", 8)
    await forcedColors(page)
    const forced = await frames(page, "main [data-slot]", 150)
    expect.soft(lostFrames(normal, forced)).toEqual([])
    expect.soft(await weakHighlight(page)).toEqual([])
    await page.setViewportSize({ width: 1280, height: 900 })
    expect.soft(await weakFocus(page, 1)).toEqual([])
  })

// Lớp nổi không có mặt khi trang vừa mở nên thử riêng: khung chỉ vẽ bằng bóng thì tan vào trang phía sau.
const first = (section: Locator) => section.getByRole("button").first().click()
const field = (section: Locator) =>
  section.getByRole("combobox").first().click()
const hover = (slot: string) => (section: Locator) =>
  section.locator(`[data-slot=${slot}]`).first().hover()

/** Trang, mục, cách mở, data-slot của khung nổi, có dòng đang trỏ hay không. */
const LAYERS: [
  string,
  string,
  (section: Locator) => Promise<void>,
  string,
  boolean,
][] = [
  ["menu", "basic", first, "menu-content", true],
  ["select", "basic", field, "select-content", true],
  ["combobox", "basic", field, "combobox-content", true],
  ["command-menu", "dialog", first, "command-menu-dialog", true],
  ["popover", "basic", first, "popover-content", false],
  ["dialog", "basic", first, "dialog-container", false],
  ["alert-dialog", "basic", first, "dialog-container", false],
  ["drawer", "floating", first, "drawer-content", false],
  ["tooltip", "basic", hover("tooltip-trigger"), "tooltip-content", false],
  [
    "hover-card",
    "profile",
    hover("hover-card-trigger"),
    "hover-card-content",
    false,
  ],
]

for (const [page_, id, show, slot, highlights] of LAYERS)
  test(`tương phản cao: khung nổi của ${page_} có viền`, async ({ page }) => {
    await forcedColors(page)
    await page.goto(`/docs/components/${page_}`)
    await ready(page)
    await show(page.locator(`section[aria-labelledby=${id}]`))
    const layer = page.locator(`[data-slot=${slot}]`)
    await settled(layer)
    const [frame] = await frames(page, `[data-slot=${slot}]`, 150)
    expect(
      frame.sides.map((v) => v === null || v >= 0.9),
      SIDES.join(", ")
    ).toEqual([true, true, true, true])
    if (!highlights) return
    // Dòng đang trỏ chỉ khác màu nền ở giao diện thường.
    await page.keyboard.press("ArrowDown")
    const row = layer.locator(
      ":is([role^=menuitem], [role=option])[data-highlighted]"
    )
    await expect(row).toHaveCSS("outline-style", "solid")
    await expect(row).toHaveCSS("outline-width", "2px")
  })

// Rê chuột ở giao diện thường chỉ đổi màu nền, mà ở tương phản cao nền luôn là Canvas: viền đổi sang Highlight thay cho
// nền. Mỗi dòng một cách viết nền khi rê: token có đuôi _hover, màu khác, hoặc chỉ đổi màu viền.
const HOVERS: [string, string, string][] = [
  ["button", "hierarchy", "[data-slot=button] >> nth=2"],
  ["button", "hierarchy", "[data-slot=button] >> nth=3"],
  ["input", "size", "[data-slot=input] >> nth=0"],
  ["select", "basic", "[data-slot=select-trigger] >> nth=0"],
  ["chip", "single", "[data-slot=chip]:not([data-pressed]) >> nth=0"],
  ["card", "interactive", "[data-slot=card] >> nth=0"],
  ["badge", "remove", "[data-slot=badge-remove] >> nth=0"],
  ["tabs", "type", "[role=tab]:not([data-active]) >> nth=0"],
]

for (const [page_, id, target] of HOVERS)
  test(`tương phản cao: rê chuột thì viền đổi màu: ${page_} ${target}`, async ({
    page,
  }) => {
    await forcedColors(page)
    await page.goto(`/docs/components/${page_}`)
    await ready(page)
    const el = page.locator(`section[aria-labelledby=${id}]`).locator(target)
    const highlight = await system(page, "Highlight")
    const edge = () => el.evaluate((node) => getComputedStyle(node).outline)
    expect(await edge()).not.toContain(highlight)
    await el.hover()
    await expect(el).toHaveCSS("outline-style", "solid")
    await expect(el).toHaveCSS("outline-color", highlight)
  })

test("tương phản cao: nút chính bị khoá thôi tô màu, đang tải vẫn tô; ô đã chọn bị khoá vẫn tô", async ({
  page,
}) => {
  const paint = (el: Locator) =>
    el.evaluate((node) => getComputedStyle(node).backgroundColor)

  await forcedColors(page)
  await page.goto("/docs/components/button")
  const save = page
    .locator("section[aria-labelledby=state]")
    .locator("[data-slot=button]")
  await expect(save.first()).toBeDisabled()
  expect(await paint(save.first())).toBe(await system(page, "Canvas"))
  const loading = save.and(page.locator("[data-loading]")).first()
  expect(await paint(loading)).toBe(await system(page, "Highlight"))

  await page.goto("/docs/components/checkbox")
  const locked = page
    .locator("section[aria-labelledby=disabled-invalid]")
    .locator("[role=checkbox][data-disabled]")
  await expect(locked.first()).toBeVisible()
  const fills = await Promise.all((await locked.all()).map(paint))
  expect(fills).toContain(await system(page, "GrayText"))
})

// Nền và bóng mất đi thì khung lồng nhau dễ kẻ hai viền sát nhau, trông như một viền đậm gấp đôi.
test("tương phản cao: mỗi cạnh chỉ có một nét (Avatar vuông, hàng tab có nút cuộn, dải trên thẻ giá)", async ({
  page,
}) => {
  /** Độ dày nét tối đầu tiên gặp trên một đoạn thẳng 1 px, tính bằng điểm ảnh. */
  const firstLine = async (clip: {
    x: number
    y: number
    width: number
    height: number
  }) => {
    const png = (await page.screenshot({ clip })).toString("base64")
    return page.evaluate(async (png) => {
      const { data } = await window.readPixels(png)
      const dark = Array.from(
        { length: data.length / 4 },
        (_, i) => data[i * 4] < 128
      )
      const start = dark.indexOf(true)
      const end = dark.indexOf(false, start)
      return start < 0 ? 0 : (end < 0 ? dark.length : end) - start
    }, png)
  }
  /** Đưa vào giữa màn hình rồi đo khung, vì ảnh chỉ chụp được phần đang thấy. */
  const place = async (target: Locator) => {
    await target.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    return (await target.boundingBox())!
  }
  await forcedColors(page)

  await page.goto("/docs/components/avatar")
  await ready(page)
  // Hàng đủ 11 cỡ, chỉ có chữ viết tắt: ảnh tải xong thì hàng khác đổi giữa chừng.
  const squares = page
    .locator("section[aria-labelledby=size]")
    .locator("[data-slot=avatar][data-shape=rounded]")
  await expect(squares).toHaveCount(11)
  for (const square of await squares.all()) {
    const { x, y, height } = await place(square)
    const across = { x: x - 2, y: y + height / 2, width: 6, height: 1 }
    expect(await firstLine(across)).toBe(1)
  }

  await page.goto("/review/tabs")
  await ready(page)
  for (const type of ["line", "line-filled-brand"]) {
    const list = page.getByRole("tablist", { name: `Scroll ${type} md` })
    const tab = list.getByRole("tab").nth(1)
    await expect(tab).toHaveAttribute("aria-selected", "false")
    const { x, y, width, height } = await place(tab)
    const down = { x: x + width / 2, y: y + height - 3, width: 1, height: 8 }
    expect(await firstLine(down), type).toBe(1)
  }

  await page.goto("/view/pricing-15")
  await ready(page)
  const band = page.getByText("Most popular plan", { exact: true })
  const { x, y, height } = await place(band)
  const middle = y + height / 2
  const edges = {
    top: { x: x + 40, y: y - 4, width: 1, height: 8 },
    left: { x: x - 4, y: middle, width: 8, height: 1 },
    bottom: { x: x + 40, y: y + height - 4, width: 1, height: 8 },
  }
  for (const [edge, clip] of Object.entries(edges))
    expect(await firstLine(clip), edge).toBe(1)
})
