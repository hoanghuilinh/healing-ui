import { expect, test } from "@playwright/test"

// Hành vi Sidebar: rộng 280, thu gọn 68 bằng nút và Ctrl+B, mục cao 36, active aria-current, tooltip khi thu gọn,
// nhóm con mở đóng, mục con active có đường brand 2 px; mobile là ngăn kéo. Số đo: docs/mapping/sidebar.md.
const PAGE = "/docs/components/sidebar"

test("sidebar: rộng 280, mục 36, active, thu gọn 68 có tooltip, nhóm con", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const nav = page.getByRole("navigation", { name: "Ứng dụng" })
  await expect(nav).toBeVisible()
  expect((await nav.boundingBox())?.width).toBe(280)
  const home = nav.getByRole("link", { name: "Tổng quan" })
  await expect(home).toHaveAttribute("aria-current", "page")
  expect((await home.boundingBox())?.height).toBe(36)
  expect(await home.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  // Figma Nav item current: icon fg-secondary (đậm hơn icon mục thường fg-quaternary).
  const iconColor = (name: string) =>
    nav.getByRole("link", { name }).locator("svg").first().evaluate((el) => getComputedStyle(el).color)
  expect(await iconColor("Tổng quan")).not.toBe(await iconColor("Hộp thư"))
  // Figma Footer: đệm dưới 20, không đệm trên.
  const footer = nav.locator("[data-slot=sidebar-footer]")
  await expect(footer).toHaveCSS("padding-bottom", "20px")
  await expect(footer).toHaveCSS("padding-top", "0px")

  const sub = nav.getByRole("link", { name: "Website" })
  await sub.click()
  await expect(sub).toHaveAttribute("aria-current", "page")
  expect(await sub.evaluate((el) => getComputedStyle(el, "::before").width)).toBe("2px")
  const group = nav.getByRole("button", { name: "Dự án" })
  await expect(group).toHaveAttribute("aria-expanded", "true")
  await group.click()
  await expect(sub).toBeHidden()

  const demo = page.locator("section[aria-labelledby=default]")
  const trigger = demo.getByRole("button", { name: "Thu gọn thanh bên" })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.click()
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(68)
  const expand = demo.getByRole("button", { name: "Mở rộng thanh bên" })
  await expect(expand).toBeFocused()
  await expect(expand).toHaveAttribute("aria-expanded", "false")
  const inbox = nav.getByRole("link", { name: "Hộp thư" })
  expect((await inbox.boundingBox())?.width).toBe(36)
  await inbox.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("tooltip", { name: "Hộp thư" })).toBeVisible()

  await page.keyboard.press("ControlOrMeta+b")
  await expect.poll(async () => (await nav.boundingBox())?.width).toBe(280)
})

test("sidebar: mobile là ngăn kéo, Esc đóng và trả focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await expect(page.getByRole("navigation", { name: "Ứng dụng" })).toHaveCount(0)
  const menu = page.getByRole("button", { name: "Mở menu" }).first()
  await menu.click()
  const dialog = page.getByRole("dialog", { name: "Ứng dụng" })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("navigation", { name: "Ứng dụng" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(menu).toBeFocused()
})
