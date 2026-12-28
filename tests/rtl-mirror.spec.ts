import { expect, test, type Locator, type Page } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { DOCS_PAGES } from "../src/lib/site"
import { drawing, openTall, redrawn } from "./drawings"
import { hydrated, ready } from "./hydrated"
import { measure, mirrored, shuffled, steady, still } from "./mirror"
import { eachPopup, POPUP_PAGES } from "./open-popups"

// Trang viết từ phải sang trái (tiếng Ả Rập, tiếng Do Thái) là hình soi gương của trang viết từ trái sang phải: chỗ đứng, lề, viền, góc bo,
// icon chỉ hướng, hình vẽ. Đo và chụp mọi ví dụ trong docs, mọi block, đo mọi khung nổi ở cả hai chiều rồi so. Số, mã, phím tắt giữ thứ tự
// đã viết.

const COMPONENT_PAGES = DOCS_PAGES.filter((path) =>
  path.startsWith("/docs/components/")
)
/** Ví dụ của trang này tự đặt chiều chữ cho từng khung. */
const OWN_DIRECTION = ["/docs/components/direction-provider"]

const WIDTHS = [1280, 390]

/** Ví dụ chọn đích danh cạnh trái hay phải: khung nổi đứng nguyên cạnh đó ở mọi trang. */
const PHYSICAL_SIDE = ["Từ trái", "side left", "side right"]

/** Đo và chụp trang ở hai chiều, hai cỡ màn hình. `turn` đổi chiều: lần đầu sang phải sang trái, lần sau đổi về. */
async function compare(page: Page, root: Locator, turn: () => Promise<void>) {
  for (const [i, width] of WIDTHS.entries()) {
    const first = {
      parts: await openTall(page, root, width),
      shot: await drawing(root),
    }
    if (i > 0) await expectOrder(root, width)
    await turn()
    const second = {
      parts: await steady(page, root),
      shot: await drawing(root),
    }
    if (i === 0) await expectOrder(root, width)
    // Cỡ thứ nhất đo ltr rồi rtl, cỡ thứ hai ngược lại: mỗi trang chỉ đổi chiều hai lần.
    const [ltr, rtl] = i === 0 ? [first, second] : [second, first]
    expect(mirrored(ltr.parts, rtl.parts), `màn rộng ${width}`).toEqual([])
    const apart = await redrawn(page, ltr.shot, rtl.shot)
    if (apart.length)
      for (const [name, body] of [
        ["trái sang phải", ltr.shot],
        ["phải sang trái", rtl.shot],
      ] as const)
        await test.info().attach(name, { body, contentType: "image/png" })
    expect(apart, `hình vẽ, màn rộng ${width}`).toEqual([])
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
    await ready(page)
    await hydrated(page, "[data-examples-direction]")
    const toggle = page.getByRole("button", { name: "Phải sang trái" })
    // Đổi bằng phím: con trỏ chuột nằm lại thì phần tử ở dưới nó sáng lên trong một ảnh.
    await compare(page, page.locator("section[aria-labelledby=examples]"), () =>
      toggle.press("Enter")
    )
  })
}

for (const path of BLOCK_VIEW_PAGES) {
  test(`soi gương block: ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    // Đồng hồ đếm ngược đứng yên: "9" ở lần đo này, "10" ở lần đo kia thì khoảng trống hai bên số khác nhau.
    await page.clock.setFixedTime(new Date("2026-12-22T03:00:00Z"))
    await still(page)
    await page.goto(path)
    await ready(page)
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
