import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { normalize, searchDocs } from "../src/lib/search"
import { THEMES } from "./pages"

// Search Cmd+K (giai đoạn 3b): tìm theo tên và alias của bảng mapping.

test("searchDocs: alias, bỏ dấu, thứ tự", () => {
  const modal = searchDocs("modal")
  expect(modal[0]).toMatchObject({ label: "Dialog", matchedAlias: "Modal" })
  expect(searchDocs("snackbar").map((h) => h.label)).toContain("Toast")
  expect(normalize("Hộp  thoại_đẹp")).toBe("hop thoai dep")
  // Tên bắt đầu bằng từ khoá đứng trước tên chỉ chứa từ khoá.
  const badge = searchDocs("badge").map((h) => h.label)
  expect(badge[0]).toBe("Badge")
  expect(badge.indexOf("Count badge")).toBeGreaterThan(0)
  expect(searchDocs("zzzz")).toEqual([])
  // Từ khoá theo việc (mục 16 bảng mapping), gõ không dấu vẫn khớp.
  expect(searchDocs("xac nhan xoa")[0]).toMatchObject({
    label: "Alert dialog",
    matchedKeyword: "xác nhận xoá",
  })
  expect(searchDocs("đang tải").map((h) => h.label)).toContain("Spinner")
  expect(searchDocs("can le").map((h) => h.label)).toContain("Toggle group")
  expect(searchDocs("phân trang").map((h) => h.label)).toContain("Button group")
  expect(searchDocs("ngay sinh").map((h) => h.label)).toContain("Date input")
  expect(searchDocs("biểu đồ").map((h) => h.label)).toContain("Chart")
  // Mục trong trang (pnpm mapping:build đọc từ trang component): chỉ hiện khi đã gõ chữ.
  const a11y = searchDocs("button access")
  expect(a11y[0]).toMatchObject({
    label: "Accessibility",
    page: "Button",
    href: "/docs/components/button#accessibility",
  })
  expect(searchDocs("").some((h) => h.page)).toBe(false)
})

test("Ctrl+K mở hộp tìm, mũi tên và Enter mở trang", async ({ page }) => {
  await page.goto("/docs")
  await page.keyboard.press("Control+k")
  const box = page.getByRole("combobox", { name: "Tên component hoặc tên khác" })
  await expect(box).toBeFocused()
  await box.fill("badge")
  await expect(page.getByRole("option", { name: "Badge", exact: true })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs\/components\/badge-duo$/)
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("component Coming soon hiện trong kết quả nhưng không chọn được", async ({ page }) => {
  await page.goto("/docs")
  await page.getByRole("button", { name: /Tìm component/ }).click()
  // Ví dụ phải là component chưa có trang (Rich text editor có trang từ 22/12/2026).
  await page.getByRole("combobox").fill("model selector")
  const editor = page.getByRole("option", { name: /Model selector/ }).first()
  await expect(editor).toHaveAttribute("aria-disabled", "true")
  await expect(editor).toContainText("Coming soon")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/\/docs$/)
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
})

test("nhãn phím tắt: Ctrl K trên Windows", async ({ browser }) => {
  const ctx = await browser.newContext({
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36",
    viewport: { width: 1280, height: 800 },
  })
  const page = await ctx.newPage()
  await page.goto("/docs")
  await expect(page.locator("header kbd")).toHaveText("Ctrl K")
  await ctx.close()
})

for (const theme of THEMES) {
  test(`axe: hộp tìm đang mở (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.goto("/docs")
    await page.keyboard.press("Control+k")
    await page.getByRole("combobox").fill("a")
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(results.violations).toEqual([])
  })
}

// Nút chép trên khối code (CodeBlock): chép đúng nội dung, đổi tên đọc, báo aria-live.
test("CodeBlock: nút Chép code", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/docs/components/button")
  const section = page.locator('section[aria-labelledby="usage"]')
  const code = (await section.locator("pre").first().textContent()) ?? ""
  await section.getByRole("button", { name: "Chép code" }).first().click()
  await expect(section.getByRole("button", { name: "Đã chép" })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(code)
  await expect(page.getByRole("status").filter({ hasText: "Đã chép vào bộ nhớ tạm" })).toHaveCount(1)
})
