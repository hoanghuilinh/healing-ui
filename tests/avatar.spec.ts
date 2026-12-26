import { expect, test } from "@playwright/test"

import { token } from "./colors"

// Hành vi Avatar (docs/mapping/avatar.md): 11 cỡ 16 đến 160 px; ảnh lỗi thì hiện fallback; fallback không chữ là hình giữ chỗ
// (người, công ty, ảnh); rounded có lớp ngoài lùi vào theo size; badge status có role img và tên đọc, badge icon và logo có label.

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

test("avatar: hình giữ chỗ người, công ty, ảnh là ba hình khác nhau, đều ẩn với trình đọc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const kinds = page.locator('section[aria-labelledby="content"] [data-slot=avatar-fallback][data-placeholder]')
  await expect(kinds).toHaveCount(3)
  const found = await kinds.evaluateAll((els) =>
    els.map((e) => {
      const svg = e.querySelector("svg")!
      return { kind: e.getAttribute("data-placeholder"), hidden: svg.getAttribute("aria-hidden"), text: e.textContent, shape: svg.innerHTML }
    })
  )
  expect(found.map((f) => f.kind)).toEqual(["person", "company", "image"])
  expect(found.every((f) => f.hidden === "true" && f.text === "")).toBe(true)
  expect(new Set(found.map((f) => f.shape)).size).toBe(3)
  // Có chữ viết tắt thì không gắn hình giữ chỗ.
  await expect(page.locator('section[aria-labelledby="color"] [data-slot=avatar-fallback]')).toHaveCount(8)
  await expect(page.locator('section[aria-labelledby="color"] [data-placeholder]')).toHaveCount(0)
})

test("avatar: badge status có tên đọc, badge icon có label, vị trí theo góc", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const status = page.locator('section[aria-labelledby="status"]')
  for (const name of ["Online", "Offline", "Busy", "Away", "New notification"]) {
    await expect(status.getByRole("img", { name, exact: true }).first()).toBeVisible()
  }
  await expect(status.getByRole("img", { name: "Healing Studio", exact: true })).toBeVisible()
  const icons = page.locator('section[aria-labelledby="badge-icon"]')
  for (const name of ["Verified", "Đã ghim", "Yêu thích", "Thêm", "Bỏ"]) {
    await expect(icons.getByRole("img", { name, exact: true })).toBeVisible()
  }

  // md 32 px: khung status 16; chấm bottom 10 px tâm ở 85.36% (27.3 px); top vòng 14 px tâm ở 82.8%, 17.2%.
  const pos = await icons.locator("[data-slot=avatar]").nth(1).evaluate((a) => {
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

test("avatar: con dấu đã xác minh đúng cỡ Figma, viền theo nền trang ở cả sáng và tối", async ({ page }) => {
  await page.goto("/review/avatar-status-top")
  await page.waitForLoadState("networkidle")
  const seal = page.locator("[data-slot=avatar-badge][data-status=verified]")
  await expect(seal).toHaveCount(1)
  // Khung status 32: dấu 23 nằm giữa, viền 4 vẽ phía sau nên chỉ thấy 2 ở ngoài.
  const box = await seal.locator("path").first().evaluate((p) => {
    const b = (p as SVGPathElement).getBBox()
    const css = getComputedStyle(p)
    return { w: b.width, h: b.height, cx: b.x + b.width / 2, cy: b.y + b.height / 2, stroke: css.strokeWidth, order: css.paintOrder }
  })
  expect(box.w).toBeCloseTo(23.17, 1)
  expect(box.h).toBeCloseTo(23.17, 1)
  expect([box.cx, box.cy].map((v) => Math.round(v * 10) / 10)).toEqual([16, 16])
  expect(box.stroke).toBe("4px")
  expect(box.order).toMatch(/^stroke/)
  const rings: string[] = []
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: theme })
    await page.reload()
    await page.waitForLoadState("networkidle")
    const ring = await token(page, "--color-bg-primary")
    await expect(seal.locator("path").first()).toHaveCSS("stroke", ring)
    await expect(seal).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
    rings.push(ring)
  }
  expect(new Set(rings).size).toBe(2)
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
  expect(sizes).toEqual([[32, 32, 32], ...Array(4).fill([28, 24, 16]), [16, 12, 0]])
  await page.goto("/review/avatar-status-bottom")
  await page.waitForLoadState("networkidle")
  const dots = await page.evaluate(() =>
    [...document.querySelectorAll("[data-slot=avatar-badge]")].map((b) => [b.getBoundingClientRect().width, b.firstElementChild!.getBoundingClientRect().width])
  )
  expect(dots.slice(0, 4)).toEqual(Array(4).fill([20, 12]))
  // company: khung trắng 20 (cả ở nền tối), logo 17.14 phủ kín hình tròn.
  expect(dots).toHaveLength(5)
  expect(dots[4][0]).toBe(20)
  expect(dots[4][1]).toBeCloseTo(17.14, 1)
  await page.emulateMedia({ colorScheme: "dark" })
  const logo = page.locator("[data-slot=avatar-badge]").nth(4)
  await expect(logo).toHaveCSS("background-color", "rgb(255, 255, 255)")
  // Ảnh nhỏ hơn khung, không vuông vẫn phủ kín.
  const img = logo.locator("img")
  await img.evaluate(async (node) => {
    const el = node as HTMLImageElement
    el.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='2'/%3E"
    await el.decode()
  })
  const box = (await img.boundingBox())!
  expect(box.width).toBeCloseTo(17.14, 1)
  expect(box.height).toBeCloseTo(17.14, 1)
})

