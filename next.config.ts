import type { NextConfig } from "next"

// Trang component chuyển sang /docs/components/<tên> (giai đoạn 3, 13/12/2026). Giữ redirect cho đường dẫn cũ (CLAUDE.md A8).
const MOVED = [
  "badge",
  "badge-duo",
  "badge-group",
  "button",
  "count-badge",
  "dot",
  "icon-button",
  "icon-button-group",
  "status-badge",
]

const nextConfig: NextConfig = {
  async redirects() {
    return MOVED.map((slug) => ({
      source: `/docs/${slug}`,
      destination: `/docs/components/${slug}`,
      permanent: true,
    }))
  },
}

export default nextConfig
