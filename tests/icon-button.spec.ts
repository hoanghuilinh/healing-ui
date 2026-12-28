import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Icon button (không phụ thuộc điểm ảnh): khung vuông, tên đọc, vị trí chấm và số đếm như Figma.

const SIZES = [
  // size, cạnh, icon, Dot (x, y), Count badge (x, y): docs/mapping/icon-button.md
  ["2xs", 28, 16, [16, 4], [12, 3]],
  ["xs", 32, 16, [18, 6], [16, 5]],
  ["sm", 36, 20, [22, 6], [20, 5]],
  ["md", 40, 20, [24, 8], [22, 7]],
  ["lg", 44, 20, [26, 10], [24, 9]],
  ["xl", 48, 20, [28, 12], [26, 11]],
] as const

test("icon-button: khung vuông, icon 16 hoặc 20 px theo size", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button")
  const btns = page.locator(
    'section[aria-labelledby="size"] [data-slot="icon-button"]:not([data-example-code] *)'
  )
  await expect(btns).toHaveCount(6)
  const got = await btns.evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      const svg = e.querySelector("svg")!.getBoundingClientRect()
      return [Math.round(r.width), Math.round(r.height), Math.round(svg.width)]
    })
  )
  expect(got).toEqual(SIZES.map(([, s, i]) => [s, s, i]))
})

test("icon-button: chấm và số đếm đúng vị trí Figma, ẩn với trình đọc màn hình", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button")
  const rows = page.locator('section[aria-labelledby="indicator"] > div > div')
  for (const [slot, row, key] of [
    ["dot", 0, 3],
    ["count-badge", 1, 4],
  ] as const) {
    const pos = await rows
      .nth(row)
      .locator('[data-slot="icon-button"]')
      .evaluateAll(
        (els, s) =>
          els.map((e) => {
            const b = e.getBoundingClientRect()
            const d = e.querySelector(`[data-slot="${s}"]`)!
            const r = d.getBoundingClientRect()
            return [
              Math.round(r.left - b.left),
              Math.round(r.top - b.top),
              d.getAttribute("aria-hidden"),
            ]
          }),
        slot
      )
    expect(pos).toEqual(SIZES.map((s) => [...s[key], "true"]))
  }
})

test("icon-button: số từ hai chữ số giãn sang phải, thấy trọn chứ không bị cắt ở mép nút", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button")
  const buttons = page.getByRole("button", {
    name: "Notifications, 99+ unread",
  })
  await expect(buttons).toHaveCount(6)
  for (const button of await buttons.all()) {
    await button.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const seen = await button.evaluate((el) => {
      const badge = el.querySelector("[data-slot=count-badge]")!
      const box = badge.getBoundingClientRect()
      const at = document.elementFromPoint(
        box.right - 3,
        box.top + box.height / 2
      )
      return {
        text: badge.textContent,
        past: box.right > el.getBoundingClientRect().right,
        hit: el.contains(at),
      }
    })
    expect(seen).toEqual({ text: "99+", past: true, hit: true })
  }
})

test("icon-button: aria-label từ accessibleLabel; loading giữ tên, aria-busy, vẫn focus được", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button")
  await ready(page)
  await expect(
    page.getByRole("button", { name: "Notifications, 3 unread" })
  ).toHaveCount(6)
  const loading = page
    .locator('section[aria-labelledby="state"] [data-slot="icon-button"]')
    .nth(2)
  await expect(loading).toHaveAttribute("aria-label", "Add")
  await expect(loading).toHaveAttribute("aria-busy", "true")
  await loading.focus()
  await expect(loading).toBeFocused()
})
