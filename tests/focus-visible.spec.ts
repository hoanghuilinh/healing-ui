import { expect, test } from "@playwright/test"

import { DOCS, open, PER_KIND, VIEWS, weakFocus } from "./focus-pixels"

// Thanh trên, mục lục, hộp mã, bảng, link chữ của trang docs dùng viền chung khai ở globals.css: thử một trang là đủ.
test("thấy phần tử đang focus: giao diện của trang tài liệu", async ({
  page,
}) => {
  await open(page, "/docs/components/label")
  expect(await weakFocus(page, 1, true)).toEqual([])
})

for (const path of DOCS)
  test(`thấy phần tử đang focus: ${path}`, async ({ page }) => {
    // Hai ảnh cho mỗi phần tử: trang nhiều điều khiển (Color picker) mất 23 giây trên CI, sát giới hạn 30.
    test.slow()
    await open(page, path)
    expect(await weakFocus(page, PER_KIND)).toEqual([])
  })

for (const path of VIEWS)
  test(`thấy phần tử đang focus: ${path}`, async ({ page }) => {
    await open(page, path)
    expect(await weakFocus(page, 1)).toEqual([])
  })
