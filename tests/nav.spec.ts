import { readdirSync, statSync } from "node:fs"
import { join } from "node:path"

import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { PAGES, THEMES } from "./pages"

// Route tĩnh dưới src/app/(site)/docs (thư mục có page.tsx), bỏ route động [x] và nhóm (x).
function docsRoutes(dir = "src/app/(site)/docs", base = "/docs"): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (!statSync(p).isDirectory() || /^[[(]/.test(name)) continue
    if (readdirSync(p).includes("page.tsx")) out.push(`${base}/${name}`)
    out.push(...docsRoutes(p, `${base}/${name}`))
  }
  return out
}

test("mọi trang docs có trong mục lục DOCS_NAV (nên có trong test a11y, ảnh chụp)", () => {
  const missing = docsRoutes().filter((r) => !PAGES.includes(r))
  expect(missing, "Thêm các trang này vào DOCS_NAV ở src/lib/site.ts").toEqual(
    []
  )
})

test("đường dẫn cũ của trang component chuyển sang /docs/components/<tên>", async ({
  page,
}) => {
  await page.goto("/docs/badge")
  await expect(page).toHaveURL(/\/docs\/components\/badge$/)
})

test("đường dẫn không có thật: trang 404 tiếng Việt, dẫn về các trang chính", async ({
  page,
}) => {
  for (const path of ["/khong-co", "/docs/components/khong-co", "/blocks/khong-co", "/view/khong-co"]) {
    const response = await page.goto(path)
    expect(response!.status(), path).toBe(404)
    await expect(page, path).toHaveTitle(/^Không tìm thấy trang/)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Không tìm thấy trang")
    await expect(page.getByRole("main")).toHaveCount(1)
  }
  // Trang này không có trong danh sách chung (tests/pages.ts) nên quét axe và bề rộng nhỏ nhất ngay ở đây.
  for (const colorScheme of THEMES) {
    await page.emulateMedia({ colorScheme })
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme))
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(violations, colorScheme).toEqual([])
  }
  await page.setViewportSize({ width: 320, height: 640 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

  await page.getByRole("main").getByRole("link", { name: "Xem tài liệu" }).click()
  await expect(page).toHaveURL(/\/docs$/)
})

// Từ 22/12/2026 mọi component trong bảng mapping đều có trang: không mục nào còn là chữ "Coming soon".
test("mọi component trong sidebar là link tới trang", async ({ page }) => {
  await page.goto("/docs/components")
  const nav = page.getByRole("navigation", { name: "Tài liệu" })
  await expect(nav.getByRole("link", { name: "Badge", exact: true })).toBeVisible()
  await expect(nav.getByRole("link", { name: "Model selector", exact: true })).toHaveAttribute(
    "href",
    "/docs/components/model-selector"
  )
  await expect(nav.getByText("Coming soon")).toHaveCount(0)
})

test("mở thẳng một trang: mục lục cuộn tới dòng đang mở, trang đứng yên", async ({ page }) => {
  for (const [width, height] of [
    [1280, 800],
    [375, 800],
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto("/docs/components/tracker")
    const nav = page.getByRole("navigation", { name: "Tài liệu" })
    const link = nav.getByRole("link", { name: "Tracker", exact: true })
    await expect(link).toHaveAttribute("aria-current", "page")
    await expect(link).toBeInViewport()
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  }
  // Bấm một dòng đang thấy thì mục lục không nhảy.
  await page.setViewportSize({ width: 1280, height: 800 })
  const nav = page.getByRole("navigation", { name: "Tài liệu" })
  const next = nav.getByRole("link", { name: "Treemap", exact: true })
  const before = (await next.boundingBox())!.y
  await next.click()
  await expect(page).toHaveURL(/\/docs\/components\/treemap$/)
  await expect(next).toHaveAttribute("aria-current", "page")
  expect((await next.boundingBox())!.y).toBe(before)
})
