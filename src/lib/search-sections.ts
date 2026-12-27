import { DOC_SECTIONS } from "./generated/doc-sections"
import type { SearchItem } from "./search"

/**
 * Tiêu đề mục trong trang docs (sinh bởi pnpm mapping:build), chỉ tìm khi đã gõ chữ. Nặng gấp nhiều lần phần còn lại của ô tìm nên
 * đứng riêng một tệp: SiteSearch chỉ tải khi sắp mở.
 */
export const SECTION_ITEMS: readonly SearchItem[] = DOC_SECTIONS.map((d) => ({
  label: d.title,
  href: `${d.href}#${d.id}`,
  group: "Mục trong trang",
  aliases: [],
  keywords: [],
  page: d.page,
}))
