import type { Page } from "@playwright/test"

/**
 * Toast không tự ẩn giữa bài; gọi trước khi mở trang. sonner dừng đếm giờ khi thẻ trình duyệt bị che, nên trả lời là đang bị che thì
 * máy chạy chậm tới đâu cũng còn đủ toast. Đồng hồ giả không thay được: dừng đồng hồ là dừng cả khung hình.
 */
export const holdToasts = (page: Page) =>
  page.addInitScript(() =>
    Object.defineProperty(document, "hidden", { get: () => true })
  )