test("avatar empty icon Stable: ba hình giữ chỗ phủ khung, màu fg-tertiary", async ({ page }) => {
  await page.goto("/review/avatar-empty-icon")
  await page.waitForLoadState("networkidle")
  const fallbacks = page.locator("[data-slot=avatar-fallback]")
  await expect(fallbacks).toHaveCount(3)
  const want = await token(page, "--color-fg-tertiary")
  for (const fallback of await fallbacks.all()) {
    const svg = fallback.locator("svg")
    const [box, frame] = [await svg.boundingBox(), await fallback.boundingBox()]
    expect([box!.width, box!.height]).toEqual([frame!.width, frame!.height])
    await expect(svg).toHaveCSS("fill", want)
  }
})

test("avatar: avatar kèm tên cao 36, 40, 48 như Figma Avatar label group", async ({ page }) => {
  await page.goto("/docs/components/avatar")
  await page.waitForLoadState("networkidle")
  const h = await page
    .locator("[data-slot=avatar-label-examples] > div")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(h).toEqual([36, 40, 48])
})

test("avatar: ring là vành nền trang quanh ảnh tròn, ảnh lùi vào như shape rounded; dấu xác minh vẫn nằm trên đường chéo", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const read = (id: string) =>
    page.locator(`section[aria-labelledby="${id}"] [data-slot=avatar][data-shape=circle]`).evaluateAll((els) =>
      els.map((e) => {
        const box = e.getBoundingClientRect()
        const inner = e.querySelector("img, [data-slot=avatar-fallback]")!.getBoundingClientRect()
        const badge = e.querySelector("[data-slot=avatar-badge]")?.getBoundingClientRect()
        const { backgroundColor, boxShadow } = getComputedStyle(e)
        return {
          size: [box.width, inner.x - box.x, inner.width],
          mark: badge?.width,
          badge: badge && [(badge.x + badge.width / 2 - box.x) / box.width, (badge.y + badge.height / 2 - box.y) / box.height],
          shadow: getComputedStyle(e, "::after").boxShadow,
          background: backgroundColor,
          line: boxShadow.includes(" 0px 0px 0px 1px"),
        }
      })
    )
  const profile = await read("profile")
  // Figma Avatar profile photo 72, 96, 160: vành 3, 4, 6.
  expect(profile.map((a) => a.size)).toEqual([
    [72, 3, 66],
    [96, 4, 88],
    [160, 6, 148],
  ])
  // Dấu xác minh nhỏ hơn dấu của avatar thường cùng cỡ (32, 38.4, 64).
  expect(profile.map((a) => a.mark)).toEqual([27, 33, 44])
  // Bóng tăng theo cỡ: 72 không có bóng riêng, 96 shadow-xl, 160 shadow-2xl.
  expect(new Set(profile.map((a) => a.shadow)).size).toBe(3)
  const surface = await token(page, "--color-bg-primary")
  for (const { badge, background, line } of profile) {
    for (const at of badge!) expect(at).toBeCloseTo(0.8536, 2)
    expect(background).toBe(surface)
    expect(line).toBe(true)
  }
  // Không đặt ring thì ảnh phủ kín, không vành, không viền ngoài.
  const plain = (await read("size")).slice(-3)
  expect(plain.map((a) => [a.size, a.line])).toEqual([
    [[72, 0, 72], false],
    [[96, 0, 96], false],
    [[160, 0, 160], false],
  ])
})
