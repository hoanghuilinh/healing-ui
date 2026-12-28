import type { Page } from "@playwright/test"

/**
 * Trả lời như Safari trên máy Mac để nhánh riêng của Base UI chạy: khung nổi vừa bắt đầu đóng là bỏ focus khỏi ô nhập bên trong, phần
 * tử canh ở hai đầu khung nổi là một nút (VoiceOver đi tới được). Base UI nhận ra Safari bằng một thuộc tính CSS chỉ Safari còn
 * hiểu, nhận ra máy Mac bằng navigator.platform; WebKit của Playwright chạy trên Linux nên cũng cần hàm này. Gọi trước page.goto.
 */
export async function safariEngine(page: Pick<Page, "addInitScript">) {
  await page.addInitScript(() => {
    const answer = (name: string, value: unknown) =>
      Object.defineProperty(Navigator.prototype, name, { get: () => value })
    answer("platform", "MacIntel")
    // Chỉ Chrome có; bản dev của Base UI hỏi chỗ này trước.
    answer("userAgentData", undefined)
    const supports = CSS.supports.bind(CSS)
    CSS.supports = (...query: [string, string?]) =>
      query[0] === "-webkit-backdrop-filter:none" ||
      supports(...(query as [string]))
  })
}
