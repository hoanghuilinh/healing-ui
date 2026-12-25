import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

/** Không chặn đường dẫn nào: trang mang noindex phải đọc được thì máy tìm kiếm mới biết mà bỏ. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
