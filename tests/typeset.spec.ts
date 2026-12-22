import { expect, test } from "@playwright/test"

// Typeset: thẻ HTML thường nhận kiểu theo cỡ; component đặt giữa bài giữ nguyên hình; bảng rộng không làm tràn trang.

test("typeset: đổi cỡ đổi tiêu đề, danh sách có dấu", async ({ page }) => {
  await page.goto("/typeset")
  await page.waitForLoadState("networkidle")
  const article = page.getByRole("article", { name: "Bài viết mẫu" })
  const heading = article.getByRole("heading", { level: 2 })
  await expect(heading).toHaveCSS("font-size", "30px")
  await expect(heading).toHaveCSS("margin-top", "0px")
  await page.getByRole("radio", { name: "sm: tài liệu" }).click()
  await expect(heading).toHaveCSS("font-size", "20px")
  await expect(article.locator("> ol")).toHaveCSS("list-style-type", "decimal")
  await expect(article.locator("ol ul")).toHaveCSS("list-style-type", "disc")
})

test("typeset: component đặt giữa bài không nhận kiểu", async ({ page }) => {
  await page.goto("/typeset")
  await page.waitForLoadState("networkidle")
  const read = (el: Element) => {
    const s = getComputedStyle(el)
    return [s.fontSize, s.fontWeight, s.color, s.margin, s.padding].join("|")
  }
  const title = page
    .getByRole("article")
    .locator("[data-slot=alert] [data-slot=alert-title]")
  const inside = await title.evaluate(read)
  // Đưa Alert ra ngoài Typeset rồi so lại.
  const outside = await title.evaluate((el) => {
    document.body.append(el.closest("[data-slot=alert]")!)
    const s = getComputedStyle(el)
    return [s.fontSize, s.fontWeight, s.color, s.margin, s.padding].join("|")
  })
  expect(inside).toBe(outside)
})

test("typeset: màn hẹp không tràn trang", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/typeset")
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
})
