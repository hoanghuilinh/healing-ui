import { expect, type Locator, type Page } from "@playwright/test"

import { KEEP, steady } from "./mirror"

// Hình vẽ (mũi tên vẽ tay, hoa văn nền, mép cắt chéo) không có số đo để so như ở mirror.ts: chụp trang ở hai chiều, lật ngang một ảnh rồi
// so. Hình chỉ sang nút ở bên phải phải chỉ sang bên trái ở trang viết từ phải sang trái.

/** Trong suốt lúc chụp: phần mirror.ts đã so (chữ, icon) và phần đứng nguyên ở mọi trang. */
const UNSEEN = [
  KEEP,
  // Nút đổi chiều của trang docs.
  "[data-examples-direction]",
  // Chữ trong hình, icon, logo, hình người hay toà nhà của ảnh đại diện trống.
  "svg text, svg[data-icon], svg[role=img], [data-slot=social-logo], [data-slot=avatar] svg",
  // Ảnh chụp, trình phát, trang nhúng.
  "img, video, canvas, iframe",
  // Hình minh hoạ đứng nguyên: chữ số 404 vẽ tay, kính lúp có tay cầm bên phải như mọi kính lúp.
  'svg[viewBox="0 0 880 357"], svg[viewBox="0 0 514 164"], svg[viewBox="0 0 480 350"], svg[viewBox="0 0 152 118"], svg[viewBox="0 0 154 121"]',
  // Vòng và cung tròn chạy theo chiều kim đồng hồ, trong block là hình bắt đầu ở 12 giờ (-rotate-90).
  'svg[class*="animate-spin"], [data-slot=progress-ring], [data-slot=meter] svg, [data-slot=activity-gauge] svg, svg[class*="-rotate-90"]',
  // Phím, chip nguồn, nét gạch dưới ở giữa câu chữ: đi theo từ đứng cạnh. Hình đặt cạnh câu (absolute) thì phải lật.
  ':is(p, h1, h2, h3) > :not([class~=absolute], [class*="tablet:absolute"], [class*="desktop:absolute"])',
  // Biểu đồ nhỏ trong bảng: thời gian đi từ trái sang phải.
  "[data-slot=spark-chart]",
  // Tin nhắn ngoài khung nhìn: trình duyệt để trống tới khi cuộn tới, vẽ kịp lúc chụp hay không là tuỳ máy.
  '[class*="content-visibility:auto"]',
].join(", ")

const STYLE = `
  /* Nút của trình dev Next.js ở góc màn hình. */
  nextjs-portal { display: none !important; }
  :is(${UNSEEN}):not(html, [data-base-ui-portal]) { opacity: 0 !important; }
  *, *::before, *::after, *::placeholder {
    -webkit-text-fill-color: transparent !important;
    text-decoration-color: transparent !important;
    caret-color: transparent !important;
  }
  /* Ảnh nền, dải màu nghiêng của thương hiệu: đứng nguyên như ảnh chụp. */
  [class*="url("], [class*="deg)"], [style*="deg)"], [class*="bg-linear-45"], [class*="bg-linear-150"], [class*="bg-linear-["] {
    background-image: none !important;
  }
`

/**
 * Mở cửa sổ rộng `width`, cao đủ cho cả khung, và đo khung. Chụp phần dài hơn cửa sổ thì Chrome thu cửa sổ về 1 × 1 trong chốc lát: trên
 * máy chậm, khung chat, biểu đồ kịp dàn lại theo cỡ đó và ảnh ra sai.
 */
export async function openTall(page: Page, root: Locator, width: number) {
  let height = 900
  let parts: Awaited<ReturnType<typeof steady>> = []
  // Vừa ngay ở lần thứ hai, cả với khung cao theo cửa sổ (min-h-svh).
  for (let i = 0; i < 3; i++) {
    await page.setViewportSize({ width, height })
    parts = await steady(page, root)
    const tall = Math.ceil((await root.boundingBox())!.height)
    if (tall <= height) break
    height = tall
  }
  return parts
}

/** Ảnh của khung, chỉ còn hình và mảng màu. Cửa sổ phải cao đủ (openTall). */
export async function drawing(root: Locator) {
  const { height } = (await root.boundingBox())!
  const room = root.page().viewportSize()!.height
  expect(height, "khung cao hơn cửa sổ").toBeLessThanOrEqual(room)
  return root.screenshot({ style: STYLE, animations: "disabled" })
}

/**
 * So ảnh trang viết từ trái sang phải (lật ngang) với ảnh trang viết từ phải sang trái. Trả về từng vùng khác nhau: rỗng là đúng hình soi
 * gương. Chia ảnh thành ô 4 × 4: màu tối nhất và sáng nhất của mỗi ô phải có ở ô đó hay ô kế bên trong ảnh kia. Nét lệch vài điểm ảnh hay khử
 * răng cưa khác nhau không tính là khác, nét mảnh rất nhạt đứng sai chỗ thì vẫn thấy.
 */
