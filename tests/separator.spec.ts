import { expect, test } from "@playwright/test"

// Hành vi Separator (không phụ thuộc điểm ảnh): role, hướng, decorative, có children thì đường
// aria-hidden và nội dung đọc, Tab được. Số đo: docs/mapping/separator.md.

test("separator: đường trơn role separator, cao 1 px; dọc có aria-orientation", async ({ page }) => {
  await page.goto("/docs/components/separator")
  await page.waitForLoadState("networkidle")
  const h = page.locator('section[aria-labelledby="orientation"] [data-slot="separator"][aria-orientation="horizontal"]').first()
  await expect(h).toHaveAttribute("role", "separator")
  expect(await h.evaluate((e) => e.getBoundingClientRect().height)).toBe(1)
  const tones = await page
    .locator('section[aria-labelledby="tone"] [data-slot="separator"]')
    .evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor))
  expect(new Set(tones).size).toBeGreaterThanOrEqual(3)
})

test("separator: decorative thành role none, aria-hidden, vẫn rộng 1 px theo chiều cao hàng", async ({ page }) => {
  await page.goto("/docs/components/separator")
  await page.waitForLoadState("networkidle")
  const v = page.locator('section[aria-labelledby="orientation"] [data-slot="separator"][aria-orientation="vertical"]').first()
  await expect(v).toHaveAttribute("role", "none")
  await expect(v).toHaveAttribute("aria-hidden", "true")
  const [w, hgt] = await v.evaluate((e) => {
    const r = e.getBoundingClientRect()
    return [r.width, r.height]
  })
  expect(w).toBe(1)
  expect(hgt).toBe(20)
})

test("separator: có children thì không mang role, đường aria-hidden, nút Tab tới được", async ({ page }) => {
  await page.goto("/docs/components/separator")
  await page.waitForLoadState("networkidle")
  const withText = page.locator('section[aria-labelledby="text"] [data-slot="separator"]').first()
  await expect(withText).not.toHaveAttribute("role", /.*/)
  expect(await withText.locator('> span[aria-hidden="true"]').count()).toBe(2)
  await expect(withText).toContainText("Or")
  const start = page.locator('section[aria-labelledby="text"] [data-slot="separator"]').nth(2)
  expect(await start.locator('> span[aria-hidden="true"]').count()).toBe(1)
  const btn = page.locator('section[aria-labelledby="action"] [data-slot="separator"] button').first()
  await btn.focus()
  await expect(btn).toBeFocused()
  await expect(page.getByRole("button", { name: "Add section" })).toBeVisible()
})

test("separator: band nền bg-secondary, không có đường", async ({ page }) => {
  await page.goto("/docs/components/separator")
  await page.waitForLoadState("networkidle")
  const band = page.locator('section[aria-labelledby="band"] [data-slot="separator"][data-variant="band"]').first()
  expect(await band.locator('> span[aria-hidden="true"]').count()).toBe(0)
  const bg = await band.evaluate((e) => getComputedStyle(e).backgroundColor)
  expect(bg).not.toBe("rgba(0, 0, 0, 0)")
})

test("divider Stable: band giữa cao 36 bo 8; band đầu hàng (solid-text-divider) cao 28, vuông góc, chữ hoa 12 (Figma Divider 1252:126874)", async ({ page }) => {
  await page.goto("/review/divider")
  await page.waitForLoadState("networkidle")
  const band = page.locator("#text-background-fill [data-slot=separator]")
  expect((await band.boundingBox())!.height).toBe(36)
  await expect(band).toHaveCSS("border-top-left-radius", "8px")
  const solid = page.locator("#solid-text-divider-background-fill [data-slot=separator]")
  expect((await solid.boundingBox())!.height).toBe(28)
  await expect(solid).toHaveCSS("border-top-left-radius", "0px")
  await expect(solid).toHaveCSS("text-transform", "uppercase")
  await expect(solid).toHaveCSS("font-size", "12px")
  await expect(solid).toHaveCSS("padding-left", "20px")
})
