import { expect, test } from "@playwright/test"

const section = (page: import("@playwright/test").Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

test("carousel dọc: ↓ chuyển slide, nút lên xuống", async ({ page }) => {
  await page.goto("/docs/components/carousel")
  await page.waitForLoadState("networkidle")
  const root = section(page, "vertical").locator("[data-slot=carousel]")
  await expect(root).toHaveAttribute("data-orientation", "vertical")
  const vp = root.locator("[data-slot=carousel-content]")
  await vp.focus()
  await page.keyboard.press("ArrowDown")
  await expect.poll(() => vp.evaluate((e) => e.scrollTop)).toBeGreaterThan(100)
  await expect(root.getByRole("button", { name: "Previous slide" })).not.toHaveAttribute("aria-disabled")
  const prev = await root.getByRole("button", { name: "Previous slide" }).boundingBox()
  const next = await root.getByRole("button", { name: "Next slide" }).boundingBox()
  expect(next!.y).toBeGreaterThan(prev!.y + 100)
})

test("carousel tự chạy: chuyển sau thời gian, dừng bằng nút, aria-live off khi chạy", async ({ page }) => {
  await page.clock.install()
  await page.goto("/docs/components/carousel")
  await page.waitForLoadState("networkidle")
  const root = section(page, "autoplay").locator("[data-slot=carousel]")
  await root.scrollIntoViewIfNeeded()
  await page.mouse.move(0, 0)
  const toggle = root.getByRole("button", { name: "Stop slide rotation" })
  await expect(toggle).toBeVisible()
  await expect(root.locator("[aria-live]")).toHaveAttribute("aria-live", "off")
  await page.clock.runFor(6500)
  await expect(root.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true")

  // Bấm dừng: không chuyển nữa (focus vẫn ở nút, nút đổi tên).
  await toggle.click()
  await expect(root.getByRole("button", { name: "Start slide rotation" })).toBeVisible()
  await page.mouse.move(0, 0)
  await page.clock.runFor(13000)
  await expect(root.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true")
})

test("carousel tự chạy: giảm chuyển động thì không chạy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/docs/components/carousel")
  await page.waitForLoadState("networkidle")
  const root = section(page, "autoplay").locator("[data-slot=carousel]")
  await expect(root.getByRole("button", { name: "Start slide rotation" })).toBeVisible()
})
