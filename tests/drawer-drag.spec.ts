import { expect, test, type Locator, type Page } from "@playwright/test"

import { background } from "./colors"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Kéo thanh trượt, vùng màu, vuốt dòng, đổi cỡ khung nằm trong ngăn kéo: thứ được kéo đi theo ngón tay tới cùng, ngăn đứng yên.
// Thiếu data-base-ui-swipe-ignore thì Base UI coi đó là cú vuốt đóng ngăn: ngăn chạy theo, núm dừng giữa chừng.

test.use({
  hasTouch: true,
  isMobile: true,
  viewport: { width: 393, height: 852 },
})

type Item = [
  name: string,
  /** Chỗ đặt ngón tay. */
  target: (dlg: Locator) => Locator,
  /** Trạng thái đọc được, đổi theo ngón tay. */
  state: (dlg: Locator) => Promise<string>,
]

const handleAt = (el: Locator) =>
  el.evaluate((node: HTMLElement) => `${node.style.left} ${node.style.top}`)
const range = (dlg: Locator, name: string) =>
  dlg.getByRole("slider", { name, exact: true }).inputValue()

const ITEMS: Item[] = [
  [
    "Slider",
    (d) => d.locator("[data-slot=slider-thumb]"),
    (d) => range(d, "Âm lượng"),
  ],
  [
    "Slider field",
    (d) => d.locator("[data-slot=slider-field-control]"),
    (d) => range(d, "Độ mờ"),
  ],
  [
    "Dòng vuốt được",
    (d) => d.locator("[data-slot=list-item-row]"),
    (d) =>
      d
        .locator("[data-slot=list-item-row]")
        .evaluate((el) => getComputedStyle(el).translate),
  ],
  [
    "Khung đổi cỡ",
    (d) => d.locator("[data-slot=resizable-handle]"),
    (d) =>
      d
        .locator("[data-slot=resizable-panel]")
        .first()
        .evaluate((el) => String(Math.round(el.getBoundingClientRect().width))),
  ],
  [
    "Vùng màu",
    (d) => d.locator("[data-slot=color-picker-area]"),
    (d) => handleAt(d.locator("[data-slot=color-picker-area] > :last-child")),
  ],
  [
    "Thanh hue",
    (d) => d.locator("[data-slot=color-picker-hue]"),
    (d) => handleAt(d.locator("[data-slot=color-picker-hue] > :last-child")),
  ],
  [
    "Hướng gradient",
    (d) => d.getByRole("slider", { name: "Angle" }),
    (d) => handleAt(d.getByRole("slider", { name: "Angle" })),
  ],
  [
    "Điểm màu",
    (d) => d.getByRole("slider", { name: "Stop 1" }),
    (d) => handleAt(d.getByRole("slider", { name: "Stop 1" })),
  ],
  [
    "Mức chỉnh ảnh",
    (d) => d.locator("[data-slot=image-fill-picker-slider]").first(),
    (d) => range(d, "Exposure"),
  ],
  [
    "Mục của cây",
    (d) => d.locator("[data-slot=tree-view-handle]").first(),
    (d) =>
      d
        .page()
        .locator("[data-slot=tree-view-preview]")
        .evaluate((el) => (el as HTMLElement).style.translate),
  ],
]

/** Các màu nằm sát một cạnh màn hình. Cạnh trên, dưới chỉ lấy nửa phải: góc trái dưới có nút của Next.js khi chạy dev. */
async function edgeColors(
  page: Page,
  side: "right" | "left" | "bottom" | "top"
) {
  const { width, height } = page.viewportSize()!
  const shot = await page.screenshot({
    clip: {
      x: side === "right" ? width - 1 : side === "left" ? 0 : width / 2,
      y: side === "bottom" ? height - 1 : 0,
      width: side === "right" || side === "left" ? 1 : width / 2,
      height: side === "right" || side === "left" ? height : 1,
    },
  })
  return page.evaluate(async (base64) => {
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
    const bitmap = await createImageBitmap(new Blob([bytes]))
    const { width, height } = bitmap
    const canvas = new OffscreenCanvas(width, height).getContext("2d")!
    canvas.drawImage(bitmap, 0, 0)
    const { data } = canvas.getImageData(0, 0, width, height)
    const seen = new Set<string>()
    for (let i = 0; i < data.length; i += 4)
      seen.add(`rgb(${data[i]}, ${data[i + 1]}, ${data[i + 2]})`)
    return [...seen]
  }, shot.toString("base64"))
}

