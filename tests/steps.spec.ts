import { expect, test } from "@playwright/test"

// Steps (docs/mapping/steps.md): ol có tên, aria-current step, chữ ẩn trạng thái, cỡ icon theo Figma,
// horizontal xếp ngang từ 768 px và dọc trên điện thoại, đường nối brand khi đã qua.

const PAGE = "/docs/components/steps"

test("steps: cấu trúc, trạng thái, cỡ", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  const list = page.getByRole("list", { name: "Đăng ký, ngang" })
  const items = list.getByRole("listitem")
  await expect(items).toHaveCount(4)
  await expect(items.nth(1)).toHaveAttribute("aria-current", "step")
  await expect(items.nth(0)).toContainText("Đã xong")
  await expect(items.nth(2)).toContainText("Chưa bắt đầu")
  const icon = (await items.nth(0).locator("[data-slot=step-indicator]").boundingBox())!
  expect(icon.width).toBe(24)
  // Ngang: hai bước cùng hàng.
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(Math.round(a.y)).toBe(Math.round(b.y))

  const md = page.getByRole("list", { name: "Đăng ký, số" }).getByRole("listitem")
  expect((await md.nth(2).locator("[data-slot=step-indicator]").boundingBox())!.width).toBe(32)
  await expect(md.nth(2).locator("[data-slot=step-indicator]")).toHaveText("3")

  const error = page.getByRole("list", { name: "Thanh toán" }).getByRole("listitem").nth(1)
  await expect(error).toHaveAttribute("data-status", "error")
  await expect(error).toContainText("Có lỗi")
})

test("steps: horizontal xếp dọc trên điện thoại", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  const items = page.getByRole("list", { name: "Đăng ký, ngang" }).getByRole("listitem")
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(b.y).toBeGreaterThan(a.y + a.height - 1)
})
