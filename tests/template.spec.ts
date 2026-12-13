import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { expect, test } from "@playwright/test"

import { TEMPLATE_SECTIONS } from "../src/components/ComponentDoc"

// Mọi trang component dựng bằng template ComponentDoc (CLAUDE.md A12):
// đủ mục bắt buộc, đúng thứ tự, mục lục bên phải khớp các mục trên trang.

// Playwright chạy từ gốc repo.
const DIR = join(process.cwd(), "src/app/docs/components")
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
    const toc = await page
      .getByRole("navigation", { name: "Trên trang này" })
      .locator("a")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href")))
    expect(toc, `${slug}: mục lục lệch`).toEqual(tpl.map((id) => `#${id}`))
  })
}
