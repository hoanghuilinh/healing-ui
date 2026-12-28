import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Hành vi Badge (không phụ thuộc điểm ảnh): kích thước theo Figma, tên đọc, nút xoá và focus.

test("badge: cao 20, 24, 28 px; chỉ icon vuông", async ({ page }) => {
  await page.goto("/docs/components/badge")
  const sizes = await page
    .locator('section[aria-labelledby="size"] [data-slot="badge"]')
    .evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect()
        return [Math.round(r.width), Math.round(r.height)]
      })
    )
  expect(sizes.map(([, h]) => h)).toEqual([
    20, 24, 28, 20, 24, 28, 20, 24, 28, 20, 24, 28,
  ])
  expect(sizes.slice(3, 6)).toEqual([
    [20, 20],
    [24, 24],
    [28, 28],
  ])
})

test("badge: chỉ icon có role img và tên đọc", async ({ page }) => {
  await page.goto("/docs/components/badge")
  await expect(
    page.getByRole("img", { name: "Featured" }).first()
  ).toBeVisible()
})

test("badge: nút xoá có tên Remove {chữ}, xoá xong focus sang Badge kế tiếp", async ({
  page,
}) => {
  await page.goto("/docs/components/badge")
  await ready(page)
  const list = page.getByRole("list", { name: "Thẻ đã chọn" })
  await list.getByRole("button", { name: "Remove Design" }).focus()
  await page.keyboard.press("Enter")
  await expect(list.getByRole("button", { name: "Remove Design" })).toHaveCount(
    0
  )
  await expect(
    list.getByRole("button", { name: "Remove Research" })
  ).toBeFocused()
  await page.keyboard.press("Space")
  await expect(
    list.getByRole("button", { name: "Remove Marketing" })
  ).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("button", { name: "Khôi phục" })).toBeFocused()
})
