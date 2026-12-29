import { expect, type Page } from "@playwright/test"

/** Cột "Trên trang này" của docs trên màn rộng (DocsToc). */
export const pageToc = (page: Page) => page.locator("[data-page-toc]")

/**
 * Cột có đúng các mục đang hiện trên trang: cùng thứ tự, cùng tên, ví dụ thụt vào trong. Danh sách viết sẵn ở máy chủ, lấy từ mã của
 * trang, nên một mục nằm trong component con hay đổi chỗ là lệch. Id bắt đầu bằng gạch dưới là của React: tiêu đề nằm trong ví dụ.
 */
export async function tocMatches(page: Page) {
  const { list, headings } = await page.evaluate(() => ({
    list: Array.from(document.querySelectorAll("[data-page-toc] a"), (a) => ({
      id: a.getAttribute("href")!.slice(1),
      title: a.textContent,
      nested: parseFloat(getComputedStyle(a).paddingInlineStart) > 16,
    })),
    headings: Array.from(
      document.querySelectorAll('main :is(h2, h3)[id]:not([id^="_"])'),
      (heading) => ({
        id: heading.id,
        // Số mục bên trong, viết sau tên, không vào danh sách.
        title: heading.firstChild!.textContent,
        nested: heading.tagName === "H3",
      })
    ),
  }))
  expect(list.length).toBeGreaterThan(1)
  expect(list, new URL(page.url()).pathname).toEqual(headings)
}
