// Mọi trang docs cần kiểm: lấy từ mục lục DOCS_NAV (DOCS_PAGES) (src/lib/site.ts), không khai báo tay.
// tests/nav.spec.ts kiểm mọi route dưới src/app/docs đều có trong DOCS_NAV.
import { DOCS_PAGES, SOON_PAGES } from "../src/lib/site"

export const PAGES = [
  "/",
  ...DOCS_PAGES,
  ...SOON_PAGES,
]
export const THEMES = ["light", "dark"] as const
