import { expect, test } from "@playwright/test"

// Password input (docs/mapping/password-input.md): nút mắt aria-pressed giữ tên, đổi type; thước đo 4 vạch theo mức,
// điều kiện cập nhật khi gõ và đọc được bằng chữ; ô nối vào thước đo bằng aria-describedby.

const PAGE = "/docs/components/password-input"

test("password input: nút mắt", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const input = page.getByLabel("Password", { exact: true })
  await expect(input).toHaveAttribute("type", "password")
  await expect(input).toHaveAttribute("autocomplete", "current-password")
  const eye = page.locator("#sign-in").locator("xpath=following::button[@aria-pressed][1]")
  await expect(eye).toHaveAccessibleName("Show password")
  await eye.click()
  await expect(input).toHaveAttribute("type", "text")
  await expect(eye).toHaveAttribute("aria-pressed", "true")
  await expect(eye).toHaveAccessibleName("Show password")

  const heights: Record<string, number> = { xs: 32, sm: 36, md: 40, lg: 44 }
  for (const [size, h] of Object.entries(heights)) {
    const box = await page.getByLabel(`Password, size ${size}`).locator("xpath=..").boundingBox()
    expect(box!.height).toBe(h)
  }
})

test("password input: thước đo và điều kiện", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const input = page.getByLabel("New password").and(page.locator("input"))
  await expect(input).toHaveAttribute("autocomplete", "new-password")
  const id = await input.getAttribute("aria-describedby")
  expect(id).toBeTruthy()
  const meter = page.locator(`[id="${id!.split(" ").find((x) => x.endsWith("-strength"))}"]`)
  await expect(meter).toHaveAttribute("data-strength", "0")
  await expect(meter).toContainText("Not set")

  await input.fill("abc")
  await expect(meter).toHaveAttribute("data-strength", "1")
  await expect(meter).toContainText("Weak")
  await expect(meter.getByRole("listitem").first()).toContainText("not met")

  await input.fill("Abcdefg1!")
  await expect(meter).toHaveAttribute("data-strength", "4")
  await expect(meter).toContainText("Strong")
  await expect(meter.locator("li[data-met]")).toHaveCount(4)
  // Bốn vạch cùng màu xanh (chờ hết chuyển màu 200 ms).
  await expect
    .poll(async () =>
      new Set(await meter.locator("[aria-hidden=true] > span").evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor))).size
    )
    .toBe(1)
})
