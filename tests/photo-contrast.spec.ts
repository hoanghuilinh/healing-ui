import { readFileSync } from "node:fs"

import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// Chữ, icon đặt trên ảnh và video phải đọc được với mọi ảnh, kể cả ảnh trắng tinh (WCAG 1.4.3, 1.4.11), và giữ nguyên màu ở
// hai giao diện vì ảnh không đổi theo giao diện. axe không tính được tương phản trên ảnh, gradient, nên test tự làm: thay ô
// ảnh bằng nền trắng (trường hợp xấu nhất của chữ trắng), ẩn chữ, chụp nền rồi tính từng dòng chữ, từng icon. Sao đánh giá
// được đo ở mọi block vì màu vàng cam dễ chìm trên nền đậm (nền brand) mà axe cũng không báo.

/** Phần tử mang lớp phủ: gradient đậm dần, kính tối, nút trên ảnh. */
const OVERLAY = '[class*="gradient-overlay-s"], [class*="bg-overlay-control"]'
/** Ô ảnh mẫu trong blocks (nền tối, để chữ trắng đè lên) và khung của Video player. */
const PHOTO =
  ".bg-primary-solid, .bg-overlay, [data-slot=video-player], [data-slot=message-media-grid] [role=img]"
const STARS = '[role=img][aria-label^="Rated"]'
const PHOTO_CODE =
  /[" ]bg-(primary-solid|overlay)[" ]|gradient-overlay-(scrim|shade)|bg-overlay-control|hierarchy[:=] ?"overlay|<Rating|text-fg-rating/

const registry = JSON.parse(readFileSync("registry.json", "utf8")) as {
  items: { name: string; type: string; files?: { path: string }[] }[]
}
const BLOCKS = registry.items
  .filter(
    (item) =>
      item.type === "registry:block" &&
      item.files?.some((f) => PHOTO_CODE.test(readFileSync(f.path, "utf8")))
  )
  .map((item) => item.name)

type Piece = {
  label: string
  color: string
  /** Nằm trong lớp phủ: màu phải giống nhau ở hai giao diện. */
  fixed: boolean
  need: number
  rects: { x: number; y: number; w: number; h: number }[]
}

/** Chữ và icon nằm trong lớp phủ hoặc trên ô ảnh, kèm màu và mức tương phản phải đạt. */
async function pieces(page: Page): Promise<Piece[]> {
  return page.evaluate(
    ({ overlay, photo, stars }) => {
      const out: Piece[] = []
      const shown = (el: Element) =>
        el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })
      const rect = (r: DOMRect) => ({
        x: r.x + scrollX,
        y: r.y + scrollY,
        w: r.width,
        h: r.height,
      })
      const tiles = [...document.querySelectorAll(photo)]
        .filter(shown)
        .map((el) => el.getBoundingClientRect())
      const inside = (r: DOMRect, box: DOMRect) =>
        r.x + r.width / 2 > box.left &&
        r.x + r.width / 2 < box.right &&
        r.y + r.height / 2 > box.top &&
        r.y + r.height / 2 < box.bottom
      // Slide đang nằm ngoài khung cuộn có thể trùng chỗ với ô ảnh bên cạnh nhưng không nhìn thấy.
      const clipped = (r: DOMRect, el: Element) => {
        for (let p = el.parentElement; p; p = p.parentElement)
          if (
            getComputedStyle(p).overflowX !== "visible" &&
            !inside(r, p.getBoundingClientRect())
          )
            return true
        return false
      }
      const onPhoto = (r: DOMRect, el: Element) =>
        tiles.some((t) => inside(r, t)) &&
        !clipped(r, el) &&
        // Ảnh đại diện trong nhóm đè lên nhau: chữ viết tắt chỉ đứng thay ảnh thật.
        !el.closest("[data-slot=avatar-group]")
      for (const el of document.body.querySelectorAll("*")) {
        const fixed = !!el.closest(overlay)
        if (
          !shown(el) ||
          el.closest(".sr-only, :disabled, [aria-disabled=true]")
        )
          continue
        const style = getComputedStyle(el)
        if (el instanceof SVGSVGElement) {
          const box = el.getBoundingClientRect()
          if (
            box.width < 4 ||
            clipped(box, el) ||
            !(fixed || el.closest(stars) || onPhoto(box, el))
          )
            continue
          // Icon trang trí (không nằm trong nút, link, hình có tên) không cần đạt mức tương phản.
          const owner = el.closest("button, a, [role=img]")
          if (!owner) continue
          const name =
            owner.getAttribute("aria-label") ?? owner.textContent?.trim()
          out.push({
            label: `icon ${name?.slice(0, 30)}`,
            color: style.color,
            fixed,
            need: 3,
            rects: [rect(box)],
          })
          continue
        }
        for (const node of el.childNodes) {
          const text = node.textContent?.trim()
          if (node.nodeType !== Node.TEXT_NODE || !text) continue
          const range = document.createRange()
          range.selectNodeContents(node)
          const rects = [...range.getClientRects()]
            .filter((r) => r.width > 1 && r.height > 1)
            .map(rect)
          if (
            !rects.length ||
            !(fixed || onPhoto(range.getBoundingClientRect(), el))
          )
            continue
          const size = parseFloat(style.fontSize)
          const large =
            size >= 24 || (size >= 18.66 && +style.fontWeight >= 700)
          out.push({
            label: text.slice(0, 40),
            color: style.color,
            fixed,
            need: large ? 3 : 4.5,
            rects,
          })
        }
      }
      // Sao đánh giá vẽ sao rỗng nằm dưới sao tô, cùng một chỗ: chỉ tính icon nằm trên cùng.
      const place = (p: Piece) =>
        p.need === 3 && p.label.startsWith("icon ")
          ? `${Math.round(p.rects[0].x)},${Math.round(p.rects[0].y)}`
          : ""
      return out.filter(
        (p, i) =>
          !place(p) || !out.slice(i + 1).some((q) => place(q) === place(p))
      )
    },
    { overlay: OVERLAY, photo: PHOTO, stars: STARS }
  )
}

