import { expect, test } from "@playwright/test"

// Toast (docs/mapping/toast.md): cao, bo theo size Figma; hiện thật qua sonner; lỗi role alert; hành động không tự ẩn, bấm X đóng.

const PAGE = "/docs/components/toast"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("toast: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  const m = await section(page, "size")
    .locator("[data-slot=toast]")
    .evaluateAll((els) => els.map((e) => [Math.round(e.getBoundingClientRect().height), getComputedStyle(e).borderTopLeftRadius]))
  expect(m[0]).toEqual([32, "8px"])
  expect(m[1]).toEqual([36, "8px"])
  expect(m[2][1]).toBe("12px")
  const icons = await section(page, "size")
    .locator("[data-slot=toast] > span[aria-hidden] svg")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(icons).toEqual([16, 20, 20])

  // Figma stroke inside: kiểu stroke cao bằng kiểu khác (viền không cộng thêm).
  const stroke = section(page, "variant").locator('[data-slot=toast][data-variant="stroke"]').first()
  const size = await stroke.getAttribute("data-size")
  expect(Math.round(await stroke.evaluate((e) => e.getBoundingClientRect().height))).toBe(size === "sm" ? 32 : 36)
  await expect(stroke).toHaveCSS("border-top-width", "0px")
  // Nền nhạt: nút X fg-primary như Figma (không phải fg-quaternary).
  const light = section(page, "variant").locator('[data-slot=toast][data-variant="light"] button').last()
  const fgPrimary = await page.evaluate(() => {
    const d = document.createElement("span")
    d.style.color = "var(--color-fg-primary)"
    document.body.append(d)
    const c = getComputedStyle(d).color
    d.remove()
    return c
  })
  await expect(light).toHaveCSS("color", fgPrimary)
})

test("toast: hiện, đọc, đóng", async ({ page }) => {
  await page.goto(PAGE)
  const region = page.getByRole("region", { name: /Notifications/ })
  await page.getByRole("button", { name: "Toast mặc định" }).click()
  await expect(region.getByText("Đã lưu bản nháp")).toBeVisible()

  await page.getByRole("button", { name: "Lỗi có hành động" }).click()
  const err = region.getByRole("alert")
  await expect(err).toContainText("Không gửi được tệp")
  // Có hành động: không tự ẩn sau 5 giây.
  await page.waitForTimeout(5600)
  await expect(err).toBeVisible()
  await expect(region.getByText("Đã lưu bản nháp")).toHaveCount(0)
  await err.getByRole("button", { name: "Close notification" }).click()
  await expect(err).toHaveCount(0)
})
