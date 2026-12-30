import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// Steps (docs/mapping/steps.md): ol có tên, aria-current step, chữ ẩn trạng thái, cỡ icon theo Figma,
// horizontal xếp ngang từ 768 px và dọc trên điện thoại, đường nối brand khi đã qua.

const PAGE = "/docs/components/steps"

test("steps: cấu trúc, trạng thái, cỡ", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await ready(page)
  const list = page.getByRole("list", { name: "Đăng ký, ngang" })
  const items = list.getByRole("listitem")
  await expect(items).toHaveCount(4)
  await expect(items.nth(1)).toHaveAttribute("aria-current", "step")
  await expect(items.nth(0)).toContainText("completed")
  await expect(items.nth(2)).toContainText("not started")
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
  await expect(error).toContainText("error")
})

test("steps: horizontal xếp dọc trên điện thoại", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await ready(page)
  const items = page.getByRole("list", { name: "Đăng ký, ngang" }).getByRole("listitem")
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(b.y).toBeGreaterThan(a.y + a.height - 1)
})

test("steps: số đo theo Figma (khung 1008, minimal không nối, inline nối 144)", async ({ page }) => {
  await page.goto("/review/steps")
  await ready(page)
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
  await ready(page)
  const steps = page.locator('section[aria-labelledby="inline"] [data-slot=steps]').first()
  const widths = await steps.locator("[data-slot=step-connector]").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(1)
  expect(widths[0]).toBeGreaterThanOrEqual(16)
  expect(widths[0]).toBeLessThan(144)
  // Một hàng: mọi bước cao bằng nhau, bằng chiều cao icon.
  const heights = await steps.locator("[data-slot=step]").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(new Set(heights).size).toBe(1)
})

/** Màu từng điểm ảnh của một ô, theo hàng rồi theo cột. */
async function pixels(page: Page, x: number, y: number, width: number, height = 1) {
  const png = await page.screenshot({ clip: { x, y, width, height } })
  return page.evaluate(async (base64) => {
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
    const image = await createImageBitmap(new Blob([bytes], { type: "image/png" }))
    const canvas = new OffscreenCanvas(image.width, image.height).getContext("2d")!
    canvas.drawImage(image, 0, 0)
    const { data } = canvas.getImageData(0, 0, image.width, image.height)
    return Array.from({ length: data.length / 4 }, (_, i) => [...data.slice(i * 4, i * 4 + 3)])
  }, png.toString("base64"))
}

/** Hai màu xa nhau nhất bao nhiêu ở một kênh; khử răng cưa ở mép vòng tròn lệch khoảng 20, bị đè thì hơn 200. */
const apart = (a: number[], b: number[]) => Math.max(...a.map((v, i) => Math.abs(v - b[i])))

// Đường nối sau bước hiện tại từng vẽ đè lên vòng tròn, cắt mất một đoạn vòng; đầu tròn của hai nửa tạo vết lõm ở chỗ nối.
test("steps: đường nối không cắt vòng tròn của bước hiện tại, hai nửa liền thành một đường", { tag: "@chromium" }, async ({ page }) => {
  await page.goto("/review/steps")
  await ready(page)
  for (const row of ["ic-icon", "ic-number", "mic-check"]) {
    const icon = page.locator(`#${row} [data-status=current] [data-slot=step-indicator]`).first()
    await icon.scrollIntoViewIfNeeded()
    const box = (await icon.boundingBox())!
    // Hàng điểm ảnh đi giữa đường nối: 6 px mỗi bên icon gồm khe trắng 2, vòng 2, đường nối 2.
    const line = await pixels(page, box.x - 6, box.y + box.height / 2 - 1, box.width + 12)
    const last = line.length - 1
    // Vòng ở nửa phải (vòng 2, khe trắng 2) phải y như nửa trái.
    for (const i of [2, 3, 4, 5]) expect(apart(line[last - i], line[i]), `${row}: điểm thứ ${i} tính từ ngoài vào`).toBeLessThan(40)
    // Đối chứng: đường nối sau bước hiện tại có màu khác vòng tròn, nên đè lên thì phép so trên bắt được.
    expect(apart(line[last], line[last - 2]), row).toBeGreaterThan(60)
  }
  // Chỗ gặp nhau của nửa sau bước 2 và nửa đầu bước 3.
  const half = page.locator("#ic-icon [data-status=current] [data-slot=step-connector]").nth(1)
  await half.scrollIntoViewIfNeeded()
  const end = (await half.boundingBox())!
  const joint = await pixels(page, end.x + end.width - 4, end.y, 8, 2)
  expect(new Set(joint.map(String)).size).toBe(1)
})
