import { COMPONENTS } from "./generated/components"
import { DOC_SECTIONS } from "./generated/doc-sections"
import { DOCS_NAV } from "./site"

export type SearchItem = {
  label: string
  /** Không có href: component chưa có trang ("Coming soon"). */
  href?: string
  group: string
  aliases: readonly string[]
  /** Từ khoá theo việc (mục 16 bảng mapping), ví dụ "xác nhận xoá". */
  keywords: readonly string[]
  /** Mục trong trang: tên trang chứa mục (hiện cạnh tiêu đề mục). */
  page?: string
}

export type SearchHit = SearchItem & {
  /** Tên khác khớp với từ khoá (khi tên chính không khớp). */
  matchedAlias?: string
  /** Từ khoá theo việc khớp (khi tên và alias không khớp). */
  matchedKeyword?: string
}

const BY_NAME = new Map(COMPONENTS.map((c) => [c.name, c]))

/** Mọi mục tìm được: lấy đúng mục lục sidebar, component kèm alias từ bảng mapping. */
export const SEARCH_ITEMS: readonly SearchItem[] = DOCS_NAV.flatMap((g) =>
  g.items.map((i) => ({
    label: i.label,
    href: i.href,
    group: g.title,
    aliases: BY_NAME.get(i.label)?.aliases ?? [],
    keywords: BY_NAME.get(i.label)?.keywords ?? [],
  }))
)

export const SECTIONS_GROUP = "Mục trong trang"

/** Tiêu đề mục trong trang component (sinh bởi pnpm mapping:build); chỉ tìm khi đã gõ chữ. */
export const SECTION_ITEMS: readonly SearchItem[] = DOC_SECTIONS.map((d) => ({
  label: d.title,
  href: `${d.href}#${d.id}`,
  group: SECTIONS_GROUP,
  aliases: [],
  keywords: [],
  page: d.page,
}))

/** Chữ thường, bỏ dấu tiếng Việt, gộp khoảng trắng và gạch nối: "Hộp thoại" khớp "hop thoai". */
export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[\s_-]+/g, " ")
    .trim()
}

/**
 * Lọc và xếp hạng (số nhỏ đứng trước): khớp nguyên tên 0, nguyên alias 1, tên bắt đầu bằng từ khoá 2,
 * tên chứa từ khoá 3, nguyên từ khoá theo việc 4, alias bắt đầu 5, alias chứa 6, từ khoá theo việc bắt đầu 7, chứa 8.
 * Sau đó mục trong trang: tiêu đề khớp nguyên 10, bắt đầu 11, chứa 12; mọi chữ gõ đều có trong "trang + tiêu đề" 13
 * (gõ "button access" ra Accessibility của Button). Cùng hạng thì giữ thứ tự mục lục.
 * Từ khoá rỗng: trả về toàn bộ mục lục, không kèm mục trong trang.
 */
export function searchDocs(
  query: string,
  items: readonly SearchItem[] = SEARCH_ITEMS,
  sections: readonly SearchItem[] = SECTION_ITEMS
): SearchHit[] {
  const q = normalize(query)
  if (!q) return [...items]
  const words = q.split(" ")
  const rankOf = (text: string, exact: number, starts: number, contains: number) => {
    const t = normalize(text)
    if (t === q) return exact
    if (t.startsWith(q)) return starts
    if (t.includes(q)) return contains
    return Infinity
  }
  const scored: { hit: SearchHit; rank: number; index: number }[] = []
  items.forEach((item, index) => {
    let best: { rank: number; hit: SearchHit } = {
      rank: rankOf(item.label, 0, 2, 3),
      hit: item,
    }
    for (const a of item.aliases) {
      const r = rankOf(a, 1, 5, 6)
      if (r < best.rank) best = { rank: r, hit: { ...item, matchedAlias: a } }
    }
    for (const k of item.keywords) {
      const r = rankOf(k, 4, 7, 8)
      if (r < best.rank) best = { rank: r, hit: { ...item, matchedKeyword: k } }
    }
    if (best.rank !== Infinity) scored.push({ ...best, index })
  })
  sections.forEach((item, i) => {
    let rank = rankOf(item.label, 10, 11, 12)
    if (rank === Infinity) {
      const hay = normalize(`${item.page} ${item.label}`)
      if (words.every((w) => hay.includes(w))) rank = 13
    }
    if (rank !== Infinity) scored.push({ hit: item, rank, index: items.length + i })
  })
  return scored
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((s) => s.hit)
}
