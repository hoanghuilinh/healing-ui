import { expect, test } from "@playwright/test"

// Description list (docs/mapping/description-list.md): dl, dt, dd; số đo theo Figma (hàng 40 và 48, nhãn 160 và 200,
// khe 16), justified căn phải, dòng tổng, grid hai cột, nút hành động không làm hàng cao thêm.

const PAGE = "/docs/components/description-list"

test("description list: cấu trúc, số đo, layout", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const lists = page.locator("dl[data-slot=description-list]")
  await expect(lists).toHaveCount(6)

  const h = lists.nth(0)
  await expect(h.locator("dt")).toHaveCount(4)
  await expect(h.locator("dd")).toHaveCount(4)
  const item = h.locator("[data-slot=description-list-item]")
  expect((await item.nth(0).boundingBox())!.height).toBe(40)
  await expect(item.nth(0)).toHaveCSS("border-top-width", "0px")
  await expect(item.nth(1)).toHaveCSS("border-top-width", "1px")
  const dt = await h.locator("dt").first().boundingBox()
  const dd = await h.locator("dd").first().boundingBox()
  expect(dt!.width).toBe(160)
  expect(Math.round(dd!.x - (dt!.x + dt!.width))).toBe(16)
  await expect(h.locator("dt").first()).toHaveCSS("font-weight", "500")

  // Justified: giá trị căn phải, dòng tổng đậm.
  const j = lists.nth(1)
  const total = j.locator("[data-emphasis]")
  await expect(total.locator("dd")).toHaveCSS("font-weight", "600")
  await expect(total.locator("dd")).toHaveCSS("text-align", "right")
  await expect(total.locator("dt")).toHaveCSS("font-weight", "600")

  // Vertical: nhãn trên giá trị cách 2 px.
  const v = lists.nth(2)
  const vdt = await v.locator("dt").first().boundingBox()
  const vdd = await v.locator("dd").first().boundingBox()
  expect(Math.round(vdd!.y - (vdt!.y + vdt!.height))).toBe(2)

  // Grid: hai cột ở 1280 px, không kẻ.
  const g = lists.nth(3).locator("[data-slot=description-list-item]")
  const g0 = await g.nth(0).boundingBox()
  const g1 = await g.nth(1).boundingBox()
  expect(g1!.y).toBe(g0!.y)
  expect(Math.round(g1!.x - (g0!.x + g0!.width))).toBe(24)
  await expect(g.nth(1)).toHaveCSS("border-top-width", "0px")

  // Size md: hàng 48, nhãn 200.
  const m = lists.nth(4)
  expect((await m.locator("[data-slot=description-list-item]").first().boundingBox())!.height).toBe(48)
  expect((await m.locator("dt").first().boundingBox())!.width).toBe(200)

  // Nút hành động: hàng vẫn 40; giá trị trống hiện "Chưa đặt".
  const a = lists.nth(5)
  expect((await a.locator("[data-slot=description-list-item]").first().boundingBox())!.height).toBe(40)
  await expect(a.getByRole("button", { name: "Chép mã đơn" })).toBeVisible()
  await expect(a.locator("dd").last()).toHaveText("Chưa đặt")
})

test("description list: grid một cột trên mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const g = page.locator("dl[data-layout=grid] [data-slot=description-list-item]")
  const g0 = await g.nth(0).boundingBox()
  const g1 = await g.nth(1).boundingBox()
  expect(g1!.x).toBe(g0!.x)
  expect(g1!.y).toBeGreaterThan(g0!.y)
})

test("description list: nút hành động cuối hàng, cỡ như Figma", async ({ page }) => {
  await page.goto("/review/description-list-item")
  await page.waitForLoadState("networkidle")
  const items = page.locator("#item-action [data-slot=description-list-item]")
  // sm: nút 20 sát mép phải (mục rộng 480), khung cao 20 ngang dòng chữ; md: nút 24, khung 24.
  for (const [i, size, line] of [[0, 20, 20], [1, 24, 24]] as const) {
    const item = (await items.nth(i).boundingBox())!
    const btn = (await items.nth(i).locator("[data-slot=button-utility]").boundingBox())!
    expect(btn.width).toBe(size)
    expect(Math.round(item.x + item.width - (btn.x + btn.width))).toBe(0)
    const wrap = (await items.nth(i).locator("[data-slot=description-list-action]").boundingBox())!
    expect(wrap.height).toBe(line)
    expect((await items.nth(i).boundingBox())!.height).toBe(size === 20 ? 40 : 48)
  }
})
