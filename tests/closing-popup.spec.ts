import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"
import { safariEngine } from "./safari-engine"
import { settled } from "./settled"

// Ô trong khung nổi còn chữ gõ dở mà bấm Esc là bỏ. Trên Safari, Base UI bỏ focus khỏi ô ngay lúc khung bắt đầu đóng: ô nào ghi giá
// trị khi mất focus sẽ ghi vào bản nháp vừa bỏ, có khung còn mở lại (bảng tồn kho của block data-table-05).

// Chữ gõ dở của từng ô: thứ ô chỉ ghi khi rời đi (số thì báo onValueCommitted, ngày chưa đủ thì báo là chưa có ngày).
const FIELDS: [name: string, typed: string, saved: string][] = [
  ["Stock", "12", "4"],
  ["Width", "480", "320"],
  ["Seats", "8", "2"],
  ["Height", "200", "90"],
  ["Tags", "Walnut", ""],
  ["Due", "06/2", "05/12/2026"],
  ["Accent", "#7A5AF8", "#16A34A"],
  ["Hex color", "7A5AF8", "2563EB"],
  ["Opacity percent", "40", "100%"],
]

/** Hộp thoại đang mở thì phần còn lại của trang ẩn với trình đọc màn hình: tìm theo thuộc tính, không theo vai trò. */
const writes = (page: Page, popup: string) =>
  page.locator(`output[aria-label="${popup} writes"]`).textContent()

const textbox = (popup: Locator, name: string) =>
  popup.getByRole("textbox", { name, exact: true })

async function open(page: Page, name: string) {
  await page.getByRole("button", { name, exact: true }).click()
  const popup = page.getByRole("dialog", { name })
  await settled(popup)
  return popup
}

for (const engine of ["Chrome", "Safari"]) {
  test.describe(engine, () => {
    test.beforeEach(async ({ page }) => {
      if (engine === "Safari") await safariEngine(page)
      await page.goto("/review/closing-popup")
      await hydrated(page)
    })

    for (const name of ["Popover", "Dialog", "Drawer"])
      test(`${name}: gõ dở rồi bấm Esc thì khung đóng, không ô nào ghi thêm; mở lại vẫn là giá trị cũ`, async ({
        page,
      }) => {
        for (const [label, typed, saved] of FIELDS) {
          const popup = await open(page, name)
          const field = textbox(popup, label)
          await field.fill(typed)
          const before = await writes(page, name)
          await page.keyboard.press("Escape")
          await expect(popup, label).toHaveCount(0)
          expect(await writes(page, name), label).toBe(before)

          await open(page, name)
          await expect(field, label).toHaveValue(saved)
          await page.keyboard.press("Escape")
          await expect(popup).toHaveCount(0)
        }
      })

    test("rời ô như thường (phím Tab) thì ô vẫn ghi", async ({ page }) => {
      const popup = await open(page, "Dialog")
      for (const [label, typed] of FIELDS) {
        const field = textbox(popup, label)
        await field.fill(typed)
        const before = Number(await writes(page, "Dialog"))
        await page.keyboard.press("Tab")
        await expect(field, label).not.toBeFocused()
        expect(Number(await writes(page, "Dialog")), label).toBe(before + 1)
      }
      await expect(textbox(popup, "Tags")).toHaveValue("")
    })
  })
}
