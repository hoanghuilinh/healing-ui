import { expect, test } from "@playwright/test"

// Hành vi Status badge (không phụ thuộc điểm ảnh): kích thước Figma, icon tiến độ, màu, chữ.

test("status-badge: cao 20, 24, 28; icon 12, 16, 16", async ({ page }) => {
  await page.goto("/docs/components/status-badge")
  const rows = page.locator('section[aria-labelledby="size"] [data-slot="status-badge"]')
  const sizes = await rows.evaluateAll((els) =>
    els
      .filter((e) => e.getAttribute("data-status") === "to-do")
      .map((e) => [
        Math.round(e.getBoundingClientRect().height),
        Math.round(
          e.querySelector('[data-slot="status-badge-progress"]')!.getBoundingClientRect().width
        ),
      ])
  )
  expect(sizes).toEqual([
    [20, 12],
    [24, 16],
    [28, 16],
  ])
})

test("status-badge: quạt tiến độ 0, 25, 50, 100% theo trạng thái", async ({
  page,
}) => {
  await page.goto("/docs/components/status-badge")
  const section = page.locator('section[aria-labelledby="status"]')
  const sector = (s: string) =>
    section.locator(
      `[data-status="${s}"] [data-slot="status-badge-progress"] > span:nth-child(2)`
    )
  await expect(sector("to-do")).toHaveCount(0)
  for (const [s, pct] of [
    ["in-progress", "25%"],
    ["in-review", "50%"],
  ] as const) {
    const bg = await sector(s).evaluate((e) => getComputedStyle(e).backgroundImage)
    expect(bg).toContain("conic-gradient")
    expect(bg).toContain(pct)
  }
  await expect(sector("done")).toHaveClass(/bg-current/)
  // blocked, cancelled dùng icon (svg), không có vòng tiến độ.
  for (const s of ["blocked", "cancelled"])
    await expect(section.locator(`[data-status="${s}"] svg`)).toHaveCount(1)
})

test("status-badge: màu theo trạng thái, cancelled chữ 600, icon ẩn", async ({
  page,
}) => {
  await page.goto("/docs/components/status-badge")
  const section = page.locator('section[aria-labelledby="status"]')
  await expect(section.locator('[data-status="in-progress"]')).toHaveClass(
    /bg-utility-blue-100 text-utility-blue-700/
  )
  await expect(section.locator('[data-status="cancelled"]')).toHaveClass(
    /text-utility-neutral-600/
  )
  await expect(section.locator('[data-status="done"]')).toHaveText("Done")
  await expect(
    section.locator('[data-status="done"] > span').first()
  ).toHaveAttribute("aria-hidden", "true")
})

test("status-badge: children thay chữ, giữ status và icon", async ({ page }) => {
  await page.goto("/docs/components/status-badge")
  const b = page.locator('section[aria-labelledby="label"] [data-slot="status-badge"]')
  await expect(b).toHaveCount(3)
  await expect(b.nth(1)).toHaveText("Đang làm")
  await expect(b.nth(1)).toHaveAttribute("data-status", "in-progress")
  await expect(b.nth(1).locator('[aria-hidden="true"]')).toHaveCount(1)
})
