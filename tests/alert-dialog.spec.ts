import { expect, test } from "@playwright/test"

// Alert dialog (docs/mapping/alert-dialog.md): role alertdialog, focus vào nút Huỷ, bấm ngoài không đóng, Esc đóng;
// không có nút X; horizontal icon bên trái cách chữ 16, padding 20; vertical căn giữa, nút chính trên cùng.

const PAGE = "/docs/components/alert-dialog"

test("alert-dialog: alertdialog có tên, focus nút Huỷ, bấm ngoài không đóng, Esc đóng", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Xoá dự án" })
  await trigger.click()
  const dialog = page.getByRole("alertdialog", { name: 'Xoá dự án "Marketing site"?' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Huỷ" })).toBeFocused()
  await expect(dialog.getByRole("button", { name: "Close" })).toHaveCount(0)
  await page.mouse.click(10, 10)
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("alert-dialog: horizontal icon trái cách chữ 16; vertical căn giữa, nút chính trên", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Xoá dự án" }).click()
  let dialog = page.getByRole("alertdialog")
  await page.waitForTimeout(300)
  const h = await dialog.locator("[data-slot=alert-dialog-header]").evaluate((e) => {
    const icon = e.querySelector("[data-slot=featured-icon]") as HTMLElement
    const text = icon.nextElementSibling as HTMLElement
    const s = getComputedStyle(e)
    return {
      dir: s.flexDirection,
      pad: s.paddingTop,
      gap: Math.round(text.getBoundingClientRect().left - icon.getBoundingClientRect().right),
      icon: icon.offsetWidth,
    }
  })
  expect(h).toEqual({ dir: "row", pad: "20px", gap: 16, icon: 40 })
  await page.keyboard.press("Escape")
  await page.locator('section[aria-labelledby="vertical"]').getByRole("button", { name: "Bỏ thay đổi" }).click()
  dialog = page.getByRole("alertdialog", { name: "Bỏ các thay đổi?" })
  await page.waitForTimeout(300)
  const action = await dialog.getByRole("button", { name: "Bỏ thay đổi" }).boundingBox()
  const cancel = await dialog.getByRole("button", { name: "Tiếp tục sửa" }).boundingBox()
  expect(action!.y).toBeLessThan(cancel!.y)
  expect(Math.round(action!.width)).toBe(Math.round(cancel!.width))
  expect(await dialog.locator("[data-slot=alert-dialog-header]").evaluate((e) => getComputedStyle(e).textAlign)).toBe("center")
})

test("alert dialog mobile: rộng 361, bo 26, lề 16, tiêu đề Text md; stacked nút chính trên; inline chia đôi, focus Cancel", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/docs/components/alert-dialog")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Mobile stacked" }).click()
  const d = page.getByRole("alertdialog", { name: "Bật thông báo?" })
  await expect(d).toBeVisible()
  await expect.poll(() => d.evaluate((e) => Math.round(e.getBoundingClientRect().width))).toBe(361)
  await expect(d).toHaveCSS("border-top-left-radius", "26px")
  await expect(d.locator("[data-slot=alert-dialog-header]")).toHaveCSS("padding-left", "16px")
  await expect(d.locator("[data-slot=alert-dialog-title]")).toHaveCSS("font-size", "16px")
  const [cancel, ok] = await Promise.all([d.getByRole("button", { name: "Để sau" }).boundingBox(), d.getByRole("button", { name: "Bật thông báo" }).boundingBox()])
  expect(ok!.y).toBeLessThan(cancel!.y)
  expect(Math.round(ok!.width)).toBe(329)
  await page.keyboard.press("Escape")

  await page.getByRole("button", { name: "Mobile inline" }).click()
  const d2 = page.getByRole("alertdialog", { name: "Xoá ảnh này?" })
  const c2 = d2.getByRole("button", { name: "Cancel" })
  await expect(c2).toBeFocused()
  // Chờ hộp thoại phóng xong (vào từ 95%) rồi mới đo hai nút, nếu không hai lần đo rơi vào hai khung hình khác nhau.
  await expect.poll(() => d2.evaluate((e) => Math.round(e.getBoundingClientRect().width))).toBe(361)
  const [a, b] = await Promise.all([c2.boundingBox(), d2.getByRole("button", { name: "Xoá" }).boundingBox()])
  expect(a!.x).toBeLessThan(b!.x)
  expect(Math.abs(a!.y - b!.y)).toBeLessThan(1)
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(2)
})
