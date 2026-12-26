import type { Page } from "@playwright/test"

/**
 * Lần bấm kế tiếp của phím này đã có nơi khác trong trang dùng, như Ctrl+B in đậm trong ô soạn thảo. Phím tắt của cả trang phải bỏ
 * qua lần đó. Bấm thêm lần nữa thì phím tắt chạy lại: đếm số lần bật tắt là biết lần đầu có bị bỏ qua không.
 */
export const takeNext = (page: Page, key: string) =>
  page.evaluate((key) => {
    const take = (event: KeyboardEvent) => {
      if (event.key !== key) return
      event.preventDefault()
      document.removeEventListener("keydown", take)
    }
    document.addEventListener("keydown", take)
  }, key)
