import type { Locator, Page } from "@playwright/test"

/** Panel đang mở của Tabs. Khi đổi tab, panel cũ (đã inert) còn trong trang vài khung hình để chạy chuyển động. */
export const openPanel = (root: Page | Locator) =>
  root.getByRole("tabpanel").and(root.locator(":not([inert])"))
