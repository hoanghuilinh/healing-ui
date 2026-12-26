import { expect, test, type Locator, type Page } from "@playwright/test"

import { background, token } from "./colors"

// Page header (docs/mapping/page-header.md): đo theo Figma Page header, Section header; nút xuống dưới chữ ở màn hẹp.
// Ảnh bìa, ô tìm, xếp giữa: trang thử /review/page-header.

const PAGE = "/docs/components/page-header"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("page-header: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ph = section(page, "page").locator("[data-slot=page-header]")
  const t = ph.first().locator("[data-slot=page-header-title]")
  await expect(t).toHaveCSS("font-size", "20px")
  await expect(t).toHaveCSS("font-weight", "600")
  await expect(ph.first().locator("[data-slot=page-header-description]")).toHaveCSS("font-size", "16px")
  // Desktop: nút cùng hàng chữ, đầu hàng thẳng nhau.
  const text = (await ph.first().locator("[data-slot=page-header-text]").boundingBox())!
  const act = (await ph.first().locator("[data-slot=page-header-actions]").boundingBox())!
  expect(Math.round(act.y)).toBe(Math.round(text.y))
  // Khung 393 (màn hẹp vẫn là desktop theo viewport): kẻ dưới cách 16.
  await expect(ph.first()).toHaveCSS("padding-bottom", "16px")
  const sh = section(page, "section").locator("[data-slot=section-header]")
  await expect(sh.nth(0).locator("[data-slot=section-header-title]")).toHaveCSS("font-size", "16px")
  await expect(sh.nth(1).locator("[data-slot=section-header-title]")).toHaveCSS("font-size", "20px")
  // sm desktop: 24 + 2 + 20 + 20 + 1 = 67 (Figma).
  expect(Math.round((await sh.nth(0).boundingBox())!.height)).toBe(67)
})

test("page-header: màn hẹp nút xuống dưới chữ", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const ph = section(page, "page").locator("[data-slot=page-header]").first()
  const text = (await ph.locator("[data-slot=page-header-text]").boundingBox())!
  const act = (await ph.locator("[data-slot=page-header-actions]").boundingBox())!
  expect(Math.round(act.y - (text.y + text.height))).toBe(16)
  await expect(section(page, "section").getByRole("button", { name: "Thêm thao tác cho Lời mời" })).toBeVisible()
})

const REVIEW = "/review/page-header"
const box = async (el: Locator) => {
  const { x, y, width, height } = (await el.boundingBox())!
  return { x, y, width, height, right: x + width, bottom: y + height }
}
const kind = (page: Page, name: string) => page.locator(`[data-case="${name}"] [data-slot=page-header]`)
const slot = (root: Locator, name: string) => root.locator(`[data-slot=page-header-${name}]`)
/** Breadcrumb trên màn rộng, link quay lại trên màn hẹp. */
const back = (root: Locator) => root.locator("nav, a").filter({ visible: true }).first()

test("ảnh bìa trên máy tính: số đo theo Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")

  for (const name of ["banner", "banner centered", "banner avatar", "banner avatar centered"]) {
    const root = kind(page, name)
    await root.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
    const frame = await box(root)
    const cover = await box(slot(root, "cover"))
    expect(cover, name).toMatchObject({ x: 4, y: frame.y + 4, width: 1432, height: 240 })
    await expect(slot(root, "cover")).toHaveCSS("border-radius", "12px")
    await expect(slot(root, "cover").locator("img")).toHaveCSS("object-fit", "cover")
    // Ảnh chưa tải xong thì thấy nền xám; ảnh bị cắt theo góc bo, góc khung không còn là ảnh.
    expect(await background(slot(root, "cover")), name).toBe(await token(page, "--color-bg-tertiary"))
    const corner = await slot(root, "cover").evaluate((el) => {
      const { x, y } = el.getBoundingClientRect()
      const at = (d: number) => el.contains(document.elementFromPoint(x + d, y + d))
      return [at(1), at(8)]
    })
    expect(corner, name).toEqual([false, true])
    // Phần dưới rộng tối đa 1280, lề 20.
    const content = await box(slot(root, "content"))
    expect(content, name).toMatchObject({ x: 100, width: 1240, y: cover.bottom })
    await expect(slot(root, "content")).toHaveCSS("border-bottom-width", "1px")
  }

  // banner-simple: chữ cách ảnh bìa 24; nút, ô tìm cùng hàng tiêu đề.
  const simple = kind(page, "banner")
  const under = (await box(slot(simple, "cover"))).bottom
  expect(await box(back(simple))).toMatchObject({ x: 100, y: under + 24 })
  const [text, actions, search] = [await box(slot(simple, "text")), await box(slot(simple, "actions")), await box(slot(simple, "search"))]
  expect(actions.y).toBe(text.y)
  expect(search).toMatchObject({ y: text.y, width: 280, right: 1340 })
  expect(search.x - actions.right).toBe(16)

  // banner-avatar: ảnh 160 đè lên ảnh bìa 40; cột chữ cách ảnh 20.
  const left = kind(page, "banner avatar")
  const line = (await box(slot(left, "cover"))).bottom
  const photo = await box(slot(left, "avatar").locator("[data-slot=avatar]"))
  expect(photo).toMatchObject({ x: 100, y: line - 40, width: 160, height: 160 })
  expect(await box(back(left))).toMatchObject({ x: 280, y: line + 24 })
  expect((await box(slot(left, "text"))).x).toBe(280)

  // banner-avatar-centered: đè 64; ảnh, chữ, nút, ô tìm, breadcrumb xếp dọc ở giữa, cách nhau 20; chữ rộng tối đa 576.
  const middle = kind(page, "banner avatar centered")
  const edge = (await box(slot(middle, "cover"))).bottom
  const column = [
    await box(slot(middle, "avatar")),
    await box(slot(middle, "text")),
    await box(slot(middle, "actions")),
    await box(slot(middle, "search")),
    await box(back(middle)),
  ]
  expect(column[0]!.y).toBe(edge - 64)
  expect(column[1]!.width).toBe(576)
  column.forEach((item, i) => {
    expect(item.x + item.width / 2).toBeCloseTo(720, 0)
    if (i > 0) expect(item.y - column[i - 1]!.bottom).toBeCloseTo(20, 0)
  })

  // banner-simple-centered: cách ảnh bìa 32, breadcrumb trên cùng.
  const centered = kind(page, "banner centered")
  const from = (await box(slot(centered, "cover"))).bottom
  expect((await box(back(centered))).y).toBe(from + 32)
  expect((await box(slot(centered, "text"))).y).toBe((await box(back(centered))).bottom + 20)
})

