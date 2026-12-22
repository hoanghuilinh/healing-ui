import { expect, test } from "@playwright/test"

// Trace: mở ra bằng bàn phím, màu theo status, câu dài cắt nhưng phần phụ còn nguyên.

test("trace: Enter, Space mở và đóng, focus ở lại", async ({ page }) => {
  await page.goto("/docs/components/trace")
  await page.waitForLoadState("networkidle")
  const trigger = page.getByRole("button", { name: /Ran pnpm test cache/ })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(page.getByText("Test Files 1 passed")).toHaveCount(0)
  await page.keyboard.press("Space")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(trigger).toBeFocused()
})

test("trace: màu theo status, icon ẩn với trình đọc màn hình", async ({
  page,
}) => {
  await page.goto("/docs/components/trace")
  const line = (text: string) =>
    page.locator('[data-slot="trace-line"]', { hasText: text })
  const token = (name: string) =>
    page.evaluate((n) => {
      const el = document.createElement("i")
      el.style.color = `var(${n})`
      document.body.append(el)
      const color = getComputedStyle(el).color
      el.remove()
      return color
    }, name)
  await expect(line("Failed to read the project files")).toHaveCSS(
    "color",
    await token("--color-text-error-primary")
  )
  await expect(line("Reading the project files")).toHaveCSS(
    "color",
    await token("--color-text-secondary")
  )
  await expect(
    page.locator('[data-slot="trace-icon"]:not([aria-hidden="true"])')
  ).toHaveCount(0)
})

test("trace: câu dài cắt một dòng, không tràn khung", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto("/docs/components/trace")
  const title = page.locator('[data-slot="trace-title"]', {
    hasText: "very/long/path",
  })
  const { client, scroll } = await title.evaluate((el) => ({
    client: el.clientWidth,
    scroll: el.scrollWidth,
  }))
  expect(scroll).toBeGreaterThan(client)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(375)
})
