import { expect, test } from "@playwright/test"

// Hành vi Navigation menu: mục active có aria-current, cao 32 (app) và 28 (website), nút mở panel có aria-expanded,
// panel có thẻ liên kết rộng 320, Esc đóng và trả focus. Số đo: docs/mapping/navigation-menu.md.
const PAGE = "/docs/components/navigation-menu"

test("navigation-menu: cỡ mục, active, mở panel bằng phím, Esc đóng", async ({ page }) => {
  await page.goto(PAGE)
  const app = page.getByRole("navigation", { name: "Ứng dụng" })
  const active = app.getByRole("link", { name: "Tổng quan" })
  await expect(active).toHaveAttribute("aria-current", "page")
  expect((await active.boundingBox())?.height).toBe(32)
  expect(await active.evaluate((el) => getComputedStyle(el).fontWeight)).toBe("600")
  expect(await app.getByRole("link", { name: "Dự án" }).evaluate((el) => getComputedStyle(el).fontWeight)).toBe("500")

  const web = page.getByRole("navigation", { name: "Website" })
  expect((await web.getByRole("button", { name: "Sản phẩm" }).boundingBox())?.height).toBe(28)

  const trigger = app.getByRole("button", { name: "Sản phẩm" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  const card = page.getByRole("link", { name: /Phân tích/ })
  await expect(card).toBeVisible()
  await expect.poll(async () => (await card.boundingBox())?.width).toBe(320)
  await page.keyboard.press("Escape")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).toBeFocused()
})
