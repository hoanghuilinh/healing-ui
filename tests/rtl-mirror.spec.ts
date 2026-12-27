import { expect, test, type Locator, type Page } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { DOCS_PAGES } from "../src/lib/site"
import { hydrated } from "./hydrated"
import { measure, mirrored, shuffled } from "./mirror"
import { eachPopup, POPUP_PAGES } from "./open-popups"

// Trang viết từ phải sang trái (tiếng Ả Rập, tiếng Do Thái) là hình soi gương của trang viết từ trái sang phải: chỗ đứng, lề, viền, góc bo,
// icon chỉ hướng. Đo mọi ví dụ trong docs, mọi block, mọi khung nổi ở cả hai chiều rồi so. Số, mã, phím tắt giữ thứ tự đã viết.

const COMPONENT_PAGES = DOCS_PAGES.filter((path) =>
  path.startsWith("/docs/components/")
)
/** Ví dụ của trang này tự đặt chiều chữ cho từng khung. */
const OWN_DIRECTION = ["/docs/components/direction-provider"]

const WIDTHS = [1280, 390]

/** Ví dụ chọn đích danh cạnh trái hay phải: khung nổi đứng nguyên cạnh đó ở mọi trang. */
const PHYSICAL_SIDE = ["Từ trái", "side left", "side right"]

/** Chuyển động tắt hẳn, dòng ngoài màn hình cũng được dựng: số đo chỉ còn phụ thuộc bố cục. Đặt trước khi trang tải. */
const still = (page: Page) =>
  page.addInitScript(() => {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(
      "*,*::before,*::after{transition:none!important;animation-duration:1ms!important;animation-delay:0s!important}" +
        "*{content-visibility:visible!important}"
    )
    document.adoptedStyleSheets = [sheet]
  })

/** Đo tới khi hai lần liền nhau như nhau: biểu đồ, hàng cuộn dựng lại sau khi đổi chiều hay đổi cỡ màn hình. */
async function steady(page: Page, root: Locator) {
  let last = await measure(root)
  await expect(async () => {
    await page.waitForTimeout(100)
    const now = await measure(root)
    const same = JSON.stringify(now) === JSON.stringify(last)
    last = now
    expect(same, "trang còn đang dựng").toBe(true)
  }).toPass({ intervals: [0], timeout: 15_000 })
  return last
}

/** Đo trang ở hai chiều, hai cỡ màn hình. `turn` đổi chiều: lần đầu sang phải sang trái, lần sau đổi về. */
async function compare(page: Page, root: Locator, turn: () => Promise<void>) {
  for (const [i, width] of WIDTHS.entries()) {
    await page.setViewportSize({ width, height: 900 })
    const first = await steady(page, root)
    if (i > 0) await expectOrder(root, width)
    await turn()
    const second = await steady(page, root)
    if (i === 0) await expectOrder(root, width)
    // Cỡ thứ nhất đo ltr rồi rtl, cỡ thứ hai ngược lại: mỗi trang chỉ đổi chiều hai lần.
    const [ltr, rtl] = i === 0 ? [first, second] : [second, first]
    expect(mirrored(ltr, rtl), `màn rộng ${width}`).toEqual([])
  }
}

async function expectOrder(root: Locator, width: number) {
  expect(await shuffled(root), `thứ tự chữ số, màn rộng ${width}`).toEqual([])
}

for (const path of COMPONENT_PAGES) {
  if (OWN_DIRECTION.includes(path)) continue
  test(`soi gương ví dụ: ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await still(page)
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    await hydrated(page, "[data-examples-direction]")
    const toggle = page.getByRole("button", { name: "Phải sang trái" })
    await compare(page, page.locator("section[aria-labelledby=examples]"), () =>
      toggle.click()
    )
  })
}

for (const path of BLOCK_VIEW_PAGES) {
  test(`soi gương block: ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await still(page)
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    await hydrated(page, "#block *:not(svg *)")
    await compare(page, page.locator("#block"), () =>
      page.evaluate(() => {
        const { documentElement: html } = document
        html.dir = html.dir === "rtl" ? "ltr" : "rtl"
      })
    )
  })
}

for (const name of POPUP_PAGES) {
  test(`soi gương khung nổi: ${name}`, async ({ page }) => {
    test.slow()
    await page.emulateMedia({ reducedMotion: "reduce" })
    // Màn rộng: hai bên cột ví dụ đều đủ chỗ, khung không bị đẩy sang cạnh khác.
    await page.setViewportSize({ width: 1920, height: 1200 })
    const seen = { ltr: [], rtl: [] } as Record<
      "ltr" | "rtl",
      { label: string; parts: Awaited<ReturnType<typeof measure>> }[]
    >
    for (const dir of ["ltr", "rtl"] as const) {
      await eachPopup(
        page,
        name,
        async (popup, label, opener) => {
          const text = (await opener.textContent()) ?? ""
          if (PHYSICAL_SIDE.includes(text.trim())) return
          seen[dir].push({ label, parts: await measure(popup, opener) })
          if (dir === "rtl") expect(await shuffled(popup), label).toEqual([])
        },
        async () => {
          if (dir === "rtl")
            await page.getByRole("button", { name: "Phải sang trái" }).click()
        }
      )
    }
    expect(seen.rtl.length).toBe(seen.ltr.length)
    for (const [i, { label, parts }] of seen.ltr.entries())
      expect(mirrored(parts, seen.rtl[i]!.parts), label).toEqual([])
  })
}
