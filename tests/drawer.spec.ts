import { expect, test } from "@playwright/test"

import { settled } from "./settled"

// Drawer (docs/mapping/drawer.md): rộng theo size, dính cạnh phải, header cao 92; dialog có tên; Esc đóng, focus về nút mở.

const PAGE = "/docs/components/drawer"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("drawer: đo theo Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [label, width] of [
    ["Mở sm", 384],
    ["Mở md", 448],
    ["Mở lg", 576],
  ] as const) {
    await section(page, "size").getByRole("button", { name: label }).click()
    const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
    await expect(dlg).toBeVisible()
    await page.waitForTimeout(400)
    const box = (await dlg.boundingBox())!
    expect(Math.round(box.width)).toBe(width)
    expect(Math.round(box.x + box.width)).toBe(1280)
    await page.keyboard.press("Escape")
    await expect(dlg).toHaveCount(0)
  }
  await section(page, "basic").getByRole("button", { name: "Sửa hồ sơ" }).click()
  const header = page.getByRole("dialog").locator("[data-slot=drawer-header]")
  await expect(header).toBeVisible()
  // Figma 92: kẻ dưới vẽ phía trong (box-shadow inset) nên không cộng thêm.
  expect(Math.round((await header.boundingBox())!.height)).toBe(92)
  await expect(page.getByRole("dialog").locator("[data-slot=drawer-title]")).toHaveCSS("font-size", "18px")
  // Lớp phủ: bg-overlay mờ 70% như Figma (lớp con opacity 70), blur 8.
  const overlay = page.locator("[data-slot=drawer-overlay]")
  await expect(overlay).toHaveCSS("background-color", /0\.7\)$/)
  await expect(overlay).toHaveCSS("backdrop-filter", "blur(8px)")
})

test("drawer: tên, focus, đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = section(page, "basic").getByRole("button", { name: "Sửa hồ sơ" })
  await trigger.click()
  const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
  await expect(dlg).toHaveAttribute("aria-describedby", /.+/)
  await expect(dlg.getByRole("heading", { level: 2, name: "Sửa hồ sơ" })).toBeVisible()
  // Base UI: mở bằng chuột thì focus vào khung; Tab tới ô đầu tiên, focus không ra ngoài.
  await expect(dlg).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(dlg.getByRole("textbox", { name: "Tên hiển thị" })).toBeFocused()
  await dlg.getByRole("button", { name: "Close" }).click()
  await expect(dlg).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await section(page, "side").getByRole("button", { name: "Từ dưới" }).click()
  const bottom = page.getByRole("dialog", { name: "Sửa hồ sơ" })
  await page.waitForTimeout(400)
  const vh = page.viewportSize()!.height
  const b = (await bottom.boundingBox())!
  expect(Math.round(b.y + b.height)).toBe(vh)
  await bottom.getByRole("button", { name: "Huỷ" }).click()
  await expect(bottom).toHaveCount(0)
})

test("drawer: nhiều bước, header có icon và số đếm, panel inline", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await section(page, "steps").getByRole("button", { name: "Tạo dự án" }).click()
  const dlg = page.getByRole("dialog", { name: "Thông tin dự án" })
  await expect(dlg.getByRole("button", { name: "Bước trước" })).toHaveCount(0)
  await dlg.getByRole("button", { name: "Tiếp" }).click()
  const back = page.getByRole("dialog", { name: "Thành viên" }).getByRole("button", { name: "Bước trước" })
  await expect(back).toBeVisible()
  await back.click()
  await expect(page.getByRole("dialog", { name: "Thông tin dự án" })).toBeVisible()
  // Chân cao 80 như Figma (kẻ trên vẽ phía trong).
  expect(Math.round((await dlg.locator("[data-slot=drawer-footer]").boundingBox())!.height)).toBe(80)
  await page.keyboard.press("Escape")

  await section(page, "header-extras").getByRole("button", { name: "Thông báo" }).click()
  const n = page.getByRole("dialog", { name: "Thông báo" })
  const frame = n.locator("[data-slot=drawer-header-icon-frame]")
  expect(Math.round((await frame.boundingBox())!.width)).toBe(48)
  // Có mô tả: các phần cách 16.
  await expect(n.locator("[data-slot=drawer-header]")).toHaveCSS("column-gap", "16px")
  await page.keyboard.press("Escape")

  const panel = page.getByRole("complementary", { name: "Chi tiết" })
  await expect(panel).toBeVisible()
  await panel.getByRole("button", { name: "Đóng chi tiết" }).click()
  await expect(panel).toHaveCount(0)
  await section(page, "inline").getByRole("button", { name: "Mở chi tiết" }).click()
  await expect(page.getByRole("complementary", { name: "Chi tiết" })).toBeVisible()
})