test(
  "kéo ngược hướng đóng: ngăn nhích theo tay mà mép màn hình không hở trang phía sau",
  { tag: "@chromium" },
  async ({ page }) => {
    const cdp = await page.context().newCDPSession(page)
    for (const [name, side, dx, dy] of [
      ["Right", "right", -1, 0],
      ["Left", "left", 1, 0],
      ["Sheet", "bottom", 0, -1],
      ["Long top", "top", 0, 1],
      ["Stepped drawer", "bottom", 0, -1],
    ] as const) {
      await page.goto("/review/drawer-keyboard")
      await ready(page)
      await page.getByRole("button", { name, exact: true }).tap()
      const drawer = page.getByRole("dialog", { name })
      await settled(drawer)
      if (name === "Stepped drawer") {
        await drawer.getByRole("button", { name: "Expand" }).tap()
        await expect(
          drawer.getByRole("button", { name: "Collapse" })
        ).toBeVisible()
        await settled(drawer)
      }
      const rest = (await drawer.boundingBox())!
      const from = (await drawer.getByRole("heading", { name }).boundingBox())!
      const at = (step: number) => ({
        x: from.x + 20 + dx * step * 12,
        y: from.y + from.height / 2 + dy * step * 12,
      })
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [at(0)],
      })
      for (let step = 1; step <= 12; step++) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [at(step)],
        })
        await page.waitForTimeout(16)
      }
      const now = (await drawer.boundingBox())!
      // Ngăn có nhích thì phép đo mới có nghĩa.
      expect(Math.abs(now.x - rest.x + now.y - rest.y), name).toBeGreaterThan(5)
      expect(await edgeColors(page, side), name).toEqual([
        await background(drawer),
      ])
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      })
    }
  }
)

for (const side of ["Từ dưới", "Từ phải"]) {
  test(
    `${side}: kéo trong ngăn thì ngăn đứng yên, thứ được kéo đi tới cùng`,
    { tag: "@chromium" },
    async ({ page }) => {
      await page.goto("/review/drawer-drag")
      await ready(page)
      await page.getByRole("button", { name: side }).tap()
      const dlg = page.getByRole("dialog", { name: side })
      await settled(dlg)
      const rest = (await dlg.boundingBox())!
      const cdp = await page.context().newCDPSession(page)

      for (const [name, target, state] of ITEMS) {
        const el = target(dlg)
        await el.evaluate((node) =>
          node.scrollIntoView({ block: "center", behavior: "instant" })
        )
        const box = (await el.boundingBox())!
        const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
        // Chéo xuống, sang phải: đúng hướng đóng của cả hai ngăn.
        const at = (step: number) => ({
          x: from.x + step * 8,
          y: from.y + step * 4,
        })
        const seen: string[] = []
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchStart",
          touchPoints: [from],
        })
        for (let step = 1; step <= 8; step++) {
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [at(step)],
          })
          await page.waitForTimeout(20)
          if (step % 2 === 0) seen.push(await state(dlg))
          const now = (await dlg.boundingBox())!
          expect(now, `${name}: ngăn không chạy theo ngón tay`).toEqual(rest)
        }
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        })
        // Bốn lần đọc là bốn giá trị khác nhau: không dừng giữa chừng.
        expect(new Set(seen).size, `${name}: ${seen.join(" · ")}`).toBe(4)
        await page.waitForTimeout(450)
        await expect(dlg, `${name}: buông tay ngăn vẫn mở`).toBeVisible()
      }
    }
  )
}
