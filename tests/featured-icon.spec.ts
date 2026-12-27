import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Featured icon: kích thước khung, đĩa trong và vòng outline theo Figma (1102:5338); icon ẩn với trình đọc.
test("featured-icon: khung, icon, đĩa trong theo size và type", async ({ page }) => {
  await page.goto("/docs/components/featured-icon")
  await ready(page)
  const sizes = page.locator("#size").locator("xpath=ancestor::section[1]").locator("[data-slot=featured-icon]")
  const read = (i: number) =>
    sizes.nth(i).evaluate((e) => {
      const el = e as HTMLElement
      const svg = el.querySelector("svg")
      const inner = el.querySelector(":scope > span:not([class*=absolute])") as HTMLElement | null
      const ring = el.querySelectorAll(":scope > span.absolute")[1] as HTMLElement | undefined
      return {
        w: el.offsetWidth,
        icon: svg ? Math.round(svg.getBoundingClientRect().width) : 0,
        inner: inner?.offsetWidth ?? 0,
        ring: ring?.offsetWidth ?? 0,
        hidden: el.getAttribute("aria-hidden"),
      }
    })
  // Hàng soft: 6 cỡ.
  const soft = await Promise.all([0, 1, 2, 3, 4, 5].map(read))
  expect(soft.map((s) => [s.w, s.icon])).toEqual([[24, 12], [32, 16], [40, 20], [48, 24], [56, 28], [80, 40]])
  expect(soft.every((s) => s.hidden === "true")).toBe(true)
  // Hàng outline: vòng trong.
  const outline = await Promise.all([6, 7, 8, 9, 10, 11].map(read))
  expect(outline.map((s) => s.ring)).toEqual([18, 24, 30, 36, 42, 60])
  // Hàng halo: đĩa trong và icon.
  const halo = await Promise.all([12, 13, 14, 15, 16, 17].map(read))
  expect(halo.map((s) => [s.inner, s.icon])).toEqual([[18, 12], [24, 16], [28, 16], [32, 20], [36, 20], [56, 28]])
})
