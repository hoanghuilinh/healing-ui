import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Kbd (docs/mapping/kbd.md mục 1 đến 11): cỡ, khoảng cách nhóm, tên đọc của ký hiệu, ⌘ hoặc Ctrl theo máy.

const PAGE = "/docs/components/kbd"

test("kbd: size sm, md cao 20, 24 px; tối thiểu vuông; nhóm cách 4 px", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const groups = page.locator('section[aria-labelledby="size"] [data-slot=kbd-group]')
  for (const [i, h] of [20, 24].entries()) {
    const boxes = await groups.nth(i).locator("[data-slot=kbd]").evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    )
    for (const b of boxes) {
      expect(b.height).toBe(h)
      expect(b.width).toBeGreaterThanOrEqual(h)
    }
    expect(boxes[1].left - boxes[0].right).toBe(4)
  }
})

test("kbd: ký hiệu có tên đọc ẩn, ký hiệu hiện ra aria-hidden, không có aria-label", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const sec = page.locator('section[aria-labelledby="group"]')
  await expect(sec.locator("[data-slot=kbd]").first()).toHaveText("Ctrl")
  const shift = sec.locator("[data-slot=kbd]").nth(1)
  await expect(shift.locator('[aria-hidden="true"]')).toHaveText("⇧")
  await expect(shift.locator(".sr-only")).toHaveText(/Shift/)
  expect(await page.locator("[data-slot=kbd][aria-label]").count()).toBe(0)
  await expect(page.locator("main")).toContainText("Up arrow")
  // Mũi tên là icon HL 12 px (size sm), không phải ký tự.
  const up = sec.locator("[data-slot=kbd]", { hasText: "Up arrow" })
  expect(await up.locator("svg").evaluate((e) => e.getBoundingClientRect().width)).toBe(12)
  expect(await up.textContent()).not.toContain("↑")
})

// Playwright cho WebKit tự xưng là máy Mac, nên nói rõ máy ở cả hai nhóm.
test.describe("máy Windows", () => {
  test.use({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  })
  test("kbd: mod hiện Ctrl ở máy không phải Apple", async ({ page }) => {
    await page.goto(PAGE)
    await ready(page)
    const k = page.locator('section[aria-labelledby="mod"] [data-slot=kbd]').first()
    await expect(k).toHaveText("Ctrl K")
    await expect(page.getByRole("button", { name: /Tìm component/ }).locator("[data-slot=kbd]")).toHaveText("Ctrl K")
  })
})

test.describe("máy Apple", () => {
  test.use({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  })
  test("kbd: mod hiện ⌘ trên máy Apple, đọc là Command", async ({ page }) => {
    await page.goto(PAGE)
    await ready(page)
    const k = page.locator('section[aria-labelledby="mod"] [data-slot=kbd]').first()
    await expect(k.locator('[aria-hidden="true"]')).toHaveText("⌘")
    await expect(k.locator(".sr-only")).toHaveText(/Command/)
    await expect(k).toContainText("K")
  })
})

test("kbd: chữ text-quaternary, không nền, không bấm được", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const k = page.locator('section[aria-labelledby="basic"] [data-slot=kbd]').first()
  const s = await k.evaluate((e) => {
    const c = getComputedStyle(e)
    return { bg: c.backgroundColor, pe: c.pointerEvents, us: c.userSelect }
  })
  expect(s).toEqual({ bg: "rgba(0, 0, 0, 0)", pe: "none", us: "none" })
})
