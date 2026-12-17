import { expect, test } from "@playwright/test"

// Drawer (docs/mapping/drawer.md): rộng theo size, dính cạnh phải, header cao 92; dialog có tên; Esc đóng, focus về nút mở.

const PAGE = "/docs/components/drawer"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("drawer: đo theo Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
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
