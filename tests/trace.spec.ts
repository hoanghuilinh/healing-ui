import { expect, test, type Locator } from "@playwright/test"

import { ready } from "./hydrated"

// Trace: mở ra bằng bàn phím, màu theo status, câu dài cắt nhưng phần phụ còn nguyên.

test("trace: Enter, Space mở và đóng, focus ở lại", async ({ page }) => {
  await page.goto("/docs/components/trace")
  await ready(page)
  const trigger = page.getByRole("button", { name: /Ran pnpm test cache/ })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  const output = page.getByText(/^Test Files\s+1 passed/)
  await expect(output).toBeVisible()
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(output).toHaveCount(0)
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

test("trace: còn chỗ thì chữ phụ hiện đủ; tiêu đề dài thì chỉ tiêu đề bị cắt", async ({
  page,
}) => {
  const cut = (box: Locator) =>
    box.evaluateAll((all) =>
      all
        .filter((el) => el.scrollWidth > el.clientWidth)
        .map((el) => el.textContent)
    )
  const about = page.locator("[data-slot=trace-description]")
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto("/docs/components/sources")
  await expect(about.first()).toContainText(".")
  expect(await about.count()).toBeGreaterThan(2)
  expect(await cut(about)).toEqual([])
  expect(await cut(page.locator("[data-slot=trace-title]"))).toEqual([])

  // Tiêu đề dài: chữ phụ ngắn đứng nguyên, tiêu đề nhường chỗ.
  await page.goto("/docs/components/trace")
  await ready(page)
  const line = page
    .locator("[data-slot=trace-line]")
    .filter({ has: about })
    .first()
  const title = line.locator("[data-slot=trace-title]")
  await title.evaluate(
    (el) => (el.textContent = "A very long title ".repeat(20))
  )
  expect(await cut(title)).toHaveLength(1)
  expect(await cut(line.locator(about))).toEqual([])
})
