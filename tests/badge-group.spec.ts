import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Badge group và Dot (không phụ thuộc điểm ảnh): kích thước Figma, thẻ, tên đọc, bàn phím.

test("badge-group: cao 28 (md), 32 (lg)", async ({ page }) => {
  await page.goto("/docs/components/badge-group")
  const heights = await page
    .locator('section[aria-labelledby="size"] [data-slot="badge-group"]')
    .evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().height))
    )
  expect(heights).toEqual([28, 28, 28, 32, 32, 32])
})

test("badge-group: có href là liên kết, tên đọc ghép label và câu", async ({
  page,
}) => {
  await page.goto("/docs/components/badge-group")
  await ready(page)
  const link = page
    .locator('section[aria-labelledby="size"]')
    .getByRole("link", { name: /^New\s*:\s*Read the roadmap$/ })
    .first()
  await expect(link).toHaveAttribute("href", "#size")
  await link.focus()
  await expect(link).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#size$/)
})

test("badge-group: trailing đọc câu trước, Badge sau", async ({ page }) => {
  await page.goto("/docs/components/badge-group")
  await expect(
    page
      .locator('section[aria-labelledby="pill-color"]')
      .getByRole("link", { name: /^brand message\s*:\s*New$/ })
  ).toBeVisible()
})

test("dot: chấm 6, 8, 10 px; ẩn với trình đọc màn hình", async ({ page }) => {
  await page.goto("/docs/components/dot")
  const dots = page.locator(
    'section[aria-labelledby="variant"] [data-slot="dot"]'
  )
  const sizes = await dots.evaluateAll((els) =>
    els.slice(0, 3).map((e) => {
      const s = getComputedStyle(e, "::before")
      return [s.width, s.height]
    })
  )
  expect(sizes).toEqual([
    ["6px", "6px"],
    ["8px", "8px"],
    ["10px", "10px"],
  ])
  await expect(dots.first()).toHaveAttribute("aria-hidden", "true")
})

test("badge-group: modern color gray có chấm gray (FB-26)", async ({
  page,
}) => {
  await page.goto("/docs/components/badge-group")
  const section = page.locator('section[aria-labelledby="badge-modern"]')
  const gray = section
    .getByRole("link", { name: /gray message/ })
    .locator('[data-slot="dot"], [data-slot="badge-dot"]')
  await expect(gray).toHaveCount(2)
  for (const dot of await gray.all())
    await expect(dot).toHaveClass(/text-utility-neutral-500/)
})

test("badge-group: chấm leading modern có quầng 3 px như Figma", async ({
  page,
}) => {
  await page.goto("/docs/components/badge-group")
  const dot = page
    .locator('section[aria-labelledby="badge-modern"]')
    .getByRole("link", { name: /brand message/ })
    .first()
    .locator('[data-slot="badge-dot"]')
  const shadow = await dot.evaluate(
    (e) => getComputedStyle(e, "::before").boxShadow
  )
  expect(shadow).toMatch(/0px 0px 0px 3px/)
})
