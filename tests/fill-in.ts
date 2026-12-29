import type { Locator } from "@playwright/test"

/**
 * Điền chữ vào ô sắp bấm Esc. Trên Firefox, Playwright điền chữ như một bộ gõ (IME) vừa gõ xong, và Base UI cố ý bỏ qua phím Esc
 * tới ngay sau đó: Esc lúc ấy là của bộ gõ, không phải để đóng khung. Trang đang bận thì phím tới trước lúc Base UI hết chờ, khung
 * nổi không đóng. Chờ bằng đồng hồ của chính trang: hẹn giờ sau, lâu hơn thì chạy sau.
 */
export async function fillIn(field: Locator, text: string) {
  await field.fill(text)
  await field.evaluate(() => new Promise((done) => setTimeout(done, 20)))
}
