import { expect, test } from "@playwright/test"

// Hành vi Count badge (không phụ thuộc điểm ảnh): kích thước Figma, 99+, viền tách, màu.

test("count-badge: cao 16, 20, 24; một chữ số là hình tròn", async ({
  page,
}) => {
  await page.goto("/docs/components/count-badge")
  const boxes = await page
    .locator('section[aria-labelledby="size"] [data-slot="count-badge"]')
    .evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect()
        return [Math.round(r.width), Math.round(r.height), e.textContent]
      })
    )
  // Mỗi size: 8, 24, 999 (hiện 99+).
  expect(boxes.map((b) => b[1])).toEqual([16, 16, 16, 20, 20, 20, 24, 24, 24])
  expect([boxes[0][0], boxes[3][0], boxes[6][0]]).toEqual([16, 20, 24])
  expect(boxes.map((b) => b[2])).toEqual([
    "8",
    "24",
    "99+",
    "8",
    "24",
    "99+",
    "8",
    "24",
    "99+",
  ])
  // Số dài giãn ngang.
  expect(boxes[2][0]).toBeGreaterThan(16)
})

test("count-badge: ring là viền 2 px ngoài, không đổi kích thước", async ({
  page,
}) => {
  await page.goto("/docs/components/count-badge")
  const badge = page
    .locator('section[aria-labelledby="ring"] [data-slot="count-badge"]')
    .first()
  const [shadow, height] = await badge.evaluate((e) => [
    getComputedStyle(e).boxShadow,
    Math.round(e.getBoundingClientRect().height),
  ])
  expect(shadow).toMatch(/0px 0px 0px 2px/)
  expect(height).toBe(16)
  await expect(badge).toHaveAttribute("aria-hidden", "true")
})

test("count-badge: solid error nền error-solid, soft gray nền utility 100", async ({
  page,
}) => {
  await page.goto("/docs/components/count-badge")
  const section = page.locator('section[aria-labelledby="type"]')
  const all = section.locator('[data-slot="count-badge"]')
  await expect(all.first()).toHaveClass(/bg-\(--color-bg-error-solid\)/)
  await expect(all.last()).toHaveClass(/bg-utility-neutral-100/)
  await expect(all.last()).toHaveClass(/text-utility-neutral-700/)
})