test("ảnh bìa trên điện thoại: ảnh hồ sơ về 96, link quay lại nằm cùng hàng ảnh", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")

  const left = kind(page, "banner avatar")
  const cover = await box(slot(left, "cover"))
  expect(cover).toMatchObject({ x: 4, width: 385, height: 160 })
  const photo = await box(slot(left, "avatar").locator("[data-slot=avatar]"))
  expect(photo).toMatchObject({ x: 16, y: cover.bottom - 48, width: 96, height: 96 })
  const link = await box(back(left))
  expect(link.right).toBeCloseTo(377, 0)
  expect(link.bottom).toBe(photo.bottom + 4)
  expect((await box(slot(left, "text"))).y).toBe(photo.bottom + 16)
  expect(await box(slot(left, "search"))).toMatchObject({ x: 16, width: 361 })
  expect((await box(slot(left, "search"))).y - (await box(slot(left, "actions"))).bottom).toBe(16)

  const middle = kind(page, "banner avatar centered")
  const avatar = await box(slot(middle, "avatar").locator("[data-slot=avatar]"))
  expect(avatar.x + 48).toBeCloseTo(196.5, 0)
  expect(avatar.y).toBe((await box(slot(middle, "cover"))).bottom - 48)
  expect(await box(back(middle))).toMatchObject({ x: 16, y: avatar.y + 68 })

  // Avatar bọc trong link (bấm để đổi ảnh) vẫn về 96; nút trên ảnh bìa giữ cỡ của nó.
  const button = kind(page, "banner button")
  expect(await box(slot(button, "avatar").locator("[data-slot=avatar]"))).toMatchObject({ width: 96, height: 96 })
  const change = await box(button.getByRole("button", { name: "Change cover" }))
  expect(change.height).toBe(32)
  expect((await box(slot(button, "cover"))).right - change.right).toBe(12)
})

test("ảnh hồ sơ 6xl trên điện thoại: vành, bo góc, bóng, cỡ chữ, dấu xác minh y như 5xl", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")
  const look = (avatar: Locator) =>
    avatar.evaluate((el) => {
      const { width, height, x, y } = el.getBoundingClientRect()
      const { padding, borderRadius, fontSize, lineHeight, boxShadow } = getComputedStyle(el)
      const inner = getComputedStyle(el.querySelector("img, [data-slot=avatar-fallback]")!).borderRadius
      const badge = el.querySelector("[data-slot=avatar-badge]")?.getBoundingClientRect()
      return {
        ...{ width, height, padding, borderRadius, fontSize, lineHeight, boxShadow, inner },
        shadow: getComputedStyle(el, "::after").boxShadow,
        badge: badge && [badge.x - x, badge.y - y, badge.width, badge.height],
      }
    })
  const same = page.locator('[data-case="photos 5xl"] [data-slot=avatar]')
  const [circle, rounded] = [await look(same.nth(0)), await look(same.nth(1))]
  expect(circle.badge).toHaveLength(4)
  for (const name of ["banner avatar", "banner avatar centered", "centered avatar"])
    expect(await look(kind(page, name).locator("[data-slot=avatar]")), name).toEqual(circle)
  expect(await look(kind(page, "banner button").locator("[data-slot=avatar]"))).toEqual(rounded)
})

