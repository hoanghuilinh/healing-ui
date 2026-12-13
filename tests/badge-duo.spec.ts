import { expect, test } from "@playwright/test"

// Hành vi Badge duo (không phụ thuộc điểm ảnh): cao 20, viền trong, viết hoa bằng CSS, font mono.

test("badge-duo: cao 20, viền 1 px nằm trong, không đổi chiều cao", async ({
  page,
}) => {
  await page.goto("/docs/components/badge-duo")
  const badges = page.locator('section[aria-labelledby="color"] [data-slot="badge-duo"]')
  await expect(badges).toHaveCount(4)
  const info = await badges.evaluateAll((els) =>
    els.map((e) => {
      const s = getComputedStyle(e)
      return [
        Math.round(e.getBoundingClientRect().height),
        s.outlineWidth,
        s.outlineOffset,
        e.getAttribute("data-color"),
      ]
    })
  )
  expect(info).toEqual([
    [20, "1px", "-1px", "brand"],
    [20, "1px", "-1px", "error"],
    [20, "1px", "-1px", "success"],
    [20, "1px", "-1px", "gray"],
  ])
})

test("badge-duo: nhãn viết hoa bằng CSS, chữ gốc giữ nguyên; giá trị font mono", async ({
  page,
}) => {
  await page.goto("/docs/components/badge-duo")
  const badge = page
    .locator('section[aria-labelledby="examples-list"] [data-slot="badge-duo"]')
    .first()
  const [label, value] = [badge.locator("span").nth(0), badge.locator("span").nth(1)]
  await expect(label).toHaveText("Coverage")
  expect(await label.evaluate((e) => getComputedStyle(e).textTransform)).toBe("uppercase")
  expect(await value.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/mono/i)
})

test("badge-duo: gray dùng nền 100, viền 300; brand nền 50", async ({ page }) => {
  await page.goto("/docs/components/badge-duo")
  const s = page.locator('section[aria-labelledby="color"] [data-slot="badge-duo"]')
  await expect(s.first().locator("span").first()).toHaveClass(/bg-utility-brand-50/)
  await expect(s.last()).toHaveClass(/outline-utility-neutral-300/)
  await expect(s.last().locator("span").first()).toHaveClass(/bg-utility-neutral-100/)
})
