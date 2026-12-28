import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { expect, test } from "@playwright/test"

import { TEMPLATE_SECTIONS } from "../src/lib/template-sections"
import { ready } from "./hydrated"
import { openPanel } from "./open-panel"

// Mọi trang component dựng bằng template ComponentDoc (CLAUDE.md A12):
// đủ mục bắt buộc, đúng thứ tự, mục lục bên phải khớp các mục trên trang.

// Playwright chạy từ gốc repo.
const DIR = join(process.cwd(), "src/app/(site)/docs/components")
const SLUGS = readdirSync(DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
const REQUIRED = ["installation", "usage", "accessibility", "examples", "api-reference"]
const ORDER = Object.keys(TEMPLATE_SECTIONS)

test("mọi trang component dùng ComponentDoc", () => {
  expect(SLUGS.length).toBeGreaterThan(0)
  for (const slug of SLUGS) {
    const src = readFileSync(join(DIR, slug, "page.tsx"), "utf8")
    expect(src, `${slug}: chưa dùng <ComponentDoc>`).toMatch(/<ComponentDoc\b/)
    expect(src, `${slug}: slug truyền vào phải khớp thư mục`).toContain(`slug="${slug}"`)
  }
})

for (const slug of SLUGS) {
  test(`template: ${slug}`, async ({ page }) => {
    await page.goto(`/docs/components/${slug}`)
    const ids = await page
      .locator("main h2[id]")
      .evaluateAll((els) => els.map((e) => e.id))
    const tpl = ids.filter((id) => ORDER.includes(id))
    for (const id of REQUIRED) expect(tpl, `${slug}: thiếu mục ${id}`).toContain(id)
    expect(tpl, `${slug}: sai thứ tự mục`).toEqual(
      [...tpl].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
    )
    // Mục đã hiện thì phải có nội dung thật: không rỗng, không chữ giữ chỗ.
    for (const id of tpl) {
      const body = await page
        .locator(`section[aria-labelledby="${id}"]`)
        .evaluate((el, hid) => {
          const clone = el.cloneNode(true) as HTMLElement
          clone.querySelector(`#${hid}`)?.remove()
          // Mã của ví dụ là mã, không phải lời văn: "todo" ở đó là một giá trị. Nút đổi chiều chữ có cả khi mục chưa có ví dụ nào.
          clone.querySelectorAll("[data-example-code], [data-examples-direction]").forEach((part) => part.remove())
          const media = clone.querySelectorAll("svg, img, button, input, [role]").length
          return { text: (clone.textContent ?? "").trim(), media }
        }, id)
      expect(body.text.length + body.media, `${slug}: mục ${id} rỗng`).toBeGreaterThan(0)
      expect(body.text, `${slug}: mục ${id} còn chữ giữ chỗ`).not.toMatch(/\b(TODO|TBD|FIXME|Lorem ipsum)\b/i)
    }
    const toc = await page
      .getByRole("navigation", { name: "Trên trang này" })
      .locator("a")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href")))
    expect(toc, `${slug}: mục lục lệch`).toEqual(tpl.map((id) => `#${id}`))
  })
}

// Lệnh cài theo trình quản lý gói: chọn một lần, mọi khối đổi theo và nhớ sau khi tải lại.
test("PackageCommand: tab pnpm, npm, yarn, bun", async ({ page }) => {
  await page.goto("/docs/installation")
  await ready(page)
  const lists = page.getByRole("tablist", { name: "Trình quản lý gói" })
  await expect(lists.first()).toBeVisible()
  const n = await lists.count()
  expect(n).toBeGreaterThan(1)
  const command = openPanel(page).filter({ hasText: "shadcn@latest init" }).first()
  await expect(command).toContainText("pnpm dlx shadcn@latest init")
  await lists.first().getByRole("tab", { name: "npm", exact: true }).click()
  for (let i = 0; i < n; i++) {
    await expect(lists.nth(i).getByRole("tab", { name: "npm", exact: true })).toHaveAttribute("aria-selected", "true")
  }
  await expect(command).toContainText("npx shadcn@latest init")
  // Phím mũi tên chuyển tab (Base UI Tabs).
  await lists.first().getByRole("tab", { name: "npm", exact: true }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(lists.first().getByRole("tab", { name: "yarn" })).toBeFocused()
  await page.reload()
  await expect(command).toContainText("npx shadcn@latest init")
  await page.evaluate(() => localStorage.removeItem("hui:pm"))
})

// Trang Button (so sánh shadcn đã duyệt 13/12/2026): disabled vẫn focus được và đọc lý do; bảng đổi shadcn.
test("Button: focusableWhenDisabled, bảng Khác shadcn", async ({ page }) => {
  await page.goto("/docs/components/button")
  await ready(page)
  const publish = page.getByRole("button", { name: "Publish" })
  await publish.focus()
  await expect(publish).toBeFocused()
  await expect(publish).toHaveAttribute("aria-disabled", "true")
  await expect(publish).toHaveAccessibleDescription("Cần thêm ảnh bìa trước khi đăng.")
  const map = page.locator('section[aria-labelledby="shadcn-diff"] table')
  await expect(map.getByRole("row")).toHaveCount(12)
  await expect(page.locator('section[aria-labelledby="comparison"]').getByRole("link", { name: "Icon button" })).toBeVisible()
})

// Màn hẹp: bảng của docs xếp dọc nên đọc được hết cột mà không cuộn ngang; trình đọc màn hình vẫn nhận ra đây là bảng có đầu cột.
for (const [path, name, columns] of [
  ["/docs/components/toast", /^Đổi cách viết shadcn/, ["shadcn", "Healing UI", "Ghi chú"]],
  ["/docs/components/toast", "Props của Toaster", ["Prop", "Giá trị", "Mặc định"]],
  ["/docs/components/toast", "Chữ có sẵn của toast", ["Khoá", "Tiếng Anh (mặc định)", "Tiếng Việt", "Tiếng Nhật"]],
  ["/docs/spacing", "Token width", ["Token", "Class", "Giá trị", "Mẫu"]],
] as const) {
  test(`Bảng ${name} (${path}) đọc được hết cột ở 390 px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    const table = page.getByRole("table", { name })
    await expect(table.getByRole("columnheader")).toHaveText([...columns])
    await expect(table.getByRole("rowheader").first()).toBeVisible()
    const hidden = await page.locator("main table").evaluateAll((els) =>
      els.filter((el) => el.parentElement!.scrollWidth > el.parentElement!.clientWidth).map((el) => el.querySelector("caption")?.textContent),
    )
    expect(hidden).toEqual([])
    // Màn rộng: đầu cột hiện ra và mỗi hàng nằm ngang.
    await page.setViewportSize({ width: 1280, height: 844 })
    await expect.poll(() => table.getByRole("columnheader").first().evaluate((el) => el.getBoundingClientRect().height)).toBeGreaterThan(20)
    const tops = await table.getByRole("row").nth(1).locator("> *").evaluateAll((els) => new Set(els.map((el) => Math.round(el.getBoundingClientRect().top))).size)
    expect(tops).toBe(1)
  })
}
