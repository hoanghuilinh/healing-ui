import { expect, test } from "@playwright/test"

// Hành vi Close button (docs/mapping/close-button.md): cạnh, padding, icon theo 9 size của Figma; tên đọc mặc định "Close";
// base icon fg-quaternary; khoá mờ 50%; PopoverClose dùng CloseButton 3xs và vẫn đóng khung.

const PAGE = "/docs/components/close-button"

test("close-button: cạnh, padding, icon theo size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const rows = await page.locator('section[aria-labelledby="size"] [data-slot=close-button]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      const svg = e.querySelector("svg")!.getBoundingClientRect()
      return [e.getAttribute("data-size"), r.width, r.height, getComputedStyle(e).paddingTop, svg.width]
    })
  )
  const EXP: Record<string, [number, string, number]> = {
    "5xs": [16, "2px", 12], "4xs": [20, "4px", 12], "3xs": [24, "4px", 16], "2xs": [28, "6px", 16], xs: [32, "8px", 16],
    sm: [36, "8px", 20], md: [40, "10px", 20], lg: [44, "12px", 20], xl: [48, "12px", 24],
  }
  expect(rows).toHaveLength(9)
  for (const [size, w, h, pad, icon] of rows as [string, number, number, string, number][]) {
    expect([w, h, pad, icon]).toEqual([EXP[size][0], EXP[size][0], EXP[size][1], EXP[size][2]])
  }
})

test("close-button: tên đọc, phím, khoá", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const base = page.getByRole("button", { name: "Close (base)" })
  await expect(base).toBeVisible()
  await expect(base.locator("svg")).toHaveAttribute("aria-hidden", "true")
  const disabled = page.getByRole("button", { name: "Close (khoá)", exact: true })
  await expect(disabled).toBeDisabled()
  expect(await disabled.evaluate((e) => getComputedStyle(e).opacity)).toBe("0.5")
  await base.focus()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Shift+Tab")
  expect(await base.evaluate((e) => e.matches(":focus-visible"))).toBe(true)
})
