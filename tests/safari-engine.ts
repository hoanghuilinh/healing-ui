import type { Page } from "@playwright/test"

/**
 * Base UI có nhánh riêng cho Safari, ví dụ khung nổi vừa bắt đầu đóng là bỏ focus khỏi ô nhập bên trong. Nó nhận ra Safari bằng một
 * thuộc tính CSS chỉ Safari còn hiểu: trả lời là có thì nhánh đó chạy trong Chrome. Gọi trước page.goto.
 */
export async function safariEngine(page: Pick<Page, "addInitScript">) {
  await page.addInitScript(() => {
    const supports = CSS.supports.bind(CSS)
    CSS.supports = (...query: [string, string?]) =>
      query[0] === "-webkit-backdrop-filter:none" ||
      supports(...(query as [string]))
  })
}