test("bottom sheet: tay nắm 36x5, bo trên 20, header lề 16, chân 77; action sheet: thẻ bo 16, mục 44, focus mục đầu, mũi tên, chọn là đóng", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/docs/components/drawer")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Sheet fit" }).click()
  const sheet = page.getByRole("dialog", { name: "Chia sẻ album" })
  await expect(sheet).toBeVisible()
  await expect(sheet).toHaveCSS("border-top-left-radius", "20px")
  const g = await sheet.locator("[data-slot=drawer-grabber] span").evaluate((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height])
  expect(g).toEqual([36, 5])
  await expect(sheet.locator("[data-slot=drawer-header]")).toHaveCSS("padding-left", "16px")
  await expect(sheet.locator("[data-slot=drawer-title]")).toHaveCSS("font-size", "16px")
  expect(Math.round(await sheet.locator("[data-slot=drawer-footer]").evaluate((e) => e.getBoundingClientRect().height))).toBe(77)
  // Chờ trượt xong rồi đo: đáy sheet chạm đáy màn hình.
  await expect.poll(async () => { const b = await sheet.boundingBox(); return Math.round(b!.y + b!.height) }).toBe(852)
  await page.keyboard.press("Escape")
  await expect(sheet).toHaveCount(0)

  await page.getByRole("button", { name: "Tuỳ chọn dự án" }).click()
  const as = page.getByRole("dialog", { name: "Project options" })
  const menu = as.getByRole("menu")
  await expect(menu.getByRole("menuitem").first()).toBeFocused()
  await expect(as.locator("[data-slot=drawer-action-group]")).toHaveCSS("border-top-left-radius", "16px")
  expect(Math.round(await menu.getByRole("menuitem").first().evaluate((e) => e.getBoundingClientRect().height))).toBe(44)
  await page.keyboard.press("ArrowUp")
  await expect(menu.getByRole("menuitem", { name: "Delete project" })).toBeFocused()
  const cancel = as.getByRole("button", { name: "Cancel" })
  expect(Math.round(await cancel.evaluate((e) => e.getBoundingClientRect().height))).toBe(48)
  await page.keyboard.press("Enter")
  await expect(as).toHaveCount(0)
  await expect(page.getByText("Đã chọn: Delete project")).toBeVisible()
})

test.describe("drawer: kéo bằng ngón tay", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 393, height: 852 } })

  // Base UI ghi transform thẳng lên ngăn khi kéo: dời ngăn bằng thuộc tính khác (translate) là hai lần cộng dồn, ngăn chạy
  // nhanh gấp đôi ngón tay.
  for (const [label, dx, dy] of [
    ["Từ trái", -1, 0],
    ["Từ dưới", 0, 1],
    ["Từ trên", 0, -1],
  ] as const) {
    test(`${label}: ngăn đi đúng bằng ngón tay; kéo ít thì về chỗ, kéo xa thì đóng`, async ({ page }) => {
      await page.goto(PAGE)
      await page.waitForLoadState("networkidle")
      await section(page, "side").getByRole("button", { name: label }).tap()
      const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
      await settled(dlg)
      const rest = (await dlg.boundingBox())!
      const header = (await dlg.locator("[data-slot=drawer-header]").boundingBox())!
      const from = { x: header.x + header.width / 2, y: header.y + header.height / 2 }
      const cdp = await page.context().newCDPSession(page)
      const touch = (type: string, by?: number) =>
        cdp.send("Input.dispatchTouchEvent", {
          type: type as "touchStart",
          touchPoints: by === undefined ? [] : [{ x: from.x + dx * by, y: from.y + dy * by }],
        })
      const moved = async () => {
        const box = (await dlg.boundingBox())!
        return Math.round((box.x - rest.x) * dx + (box.y - rest.y) * dy)
      }
      // Kéo chậm từng 10 px. Bỏ đoạn đầu: Base UI chờ vài px để biết là kéo hay chạm.
      const drag = async (to: number) => {
        await touch("touchStart", 0)
        for (let by = 10; by <= 40; by += 10) await touch("touchMove", by)
        await page.waitForTimeout(50)
        const start = await moved()
        expect(start).toBeGreaterThan(0)
        for (let by = 50; by <= to; by += 10) await touch("touchMove", by)
        await expect.poll(moved).toBe(start + to - 40)
        // Dừng tay trước khi buông: không có đà.
        await page.waitForTimeout(200)
        await touch("touchMove", to)
        await touch("touchEnd")
      }
      await drag(60)
      await expect.poll(moved).toBe(0)
      await expect(dlg).toBeVisible()
      await drag(300)
      await expect(dlg).toHaveCount(0)
    })
  }
})