test("ảnh bìa là khối màu: phủ kín khung; tắt kẻ dưới; đệm dưới theo Figma", async ({ page }) => {
  for (const [width, bottom] of [
    [1440, { banner: 24, "banner centered": 24, "banner avatar": 24, "banner avatar centered": 20, "banner bare": 0 }],
    [393, { banner: 16, "banner centered": 16, "banner avatar": 16, "banner avatar centered": 16, "banner bare": 0 }],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(REVIEW)
    await page.waitForLoadState("networkidle")
    for (const [name, pad] of Object.entries(bottom))
      await expect(slot(kind(page, name), "content"), `${name} ${width}`).toHaveCSS("padding-bottom", `${pad}px`)
    const bare = kind(page, "banner bare")
    await expect(slot(bare, "content")).toHaveCSS("border-bottom-width", "0px")
    expect(await box(slot(bare, "cover").locator("> div"))).toEqual(await box(slot(bare, "cover")))
    // Chỉ có tiêu đề: chữ cách ảnh bìa 24, trên điện thoại 20.
    expect((await box(slot(bare, "text"))).y).toBe((await box(slot(bare, "cover"))).bottom + (width > 768 ? 24 : 20))
  }
})

test("ảnh bìa màn 320, 360: link dài không đè lên ảnh bìa, không chạm ảnh hồ sơ, không tràn", async ({ page }) => {
  for (const width of [320, 360]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(REVIEW)
    await page.waitForLoadState("networkidle")
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    for (const name of ["banner avatar", "banner avatar centered", "banner avatar rtl", "banner avatar centered rtl"]) {
      const root = kind(page, name)
      const link = await box(back(root))
      const photo = await box(slot(root, "avatar"))
      expect(link.y, name).toBeGreaterThanOrEqual((await box(slot(root, "cover"))).bottom)
      expect(Math.max(photo.x - link.right, link.x - photo.right), name).toBeGreaterThanOrEqual(8)
      expect((await box(slot(root, "text"))).y, name).toBeGreaterThanOrEqual(photo.bottom + 16)
    }
  }
})

test("ảnh bìa màn hẹp: link rất dài xuống dòng cạnh ảnh, ảnh đứng yên; tiêu đề ngắn vẫn nằm dưới ảnh", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")
  for (const [name, x] of [
    ["banner avatar long link", 16],
    ["banner avatar centered long link", 112],
  ] as const) {
    const root = kind(page, name)
    const photo = await box(slot(root, "avatar"))
    expect(photo.x, name).toBe(x)
    const link = await box(back(root))
    expect(link.y, name).toBeGreaterThanOrEqual((await box(slot(root, "cover"))).bottom)
    expect(link.y, name).toBeLessThan(photo.bottom)
    expect(link.x, name).toBeGreaterThanOrEqual(16)
    expect(link.right, name).toBeLessThanOrEqual(304)
    expect(Math.max(photo.x - link.right, link.x - photo.right), name).toBeGreaterThanOrEqual(8)
  }
  const short = kind(page, "banner avatar short")
  expect(await box(slot(short, "text"))).toMatchObject({ x: 16, y: (await box(slot(short, "avatar"))).bottom + 16 })

  // Khung hẹp hơn hàng nút (cột bên, cửa sổ chia đôi): nút xuống hàng thứ hai vẫn ở giữa.
  await page.setViewportSize({ width: 280, height: 900 })
  const buttons = slot(kind(page, "banner avatar centered"), "actions").getByRole("button")
  const [first, last] = [await box(buttons.first()), await box(buttons.last())]
  expect(last.y).toBeGreaterThan(first.y)
  expect(last.x + last.width / 2).toBeCloseTo(140, 0)
})

test("xếp giữa không có ảnh bìa: breadcrumb, ảnh, chữ, nút, ô tìm theo cột", async ({ page }) => {
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")
  const root = kind(page, "centered avatar")
  const frame = await box(root)
  const column = [
    await box(back(root)),
    await box(slot(root, "avatar")),
    await box(slot(root, "text")),
    await box(slot(root, "actions")),
    await box(slot(root, "search")),
  ]
  column.forEach((item, i) => {
    expect(item.x + item.width / 2).toBeCloseTo(frame.x + frame.width / 2, 0)
    if (i > 0) expect(item.y - column[i - 1]!.bottom).toBeCloseTo(20, 0)
  })
  await expect(slot(root, "text")).toHaveCSS("text-align", "center")
})

test("viết từ phải sang trái: ảnh hồ sơ sang phải, chữ bên trái ảnh", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(REVIEW)
  await page.waitForLoadState("networkidle")
  const root = kind(page, "banner avatar rtl")
  const photo = await box(slot(root, "avatar"))
  expect(photo.right).toBe(1340)
  expect((await box(slot(root, "text"))).right).toBe(1160)
  expect((await box(slot(root, "search"))).x).toBe(100)
})
