// Mọi trang docs cần kiểm: lấy từ mục lục DOCS_NAV (src/lib/site.ts), không khai báo tay.
// tests/nav.spec.ts kiểm mọi route dưới src/app/docs đều có trong DOCS_NAV.
import { DOCS_NAV } from "../src/lib/site"

export const PAGES = [
  "/",
  "/docs",
  ...DOCS_NAV.flatMap((g) => g.items.map((i) => i.href)),
]
export const THEMES = ["light", "dark"] as const
