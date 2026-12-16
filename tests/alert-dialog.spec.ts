import { expect, test } from "@playwright/test"

// Alert dialog (docs/mapping/alert-dialog.md): role alertdialog, focus vào nút Huỷ, bấm ngoài không đóng, Esc đóng;
// không có nút X; horizontal icon bên trái cách chữ 16, padding 20; vertical căn giữa, nút chính trên cùng.

const PAGE = "/docs/components/alert-dialog"

test("alert-dialog: alertdialog có tên, focus nút Huỷ, bấm ngoài không đóng, Esc đóng", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(PAGE)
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
