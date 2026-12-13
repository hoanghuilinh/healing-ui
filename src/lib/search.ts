import { COMPONENTS } from "./generated/components"
import { DOCS_NAV } from "./site"

export type SearchItem = {
  label: string
  /** Không có href: component chưa có trang ("Coming soon"). */
  href?: string
  group: string
  aliases: readonly string[]
}

export type SearchHit = SearchItem & {
  /** Tên khác khớp với từ khoá (khi tên chính không khớp). */
  matchedAlias?: string
}

const ALIASES = new Map(COMPONENTS.map((c) => [c.name, c.aliases]))

/** Mọi mục tìm được: lấy đúng mục lục sidebar, component kèm alias từ bảng mapping. */
export const SEARCH_ITEMS: readonly SearchItem[] = DOCS_NAV.flatMap((g) =>
  g.items.map((i) => ({
    label: i.label,
    href: i.href,
    group: g.title,
    aliases: ALIASES.get(i.label) ?? [],
  }))
)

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
 * Lọc và xếp hạng: khớp nguyên tên, khớp nguyên alias, tên bắt đầu bằng từ khoá, tên chứa từ khoá,
 * alias bắt đầu bằng từ khoá, alias chứa từ khoá. Cùng hạng thì giữ thứ tự mục lục.
 * Từ khoá rỗng: trả về toàn bộ theo thứ tự mục lục.
 */
export function searchDocs(
  query: string,
  items: readonly SearchItem[] = SEARCH_ITEMS
): SearchHit[] {
  const q = normalize(query)
  if (!q) return [...items]
  const rankOf = (text: string, base: number) => {
    const t = normalize(text)
    if (t === q) return base
    if (t.startsWith(q)) return base + 2
    if (t.includes(q)) return base + 3
    return Infinity
  }
  const scored: { hit: SearchHit; rank: number; index: number }[] = []
  items.forEach((item, index) => {
    const nameRank = rankOf(item.label, 0)
    let best = { rank: nameRank, alias: undefined as string | undefined }
    for (const a of item.aliases) {
      const r = rankOf(a, 1) + (normalize(a) === q ? 0 : 2)
      if (r < best.rank) best = { rank: r, alias: a }
    }
    if (best.rank === Infinity) return
    scored.push({
      hit: best.alias ? { ...item, matchedAlias: best.alias } : item,
      rank: best.rank,
      index,
    })
  })
  return scored
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((s) => s.hit)
}
