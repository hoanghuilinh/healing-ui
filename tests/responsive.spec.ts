import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Bố cục đổi theo cỡ màn hình mà tài liệu hứa: đo ở cả hai cỡ, không chỉ chụp ảnh
// (bài học breakpoint sm:, 16/12/2026). Checkbox group, Radio group ở field-responsive.spec.ts.
const NARROW = { width: 375, height: 800 }
const WIDE = { width: 1280, height: 900 }

const section = (page: Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

async function open(page: Page, slug: string, size: typeof NARROW) {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize(size)
  await page.goto(`/docs/components/${slug}`)
  await ready(page)
}

test("field: responsive theo bề rộng FieldGroup (28rem), không theo màn hình", async ({ page }) => {
  await open(page, "field", WIDE)
  const group = section(page, "responsive").locator("[data-slot=field-group]")
  const field = group.locator("[data-slot=field]").first()
  await expect(field).toHaveCSS("flex-direction", "row")
  // Màn hình vẫn rộng, chỉ thu khung chứa: 447 px dọc, 448 px (28rem) ngang.
  await group.evaluate((e) => (e.style.width = "447px"))
  await expect(field).toHaveCSS("flex-direction", "column")
  await group.evaluate((e) => (e.style.width = "448px"))
  await expect(field).toHaveCSS("flex-direction", "row")
  await open(page, "field", NARROW)
  await expect(field).toHaveCSS("flex-direction", "column")
})

test("alert-dialog: nút xếp dọc rộng hết dưới 768 px (nút chính trên), một hàng từ 768 px", async ({ page }) => {
  for (const size of [NARROW, WIDE]) {
    await open(page, "alert-dialog", size)
    await section(page, "basic").getByRole("button", { name: "Xoá dự án" }).click()
    const dialog = page.getByRole("alertdialog")
    await settled(dialog)
    const box = async (name: string) => (await dialog.getByRole("button", { name, exact: true }).boundingBox())!
    const cancel = await box("Huỷ")
    const confirm = await box("Xoá")
    if (size === NARROW) {
      expect(confirm.y + confirm.height).toBeLessThanOrEqual(cancel.y)
      expect(Math.round(confirm.width)).toBe(Math.round(cancel.width))
    } else {
      expect(Math.round(confirm.y)).toBe(Math.round(cancel.y))
      expect(confirm.x).toBeGreaterThan(cancel.x + cancel.width)
    }
  }
})

test("drawer: thân lề 16 dưới 768 px, 24 từ 768 px", async ({ page }) => {
  for (const [size, padding] of [
    [NARROW, "16px"],
    [WIDE, "24px"],
  ] as const) {
    await open(page, "drawer", size)
    await section(page, "size").getByRole("button", { name: "Mở md" }).click()
    await expect(page.getByRole("dialog").locator("[data-slot=drawer-body]")).toHaveCSS("padding-left", padding)
  }
})

test("empty-state: hai nút một hàng từ 768 px, nút phụ trước", async ({ page }) => {
  await open(page, "empty-state", WIDE)
  const primary = (await section(page, "basic").getByRole("button", { name: "Tạo dự án" }).boundingBox())!
  const secondary = (await section(page, "basic").getByRole("button", { name: "Tìm hiểu thêm" }).boundingBox())!
  expect(Math.round(primary.y)).toBe(Math.round(secondary.y))
  expect(primary.x).toBeGreaterThan(secondary.x + secondary.width)
})

test("steps: horizontal một hàng, các bước rộng bằng nhau từ 768 px", async ({ page }) => {
  await open(page, "steps", WIDE)
  const items = page.getByRole("list", { name: "Đăng ký, ngang" }).getByRole("listitem")
  await expect(items).toHaveCount(4)
  const boxes = await items.evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      return { x: r.x, y: Math.round(r.y), w: Math.round(r.width) }
    })
  )
  expect(new Set(boxes.map((b) => b.y)).size).toBe(1)
  expect(new Set(boxes.map((b) => b.w)).size).toBe(1)
  expect(boxes.map((b) => b.x)).toEqual([...boxes.map((b) => b.x)].sort((a, b) => a - b))
})

test("bubble: rộng tối đa 304 dưới 768 px, 480 từ 768 px", async ({ page }) => {
  for (const [size, max] of [
    [NARROW, "304px"],
    [WIDE, "480px"],
  ] as const) {
    await open(page, "bubble", size)
    await expect(section(page, "conversation").locator("[data-slot=bubble]").first()).toHaveCSS("max-width", max)
  }
})

test("carousel: hai slide vừa khung dưới 768 px, ba slide từ 768 px", async ({ page }) => {
  for (const [size, visible] of [
    [NARROW, 2],
    [WIDE, 3],
  ] as const) {
    await open(page, "carousel", size)
    const region = page.getByRole("region", { name: "Bài tập gợi ý" })
    const count = await region.evaluate((r) => {
      const frame = r.getBoundingClientRect()
      return [...r.querySelectorAll("[data-slot=carousel-item]")].filter((e) => {
        const b = e.getBoundingClientRect()
        return b.left >= frame.left - 1 && b.right <= frame.right + 1
      }).length
    })
    expect(count).toBe(visible)
  }
})

test("alert: banner sm chỉ hiện tiêu đề dưới 768 px, có mô tả từ 768 px", async ({ page }) => {
  await open(page, "alert", NARROW)
  const banner = section(page, "banner").locator("[data-layout=banner][data-size=sm]")
  await expect(banner.locator("[data-slot=alert-title]")).toBeVisible()
  await expect(banner.locator("[data-slot=alert-description]")).toHaveCount(1)
  await expect(banner.locator("[data-slot=alert-description]")).toBeHidden()
  await page.setViewportSize(WIDE)
  await expect(banner.locator("[data-slot=alert-description]")).toBeVisible()
})
