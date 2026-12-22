import { expect, test } from "@playwright/test"

// Hành vi Avatar (docs/mapping/avatar.md): 11 cỡ 16 đến 160 px; ảnh lỗi thì hiện fallback; fallback không chữ là hình người;
// rounded có lớp ngoài lùi vào theo size; badge status có role img và tên đọc, badge icon có label.

const PAGE = "/docs/components/avatar"

test("avatar: kích thước theo size, rounded lùi lớp nền như Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const rows = await page.locator('section[aria-labelledby="size"] [data-slot=avatar]').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      return [e.getAttribute("data-size"), e.getAttribute("data-shape"), r.width, r.height, getComputedStyle(e).paddingTop]
    })
  )
  const PX: Record<string, number> = { "2xs": 16, xs: 20, sm: 24, md: 32, lg: 40, xl: 48, "2xl": 56, "3xl": 64, "4xl": 72, "5xl": 96, "6xl": 160 }
  const INSET: Record<string, string> = { "2xs": "1px", md: "1px", xl: "1.5px", "2xl": "2px", "4xl": "3px", "5xl": "4px", "6xl": "6px" }
  expect(rows).toHaveLength(22)
  for (const [size, shape, w, h, pad] of rows as [string, string, number, number, string][]) {
    expect(w).toBe(PX[size])
    expect(h).toBe(PX[size])
    if (shape === "circle") expect(pad).toBe("0px")
    else if (INSET[size]) expect(pad).toBe(INSET[size])
  }
  // 16 px chỉ vừa một chữ.
  const letters = (size: string) => page.locator(`section[aria-labelledby="size"] [data-size="${size}"] [data-slot=avatar-fallback]`)
  await expect(letters("2xs")).toHaveText(["H", "H"])
  await expect(letters("xs")).toHaveText(["HL", "HL"])
})

test("avatar: ảnh lỗi hiện chữ viết tắt; fallback trống là hình người; ảnh tải được thì không có fallback", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const content = page.locator('section[aria-labelledby="content"] [data-slot=avatar]')
  await expect(content.nth(0).locator("img")).toHaveAttribute("alt", "Ảnh của An")
  await expect(content.nth(0).locator("[data-slot=avatar-fallback]")).toHaveCount(0)
  await expect(content.nth(1).locator("img")).toHaveCount(0)
  await expect(content.nth(1).locator("[data-slot=avatar-fallback]")).toHaveText("BT")
  await expect(content.nth(2).locator("[data-slot=avatar-fallback] svg[aria-hidden=true]")).toHaveCount(1)
})

test("avatar: badge status có tên đọc, badge icon có label, vị trí theo góc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const status = page.locator('section[aria-labelledby="status"]')
  for (const name of ["Đang online", "Offline", "Bận", "Vắng mặt", "Có thông báo mới"]) {
    await expect(status.getByRole("img", { name, exact: true }).first()).toBeVisible()
  }
  await expect(page.locator('section[aria-labelledby="badge-icon"]').getByRole("img", { name: "Đã xác minh" })).toBeVisible()

  // md 32 px: khung status 16; chấm bottom 10 px tâm ở 85.36% (27.3 px); top vòng 14 px tâm ở 82.8%, 17.2%.
  const pos = await page.locator('section[aria-labelledby="badge-icon"] [data-slot=avatar]').first().evaluate((a) => {
    const ar = a.getBoundingClientRect()
    const b = a.querySelector("[data-slot=avatar-badge]")!.getBoundingClientRect()
    return [ar.width, b.width, (b.left + b.width / 2 - ar.left) / ar.width, (b.top + b.height / 2 - ar.top) / ar.height]
  })
  expect(pos[0]).toBe(56)
  expect(pos[1]).toBeCloseTo(21, 0)
  expect(pos[2]).toBeCloseTo(0.828, 2)
  expect(pos[3]).toBeCloseTo(0.172, 2)

  const dot = await status.locator("[data-slot=avatar]").first().evaluate((a) => {
    const ar = a.getBoundingClientRect()
    const b = a.querySelector("[data-slot=avatar-badge]")!.getBoundingClientRect()
    return [b.width, (b.left + b.width / 2 - ar.left) / ar.width]
  })
  expect(dot[0]).toBeCloseTo(12.5, 0)
  expect(dot[1]).toBeCloseTo(0.8536, 2)
})

test("avatar status Stable: khung status 32 thì chấm 20 lõi 12, badge icon 28 nền 24 icon 16, notification 16 lõi 12", async ({ page }) => {
  await page.goto("/review/avatar-status-top")
  await page.waitForLoadState("networkidle")
  const sizes = await page.evaluate(() =>
    [...document.querySelectorAll("[data-slot=avatar-badge]")].map((b) => {
      const inner = b.firstElementChild as HTMLElement
      const svg = b.querySelector("svg")
      return [b.getBoundingClientRect().width, inner.getBoundingClientRect().width, svg ? svg.getBoundingClientRect().width : 0]
    })
  )
  expect(sizes).toEqual([...Array(5).fill([28, 24, 16]), [16, 12, 0]])
  await page.goto("/review/avatar-status-bottom")
  await page.waitForLoadState("networkidle")
  const dots = await page.evaluate(() =>
    [...document.querySelectorAll("[data-slot=avatar-badge]")].map((b) => [b.getBoundingClientRect().width, b.firstElementChild!.getBoundingClientRect().width])
  )
  expect(dots).toEqual(Array(4).fill([20, 12]))
})

test("avatar empty icon Stable: fallback trống là hình người phủ khung, màu fg-tertiary", async ({ page }) => {
  await page.goto("/review/avatar-empty-icon")
  await page.waitForLoadState("networkidle")
  const svg = page.locator("[data-slot=avatar-fallback] svg")
  const [box, fb] = [await svg.boundingBox(), await page.locator("[data-slot=avatar-fallback]").boundingBox()]
  expect([box!.width, box!.height]).toEqual([fb!.width, fb!.height])
  const want = await page.evaluate(() => {
    const d = document.createElement("div")
    d.className = "text-fg-tertiary"
    document.body.append(d)
    const c = getComputedStyle(d).color
    d.remove()
    return c
  })
  expect(await svg.evaluate((el) => getComputedStyle(el).fill)).toBe(want)
})

test("avatar: avatar kèm tên cao 36, 40, 48 như Figma Avatar label group", async ({ page }) => {
  await page.goto("/docs/components/avatar")
  await page.waitForLoadState("networkidle")
  const h = await page
    .locator("[data-slot=avatar-label-examples] > div")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(h).toEqual([36, 40, 48])
})
