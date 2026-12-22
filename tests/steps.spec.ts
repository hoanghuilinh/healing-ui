import { expect, test } from "@playwright/test"

// Steps (docs/mapping/steps.md): ol có tên, aria-current step, chữ ẩn trạng thái, cỡ icon theo Figma,
// horizontal xếp ngang từ 768 px và dọc trên điện thoại, đường nối brand khi đã qua.

const PAGE = "/docs/components/steps"

test("steps: cấu trúc, trạng thái, cỡ", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
  const items = page.getByRole("list", { name: "Đăng ký, ngang" }).getByRole("listitem")
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(b.y).toBeGreaterThan(a.y + a.height - 1)
})

test("steps: số đo theo Figma (khung 1008, minimal không nối, inline nối 144)", async ({ page }) => {
  await page.goto("/review/steps")
  await page.waitForLoadState("networkidle")
  // horizontal: khung bước tối đa 1008, canh giữa trong 1296.
  const ol = page.locator("#ic-icon [data-slot=steps]").first()
  const box = (await ol.boundingBox())!
  expect(box.width).toBe(1008)
  // minimal connected={false}: dòng "Step 3 of 4" trước, icon cách 12 (md 16), không có đường nối.
  const compact = page.locator("#mi-check [data-slot=steps-compact]")
  await expect(compact.first().locator("[data-slot=steps-progress]")).toHaveText("Step 3 of 4")
  await expect(compact.first().locator("[data-slot=step-connector]")).toHaveCount(0)
  for (const [i, gap] of [[0, 12], [1, 16]] as const) {
    const icons = compact.nth(i).locator("[data-slot=step-indicator]")
    const a = (await icons.nth(0).boundingBox())!
    const b = (await icons.nth(1).boundingBox())!
    expect(Math.round(b.x - (a.x + a.width))).toBe(gap)
  }
  // minimal nối: đường nối 50 (md 52), sát icon.
  const line = page.locator("#mic-check [data-slot=step-connector]")
  expect((await line.nth(0).boundingBox())!.width).toBe(50)
  expect((await line.nth(3).boundingBox())!.width).toBe(52)
  // inline: đường nối cố định 144.
  expect((await page.locator("#al [data-slot=step-connector]").first().boundingBox())!.width).toBe(144)
})

test("steps inline: khung hẹp thì mọi đường nối ngắn lại đều nhau, tiêu đề vẫn một dòng", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.goto("/docs/components/steps")
  await page.waitForLoadState("networkidle")
  const steps = page.locator('section[aria-labelledby="inline"] [data-slot=steps]').first()
  const widths = await steps.locator("[data-slot=step-connector]").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(1)
  expect(widths[0]).toBeGreaterThanOrEqual(16)
  expect(widths[0]).toBeLessThan(144)
  // Một hàng: mọi bước cao bằng nhau, bằng chiều cao icon.
  const heights = await steps.locator("[data-slot=step]").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(new Set(heights).size).toBe(1)
})
