import { expect, test } from "@playwright/test"

// Button utility (docs/mapping/button-utility.md): 4 cỡ 20, 24, 28, 32; bo 6; tên đọc là accessibleLabel, tooltip khi focus.

const PAGE = "/docs/components/button-utility"

test("button utility: cỡ, bo góc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [size, px] of [["4xs", 20], ["3xs", 24], ["2xs", 28], ["xs", 32]] as const) {
    const b = page.getByRole("button", { name: `Sao chép (${size})` })
    const box = (await b.boundingBox())!
    expect([box.width, box.height]).toEqual([px, px])
    expect(await b.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("6px")
  }
  const xsIcon = page.getByRole("button", { name: "Sao chép (xs)" }).locator("svg")
  expect((await xsIcon.boundingBox())!.width).toBe(20)
})

test("button utility: toolbar, tooltip khi focus", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = page.getByRole("toolbar", { name: "Định dạng" })
  const bold = bar.getByRole("button", { name: "In đậm" })
  await bold.focus()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Shift+Tab")
  // Tooltip của nút trước có thể còn đang mờ dần (data-closed): chỉ đọc cái đang mở.
  await expect(page.locator('[role="tooltip"][data-open]')).toHaveText("In đậm")
  await expect(page.getByRole("button", { name: "Xoá (secondary, khoá)" })).toBeDisabled()
})

test("button utility: icon 16 ở 4xs, 3xs, 2xs (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const size of ["4xs", "3xs", "2xs"]) {
    const icon = page.getByRole("button", { name: `Sao chép (${size})` }).locator("svg")
    expect((await icon.boundingBox())!.width).toBe(16)
  }
})
