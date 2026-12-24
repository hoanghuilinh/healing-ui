import { expect, test } from "@playwright/test"

// Toast (docs/mapping/toast.md): cao, bo theo size Figma; hiện thật qua sonner; lỗi role alert; hành động không tự ẩn, bấm X đóng.

const PAGE = "/docs/components/toast"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("toast: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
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
  await page.waitForLoadState("networkidle")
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

test("toast: đóng một toast khi còn toast khác thì focus về nút đã bấm; trang có thanh ở đáy thì toast nằm phía trên thanh", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: /Notifications/ })
  const trigger = page.getByRole("button", { name: "Lỗi có hành động" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("Enter")
  const errors = region.getByRole("alert")
  await expect(errors).toHaveCount(2)
  await page.keyboard.press("Alt+t")
  const close = errors.first().getByRole("button", { name: "Close notification" })
  await close.focus()
  await page.keyboard.press("Enter")
  await expect(errors).toHaveCount(1)
  await expect(trigger).toBeFocused()

  const list = page.locator("[data-sonner-toaster]")
  await expect(list).toHaveCSS("bottom", "24px")
  await page.evaluate(() => document.documentElement.style.setProperty("--toast-inset-bottom", "72px"))
  await expect(list).toHaveCSS("bottom", "96px")
})

test("notification: rộng 400, nút X cách góc 8, icon outline cách chữ 8, avatar cách 16; lỗi là role alert", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/toast")
  await page.waitForLoadState("networkidle")
  const cards = page.locator("[data-slot=notification-examples] [data-slot=notification]")
  const geo = await cards.evaluateAll((els) =>
    els.map((e) => {
      const box = e.getBoundingClientRect()
      const close = e.querySelector("[aria-label='Close notification']")!.getBoundingClientRect()
      const media = (e.firstElementChild as HTMLElement).getBoundingClientRect()
      const text = e.querySelector("[data-slot=notification-title]")!.getBoundingClientRect()
      return { w: box.width, close: [box.right - close.right, close.top - box.top], gap: Math.round(text.left - media.right) }
    })
  )
  expect(geo[0]).toEqual({ w: 400, close: [8, 8], gap: 8 })
  expect(geo[2].gap).toBe(16)
  await expect(cards.nth(1)).toHaveAttribute("role", "alert")
})

test("snackbar: cao 48 (hai dòng 68), bo 4, nút cao 48, X có tên; hiện thật qua toast.snackbar", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bars = section(page, "snackbar").locator("[data-slot=snackbar]")
  const geo = await bars.evaluateAll((els) =>
    els.map((e) => [Math.round(e.getBoundingClientRect().height), getComputedStyle(e).borderTopLeftRadius]),
  )
  expect(geo[0]).toEqual([48, "4px"])
  expect(geo[1][0]).toBe(68)
  expect(geo[2]).toEqual([48, "4px"])
  const action = bars.first().getByRole("button", { name: "Action" })
  expect(Math.round(await action.evaluate((e) => e.getBoundingClientRect().height))).toBe(48)
  await expect(bars.nth(1).getByRole("button", { name: "Close" })).toBeVisible()

  await page.getByRole("button", { name: "Snackbar" }).click()
  const region = page.getByRole("region", { name: /Notifications/ })
  await expect(region.getByText("Đã xoá 1 thư")).toBeVisible()
  await region.getByRole("button", { name: "Undo" }).click()
  await expect(region.getByText("Đã xoá 1 thư")).toHaveCount(0)
})