export const redrawn = (page: Page, ltr: Buffer, rtl: Buffer) =>
  page.evaluate(
    async (shots) => {
      const CELL = 4
      /** Vùng nhỏ hơn chừng này ô là mép của một mảng màu, không phải một hình khác. */
      const LEAST = 6
      type Cells = {
        width: number
        height: number
        low: Uint8Array
        high: Uint8Array
      }

      /** Màu tối nhất và sáng nhất (từng kênh) của mỗi ô. */
      const cells = (image: ImageBitmap, flip: boolean): Cells => {
        // Chép ra biến: hỏi lại image.width ở từng điểm ảnh chậm hơn mười lần.
        const [across, down] = [image.width, image.height]
        const width = Math.ceil(across / CELL)
        const height = Math.ceil(down / CELL)
        const low = new Uint8Array(width * height * 3).fill(255)
        const high = new Uint8Array(width * height * 3)
        // Đọc từng dải: trang docs dài hơn cỡ canvas lớn nhất.
        const BAND = CELL * 128
        const canvas = new OffscreenCanvas(across, BAND)
        const context = canvas.getContext("2d", { willReadFrequently: true })!
        if (flip) {
          context.translate(across, 0)
          context.scale(-1, 1)
        }
        for (let top = 0; top < down; top += BAND) {
          const strip = [across, Math.min(BAND, down - top)] as const
          context.drawImage(image, 0, top, ...strip, 0, 0, ...strip)
          const { data } = context.getImageData(0, 0, ...strip)
          for (let at = 0; at < data.length; at += 4) {
            const x = (at >> 2) % across
            const y = top + ((at >> 2) - x) / across
            const cell = ((y >> 2) * width + (x >> 2)) * 3
            for (let c = 0; c < 3; c++) {
              const v = data[at + c]!
              if (v < low[cell + c]!) low[cell + c] = v
              if (v > high[cell + c]!) high[cell + c] = v
            }
          }
        }
        return { width, height, low, high }
      }

      /** Ô có màu không thấy ở ô đó hay tám ô quanh nó trong ảnh kia. */
      const strange = (a: Cells, b: Cells) => {
        const { width } = a
        const height = Math.min(a.height, b.height)
        const around = (from: Cells, x: number, y: number, c: number) => {
          let [low, high] = [255, 0]
          for (
            let j = Math.max(0, y - 1);
            j <= Math.min(height - 1, y + 1);
            j++
          )
            for (
              let i = Math.max(0, x - 1);
              i <= Math.min(width - 1, x + 1);
              i++
            ) {
              const at = (j * width + i) * 3 + c
              low = Math.min(low, from.low[at]!)
              high = Math.max(high, from.high[at]!)
            }
          return { low, high }
        }
        const marks = new Uint8Array(width * height)
        for (let at = 0; at < marks.length * 3; at++) {
          if (a.low[at] === b.low[at] && a.high[at] === b.high[at]) continue
          const c = at % 3
          const x = ((at - c) / 3) % width
          const y = ((at - c) / 3 - x) / width
          const [one, two] = [around(a, x, y, c), around(b, x, y, c)]
          // Nét mảnh đậm nhạt tuỳ chỗ rơi vào điểm ảnh: cho lệch tới nửa độ tương phản quanh ô.
          const slack = 2 + Math.max(one.high - one.low, two.high - two.low) / 2
          if (
            a.low[at]! < two.low - slack ||
            a.high[at]! > two.high + slack ||
            b.low[at]! < one.low - slack ||
            b.high[at]! > one.high + slack
          )
            marks[(at - c) / 3] = 1
        }
        return { marks, width, height }
      }

      /** Các ô khác nhau đứng liền nhau gộp thành một vùng. */
      const regions = ({
        marks,
        width,
        height,
      }: ReturnType<typeof strange>) => {
        const found: string[] = []
        for (let start = 0; start < marks.length; start++) {
          if (!marks[start]) continue
          let [left, right, top, bottom, count] = [width, 0, height, 0, 0]
          const queue = [start]
          marks[start] = 0
          while (queue.length) {
            const at = queue.pop()!
            const x = at % width
            const y = (at - x) / width
            count++
            left = Math.min(left, x)
            right = Math.max(right, x)
            top = Math.min(top, y)
            bottom = Math.max(bottom, y)
            for (
              let j = Math.max(0, y - 1);
              j <= Math.min(height - 1, y + 1);
              j++
            )
              for (
                let i = Math.max(0, x - 1);
                i <= Math.min(width - 1, x + 1);
                i++
              )
                if (marks[j * width + i]) {
                  marks[j * width + i] = 0
                  queue.push(j * width + i)
                }
          }
          if (count >= LEAST)
            found.push(
              `hình ở ${left * CELL}, ${top * CELL} (rộng ${(right - left + 1) * CELL}, cao ${(bottom - top + 1) * CELL}) không lật`
            )
        }
        return found
      }

      const [ltr, rtl] = await Promise.all(
        shots.map(async (shot) => {
          const file = await fetch(`data:image/png;base64,${shot}`)
          return createImageBitmap(await file.blob())
        })
      )
      const [a, b] = [cells(ltr!, true), cells(rtl!, false)]
      if (a.width !== b.width || Math.abs(a.height - b.height) > 1)
        return [
          `cỡ ${ltr!.width} × ${ltr!.height} thành ${rtl!.width} × ${rtl!.height}`,
        ]
      return regions(strange(a, b))
    },
    [ltr.toString("base64"), rtl.toString("base64")]
  )
