import { DOC_SECTIONS } from "./generated/doc-sections"
import { FIGMA_SETS } from "./generated/figma-sets"
import type { SearchItem } from "./search"

const SECTION_ITEMS: readonly SearchItem[] = DOC_SECTIONS.map((d) => ({
  label: d.title,
  href: `${d.href}#${d.id}`,
  group: "Mục trong trang",
  aliases: [],
  keywords: [],
  page: d.page,
}))

const place = (item: { label: string; href?: string }) =>
  `${item.href} ${item.label.toLowerCase()}`
const SECTIONS = new Set(SECTION_ITEMS.map(place))

/** Tên set trong file Figma. Set trỏ tới đúng mục cùng tên thì bỏ, mục đó đã có ở trên. */
const FIGMA_ITEMS: readonly SearchItem[] = FIGMA_SETS.map((set) => ({
  label: set.name.replace(/^\./, ""),
  href: set.href,
  group: "Tên trong Figma",
  aliases: [],
  keywords: [],
  page: set.block ? `Block ${set.page}` : set.page,
  figma: true,
})).filter((item) => !SECTIONS.has(place(item)))

/**
 * Tiêu đề mục trong trang docs và tên set trong Figma (sinh bởi pnpm mapping:build), chỉ tìm khi đã gõ chữ. Nặng gấp nhiều lần phần còn
 * lại của ô tìm nên đứng riêng một tệp: SiteSearch chỉ tải khi sắp mở.
 */
export const DEEP_ITEMS: readonly SearchItem[] = [
  ...SECTION_ITEMS,
  ...FIGMA_ITEMS,
]
