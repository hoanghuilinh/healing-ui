import type { MetadataRoute } from "next"

import { BLOCK_GROUP_PAGES } from "@/lib/blocks"
import { DOCS_PAGES, SITE_URL } from "@/lib/site"

/** Trang cho máy tìm kiếm. /view (khung xem thử của từng block) và /review mang noindex nên không có ở đây. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...DOCS_PAGES,
    "/blocks",
    ...BLOCK_GROUP_PAGES,
    "/charts",
    "/typeset",
    "/create",
  ].map((path) => ({ url: new URL(path, SITE_URL).href }))
}
