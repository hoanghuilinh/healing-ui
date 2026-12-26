import { expect, test } from "@playwright/test"

// Command menu (docs/mapping/command-menu.md): ô tìm là combobox điều khiển listbox, lọc khi gõ, mục đầu trỏ sẵn,
// Enter chạy lệnh, hết kết quả báo trống; hộp thoại mở bằng nút, Esc đóng, trả focus.

const PAGE = "/docs/components/command-menu"

test("command menu: lọc, phím, chạy lệnh", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const input = page.getByRole("combobox", { name: "Tìm lệnh", exact: true })
  await expect(input).toHaveAttribute("aria-controls", /.+/)
  const list = page.locator(`#${await input.getAttribute("aria-controls")}`)
  await expect(list.getByRole("group", { name: "Thao tác" })).toBeVisible()
  await expect(list.getByRole("option")).toHaveCount(8)

  const item = list.getByRole("option").first()
  expect((await item.boundingBox())!.height).toBe(36)
  expect(await item.evaluate((el) => getComputedStyle(el).borderRadius)).toBe("8px")

  await input.fill("thanh toán")
  await expect(list.getByRole("option")).toHaveCount(1)
  await expect(list.getByRole("group", { name: "Thao tác" })).toHaveCount(0)
  await expect(list.getByRole("option").first()).toHaveAttribute("data-highlighted", "")
  await input.press("Enter")
  await expect(page.getByRole("status").filter({ hasText: "Đã chạy: Thanh toán" })).toBeVisible()

  await input.fill("không có lệnh này")
  await expect(list.getByRole("option")).toHaveCount(0)
  await expect(page.getByText("Không tìm thấy lệnh nào.").first()).toBeVisible()

  await input.fill("")
  await input.press("ArrowDown")
  await expect(list.getByRole("option").nth(1)).toHaveAttribute("data-highlighted", "")
  await expect(input).toHaveAttribute("aria-activedescendant", /.+/)
})

test("command menu: hộp thoại", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const open = page.getByRole("button", { name: "Mở bảng lệnh" })
  await open.click()
  const dialog = page.getByRole("dialog", { name: "Commands" })
  await expect(dialog).toBeVisible()
  expect(await dialog.evaluate((el) => (el as HTMLElement).offsetWidth)).toBe(640)
  const input = dialog.getByRole("combobox", { name: "Tìm lệnh" })
  await expect(input).toBeFocused()
  await input.fill("hồ sơ")
  await input.press("Enter")
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole("status").filter({ hasText: "Đã chạy: Hồ sơ" })).toBeVisible()

  await open.click()
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(open).toBeFocused()

  await page.keyboard.press("ControlOrMeta+Shift+K")
  await expect(dialog).toBeVisible()
  // Phím của ví dụ thì ô tìm của trang docs (Ctrl+K) không mở theo.
  await expect(page.locator("[role=dialog]")).toHaveCount(1)
})

test("command menu: số đo theo Figma (ô tìm 56, mục cách 4, kẻ nhóm không thêm cao)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const input = page.getByRole("combobox", { name: "Tìm lệnh", exact: true })
  const group = input.locator("xpath=..")
  expect((await group.boundingBox())!.height).toBe(56)
  const list = page.locator(`#${await input.getAttribute("aria-controls")}`)
  const a = (await list.getByRole("option").nth(0).boundingBox())!
  const b = (await list.getByRole("option").nth(1).boundingBox())!
  expect(b.y - (a.y + a.height)).toBe(4)
})