/** Tương phản thấp nhất giữa màu chữ và nền đã chụp; bỏ 5% điểm ảnh lẻ (chấm của hoa văn nền). */
async function contrast(page: Page, shot: Buffer, list: Piece[]) {
  return page.evaluate(
    async ({ shot, list }) => {
      const bytes = Uint8Array.from(atob(shot), (c) => c.charCodeAt(0))
      const bitmap = await createImageBitmap(
        new Blob([bytes], { type: "image/png" })
      )
      const ctx = new OffscreenCanvas(bitmap.width, bitmap.height).getContext(
        "2d",
        { willReadFrequently: true }
      )!
      ctx.drawImage(bitmap, 0, 0)
      const one = new OffscreenCanvas(1, 1).getContext("2d")!
      const rgba = (color: string) => {
        one.clearRect(0, 0, 1, 1)
        one.fillStyle = color
        one.fillRect(0, 0, 1, 1)
        return [...one.getImageData(0, 0, 1, 1).data]
      }
      const channel = (v: number) => {
        const s = v / 255
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
      }
      const light = (r: number, g: number, b: number) =>
        0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
      return list.map(({ color, rects }) => {
        const [r, g, b, a] = rgba(color)
        const alpha = a / 255
        const all: number[] = []
        for (const q of rects) {
          const x = Math.max(0, Math.ceil(q.x)),
            y = Math.max(0, Math.ceil(q.y))
          const w = Math.min(bitmap.width - x, Math.floor(q.w)),
            h = Math.min(bitmap.height - y, Math.floor(q.h))
          if (w < 1 || h < 1) continue
          const { data } = ctx.getImageData(x, y, w, h)
          for (let i = 0; i < data.length; i += 4) {
            const [br, bg, bb] = [data[i], data[i + 1], data[i + 2]]
            const back = light(br, bg, bb)
            const front = light(
              r * alpha + br * (1 - alpha),
              g * alpha + bg * (1 - alpha),
              b * alpha + bb * (1 - alpha)
            )
            all.push(
              (Math.max(back, front) + 0.05) / (Math.min(back, front) + 0.05)
            )
          }
        }
        all.sort((m, n) => m - n)
        return all.length ? all[Math.floor(all.length * 0.05)] : null
      })
    },
    { shot: shot.toString("base64"), list }
  )
}

