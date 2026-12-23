import { expect, test } from "@playwright/test"

// Tag input: Enter, dấu phẩy, dán, Backspace, mũi tên qua nút xoá, báo aria-live, validate.
const PAGE = "/docs/components/tag-input"

test("tag input: thêm, xoá bằng phím", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const input = page.getByRole("textbox", { name: "Nhãn", exact: true })
  const field = page.locator("[data-slot=field]").first()
  const tags = field.locator("[data-slot=tag]")
  await expect(tags).toHaveCount(3)
  await input.fill("figma")
  await input.press("Enter")
  await expect(tags).toHaveCount(4)
  await expect(field.locator("[aria-live=polite]")).toHaveText("figma added")
  await input.fill("a")
  await input.press(",")
  await expect(tags).toHaveCount(5)
  // Trùng thì bỏ qua.
  await input.fill("UX")
  await input.press("Enter")
  await expect(tags).toHaveCount(5)
  await input.press("Backspace")
  await expect(tags).toHaveCount(4)
  await expect(field.locator("[aria-live=polite]")).toHaveText("a removed")
  // ← ở đầu ô đi vào nút xoá thẻ cuối; → ở thẻ cuối về ô.
  await input.press("ArrowLeft")
  await expect(field.getByRole("button", { name: "Remove figma", exact: true })).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(field.getByRole("button", { name: "Remove nghiên cứu", exact: true })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowRight")
  await expect(input).toBeFocused()
  // Bấm X: xoá và về ô.
  await field.getByRole("button", { name: "Remove UX", exact: true }).click()
  await expect(tags).toHaveCount(3)
  await expect(input).toBeFocused()
})

test("tag input: dán danh sách, thẻ sai, cao ô", async ({ page, context }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const email = page.getByRole("textbox", { name: "Mời thành viên" })
  await expect(page.getByRole("button", { name: "Remove an@healing, invalid value" })).toBeVisible()
  await expect(email).toHaveAttribute("aria-invalid", "true")
  await page.getByRole("button", { name: "Remove an@healing, invalid value" }).click()
  await expect(email).not.toHaveAttribute("aria-invalid", "true")
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await email.focus()
  await page.evaluate(() => navigator.clipboard.writeText("a@b.vn, c@d.vn"))
  await page.keyboard.press("ControlOrMeta+V")
  await expect(page.locator("[data-slot=field]").filter({ has: email }).locator("[data-slot=tag]")).toHaveCount(4)
  const box = (s: string) => page.getByRole("textbox", { name: `Nhãn (${s})` }).locator("xpath=ancestor::*[@data-slot='tag-input']")
  expect((await box("xs").boundingBox())?.height).toBe(32)
  expect((await box("lg").boundingBox())?.height).toBe(44)
})

test("tag input multi-line: ô cao 128, kéo giãn dọc, bộ đếm theo số thẻ", async ({ page }) => {
  await page.goto("/docs/components/tag-input")
  await page.waitForLoadState("networkidle")
  const sec = page.locator('section[aria-labelledby="multi-line"]')
  const box = sec.locator("[data-slot=tag-input]")
  await expect(box).toHaveAttribute("data-layout", "multi-line")
  const style = await box.evaluate((e) => ({ h: e.getBoundingClientRect().height, resize: getComputedStyle(e).resize, pt: getComputedStyle(e).paddingTop }))
  expect(style.h).toBeGreaterThanOrEqual(128)
  expect(style.resize).toBe("vertical")
  expect(style.pt).toBe("12px")
  await expect(sec.getByText("3/10")).toBeVisible()
  const input = sec.getByRole("textbox", { name: "Người nhận" })
  await input.fill("dung@healing.vn")
  await input.press("Enter")
  await expect(sec.getByText("4/10")).toBeVisible()
  // Bấm khoảng trống trong ô thì focus ô nhập.
  const b = (await box.boundingBox())!
  await box.click({ position: { x: b.width / 2, y: b.height - 20 } })
  await expect(input).toBeFocused()
})

test("tag input: cỡ thẻ, chữ gõ, đệm và icon lỗi theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  // Figma single-line: thẻ 20 (xs, sm), 24 (md, lg); đệm phải 8 (xs), 12 (sm, md, lg); thẻ cách chữ 6.
  for (const [s, tagH, pr] of [["xs", 20, "8px"], ["sm", 20, "12px"], ["md", 24, "12px"], ["lg", 24, "12px"]] as const) {
    const input = page.getByRole("textbox", { name: `Nhãn (${s})` })
    const box = input.locator("xpath=ancestor::*[@data-slot='tag-input']")
    expect((await box.locator("[data-slot=tag]").first().boundingBox())?.height).toBe(tagH)
    expect((await input.boundingBox())?.height).toBe(tagH)
    await expect(box).toHaveCSS("padding-right", pr)
    await expect(box).toHaveCSS("column-gap", "6px")
  }
  // Ô lỗi có icon cảnh báo cuối ô.
  const email = page.getByRole("textbox", { name: "Mời thành viên" })
  const box = email.locator("xpath=ancestor::*[@data-slot='tag-input']")
  await expect(box.locator("[data-slot=tag-input-error]")).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Nhãn (sm)" }).locator("xpath=ancestor::*[@data-slot='tag-input']").locator("[data-slot=tag-input-error]")).toBeHidden()
})
