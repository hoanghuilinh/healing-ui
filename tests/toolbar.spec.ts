import { expect, test } from "@playwright/test"

// Hành vi Toolbar: một điểm Tab, phím mũi tên đi giữa nút, nút bật tắt aria-pressed, nút 32, floating có khung.
const PAGE = "/docs/components/toolbar"

test("toolbar: roving tabindex, phím mũi tên, aria-pressed, cỡ 32", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = page.getByRole("toolbar", { name: "Định dạng", exact: true })
  const bold = bar.getByRole("button", { name: "In đậm" })
  const italic = bar.getByRole("button", { name: "In nghiêng" })
  await expect(bold).toHaveAttribute("aria-pressed", "true")
  await expect(italic).toHaveAttribute("aria-pressed", "false")
  const box = await bold.boundingBox()
  expect([box?.width, box?.height]).toEqual([32, 32])
  await bold.focus()
  await page.keyboard.press("ArrowRight")
  await expect(italic).toBeFocused()
  await page.keyboard.press("Space")
  await expect(italic).toHaveAttribute("aria-pressed", "true")
  await bold.focus()
  await page.keyboard.press("ArrowLeft") // loopFocus: từ nút đầu quay về nút cuối (nút khoá vẫn nhận focus)
  await expect(bar.getByRole("button", { name: "Làm lại" })).toBeFocused()
  // Chỉ một nút trong thanh có tabindex 0
  expect(await bar.locator('[tabindex="0"]').count()).toBe(1)
  const floating = page.getByRole("toolbar", { name: "Định dạng vùng chọn" })
  expect(await floating.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("12px")
})

test("toolbar: thanh nổi viền phía trong, đệm 6 (Figma)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bar = page.getByRole("toolbar", { name: "Định dạng vùng chọn" })
  // Figma floating toolbar: stroke inside, Content đệm 6: không có border CSS, viền là inset box-shadow.
  await expect(bar).toHaveCSS("border-top-width", "0px")
  await expect(bar).toHaveCSS("padding-top", "6px")
  expect(await bar.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("inset")
})
