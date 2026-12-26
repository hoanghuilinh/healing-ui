import type { Page } from "@playwright/test"

/**
 * Ghi lại kiểu cuộn (instant, smooth) của mỗi lần component tự cuộn một hàng ngang, theo thứ tự, vào data-scrolls của thẻ html.
 * Gọi trước khi mở trang; row là selector của hàng.
 */
export const recordRowScrolls = (page: Page, row: string) =>
  page.addInitScript((row) => {
    const scrollBy = Element.prototype.scrollBy
    Element.prototype.scrollBy = function (options?: ScrollToOptions | number) {
      const { behavior } = options as ScrollToOptions
      const seen = document.documentElement.dataset
      if (this.matches(row))
        seen.scrolls = `${seen.scrolls ?? ""} ${behavior}`.trim()
      Reflect.apply(scrollBy, this, [options])
    }
  }, row)