async function onWhitePhoto(page: Page, path: string, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(path)
  await ready(page)
  // Video đọc xong phần đầu thì thanh điều khiển mới có độ dài, nút phụ đề, và thanh tua mới mở khoá.
  await expect(
    page.locator("[data-slot=video-player] input:disabled")
  ).toHaveCount(0)
  await page.addStyleTag({
    content: `*, *::before, *::after { transition: none !important; animation: none !important }
      ${PHOTO} { background: white !important } [data-slot=video-player] video { visibility: hidden !important }
      nextjs-portal { display: none !important }`,
  })
  const result: Record<string, { weak: string[]; look: string[] }> = {}
  for (const theme of ["light", "dark"]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      theme === "dark"
    )
    const list = await pieces(page)
    const hide = await page.addStyleTag({
      content: `*, *::before, *::after { color: transparent !important; text-shadow: none !important } svg { visibility: hidden !important }`,
    })
    const shot = await page.screenshot({ fullPage: true })
    await hide.evaluate((el) => (el as HTMLStyleElement).remove())
    const ratios = await contrast(page, shot, list)
    result[theme] = {
      weak: list.flatMap((p, i) =>
        ratios[i] !== null && ratios[i] < p.need
          ? [`${p.label}: ${ratios[i].toFixed(2)} (cần ${p.need})`]
          : []
      ),
      look: [
        ...list.flatMap((p) => (p.fixed ? [`${p.label} | ${p.color}`] : [])),
        ...(await page.evaluate(
          (overlay) =>
            [...document.querySelectorAll(overlay)].map((el) => {
              const s = getComputedStyle(el)
              return `nền ${s.backgroundColor} ${s.backgroundImage}`
            }),
          OVERLAY
        )),
      ],
    }
  }
  return result
}

/** Các block chắc chắn có chữ trên ảnh ở 1280: nếu không đo được gì là bài kiểm hỏng, không phải block tốt. */
const MUST_FIND = [
  "blog-03",
  "blog-12",
  "blog-18",
  "content-07",
  "cta-20",
  "hero-06",
  "log-in-11",
  "metrics-09",
  "sign-up-16",
  "team-09",
  "testimonial-06",
  "testimonial-14",
]

for (const name of BLOCKS)
  for (const width of [1280, 375])
    test(`chữ trên ảnh trắng đọc được, sáng tối như nhau: ${name} (${width})`, async ({
      page,
    }) => {
      const { light, dark } = await onWhitePhoto(page, `/view/${name}`, width)
      if (width === 1280 && MUST_FIND.includes(name))
        expect(light.look.length).toBeGreaterThan(0)
      expect(light.weak).toEqual([])
      expect(dark.weak).toEqual([])
      expect(dark.look).toEqual(light.look)
    })

test("các block cần đo đều có trong registry", () => {
  expect(MUST_FIND.filter((name) => !BLOCKS.includes(name))).toEqual([])
})

for (const width of [1280, 375])
  test(`Video player trên khung hình trắng đọc được, sáng tối như nhau (${width})`, async ({
    page,
  }) => {
    const { light, dark } = await onWhitePhoto(
      page,
      "/docs/components/video-player",
      width
    )
    // Ba cỡ, mỗi cỡ có nút phát giữa khung và thanh điều khiển.
    expect(light.look.length).toBeGreaterThan(12)
    expect(light.weak).toEqual([])
    expect(dark.weak).toEqual([])
    expect(dark.look).toEqual(light.look)
  })

test("tích xác minh trong thẻ trích dẫn: dấu tích luôn trắng, cả trên thẻ brand và ở giao diện tối", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const name of ["testimonial-11", "testimonial-12", "testimonial-13"]) {
    await page.goto(`/view/${name}`)
    const ticks = page.getByRole("img", { name: "Verified" })
    const count = await ticks.count()
    // Nửa đầu là theme default, nửa sau là theme brand.
    for (const [theme, index] of [
      ["default", 0],
      ["brand", count / 2],
    ] as const)
      for (const dark of [false, true]) {
        await page.evaluate(
          (dark) => document.documentElement.classList.toggle("dark", dark),
          dark
        )
        const shot = (await ticks.nth(index).screenshot()).toString("base64")
        const white = await page.evaluate(async (shot) => {
          const bytes = Uint8Array.from(atob(shot), (c) => c.charCodeAt(0))
          const bitmap = await createImageBitmap(new Blob([bytes]))
          const ctx = new OffscreenCanvas(16, 16).getContext("2d")!
          ctx.drawImage(bitmap, 0, 0)
          // Chỉ xét phần giữa icon: góc ngoài là nền thẻ.
          const { data } = ctx.getImageData(4, 4, 8, 8)
          let n = 0
          for (let i = 0; i < data.length; i += 4)
            if (Math.min(data[i], data[i + 1], data[i + 2]) > 200) n++
          return n
        }, shot)
        expect(
          white,
          `${name}, theme ${theme}, ${dark ? "tối" : "sáng"}`
        ).toBeGreaterThan(4)
      }
  }
})
