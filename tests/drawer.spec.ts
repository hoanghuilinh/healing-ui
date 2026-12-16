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
  const header = page.locator("[data-slot=drawer-header]")
  await expect(header).toBeVisible()
  // Figma 92; viền dưới 1 px nằm ngoài (Figma vẽ đường kẻ cao 0) nên code 93, như Dialog header.
  expect(Math.round((await header.boundingBox())!.height)).toBe(93)
  await expect(page.locator("[data-slot=drawer-title]")).toHaveCSS("font-size", "18px")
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
