import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Icon button group (không phụ thuộc điểm ảnh): kích thước viên, mục bỏ nền, viền, bóng,
// bo góc theo viên, tên nhóm. Số đo: docs/mapping/icon-button-group.md.

test("icon-button-group: viên 132 × 44 ngang, 44 × 132 dọc; mục 44 px", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button-group")
  const size = (sel: string) =>
    page
      .locator(sel)
      .first()
      .evaluate((e) => {
        const r = e.getBoundingClientRect()
        return [Math.round(r.width), Math.round(r.height)]
      })
  expect(
    await size('section[aria-labelledby="hierarchy"] [data-slot="icon-button-group"]')
  ).toEqual([132, 44])
  expect(
    await size(
      'section[aria-labelledby="orientation"] [data-slot="icon-button-group"][aria-label="Page actions (vertical elevated)"]'
    )
  ).toEqual([44, 132])
  expect(
    await size('section[aria-labelledby="hierarchy"] [data-group-item]')
  ).toEqual([44, 44])
})

test("icon-button-group: mục không nền, viền, bóng; viên mang nền và viền", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button-group")
  const groups = page.locator('[data-slot="icon-button-group"]')
  const n = await groups.count()
  expect(n).toBeGreaterThanOrEqual(5)
  const got = await groups.evaluateAll((els) =>
    els.map((g) => {
      const gs = getComputedStyle(g)
      const items = [...g.querySelectorAll("[data-group-item]")].map((i) => {
        const s = getComputedStyle(i)
        const before = getComputedStyle(i, "::before")
        return {
          bg: s.backgroundColor,
          // shadow-none của Tailwind là các lớp trong suốt: chỉ đếm lớp có màu.
          shadow: s.boxShadow === "none"
            ? 0
            : s.boxShadow
                .split(/,(?![^(]*\))/)
                .filter((l) => !l.trim().startsWith("rgba(0, 0, 0, 0)")).length,
          before: before.display,
        }
      })
      return {
        label: g.getAttribute("aria-label"),
        role: g.getAttribute("role"),
        groupBg: gs.backgroundColor,
        radius: gs.borderTopLeftRadius,
        items,
      }
    })
  )
  for (const g of got) {
    expect(g.role).toBe("group")
    expect(g.label).toBeTruthy()
    expect(g.groupBg).not.toBe("rgba(0, 0, 0, 0)")
    expect(parseFloat(g.radius)).toBeGreaterThan(20)
    for (const i of g.items) {
      expect(i).toEqual({ bg: "rgba(0, 0, 0, 0)", shadow: 0, before: "none" })
    }
  }
})

test("icon-button-group: mục đầu, cuối bo theo viên, mục giữa vuông; focus vẽ vòng trên mục", async ({
  page,
}) => {
  await page.goto("/docs/components/icon-button-group")
  await ready(page)
  const items = page.locator(
    'section[aria-labelledby="hierarchy"] [data-slot="icon-button-group"] >> nth=0'
  ).locator("[data-group-item]")
  const radii = await items.evaluateAll((els) =>
    els.map((e) => {
      const s = getComputedStyle(e)
      return [
        parseFloat(s.borderTopLeftRadius) > 20,
        parseFloat(s.borderTopRightRadius) > 20,
      ]
    })
  )
  expect(radii).toEqual([
    [true, false],
    [false, false],
    [false, true],
  ])
  await items.nth(1).focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  const shadow = await items
    .nth(1)
    .evaluate((e) => getComputedStyle(e).boxShadow)
  expect(shadow).not.toBe("none")
  await expect(items.nth(1)).toHaveAttribute("aria-label", "Add (secondary)")
})
