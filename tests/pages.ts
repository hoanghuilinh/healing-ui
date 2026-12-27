// Mọi trang docs cần kiểm: lấy từ mục lục DOCS_NAV (DOCS_PAGES) (src/lib/site.ts), không khai báo tay.
// tests/nav.spec.ts kiểm mọi route dưới src/app/(site)/docs đều có trong DOCS_NAV.
import { BLOCK_GROUP_PAGES, BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { DOCS_PAGES } from "../src/lib/site"

export const PAGES = [
  "/",
  ...DOCS_PAGES,
  "/charts",
  "/typeset",
  "/create",
  "/blocks",
  ...BLOCK_GROUP_PAGES,
  ...BLOCK_VIEW_PAGES,
]
export const THEMES = ["light", "dark"] as const
