import { expect, test, type Locator } from "@playwright/test"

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
        .evaluate((el: HTMLElement) => el.style.transform),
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

for (const side of ["Từ dưới", "Từ phải"]) {
  test(`${side}: kéo trong ngăn thì ngăn đứng yên, thứ được kéo đi tới cùng`, async ({
    page,
  }) => {
    await page.goto("/review/drawer-drag")
    await page.waitForLoadState("networkidle")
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
  })
}
