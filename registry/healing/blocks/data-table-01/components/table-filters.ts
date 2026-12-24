import {
  matchesRules,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import type { DateRange } from "@/registry/healing/ui/calendar"

// Bộ lọc của thanh trên bảng: ô tìm, khoảng ngày, các điều kiện của Filter menu hoặc Filter drawer.

export type TableFilters = {
  search: string
  dates: DateRange
  rules: readonly FilterRule[]
}

export const NO_FILTERS: TableFilters = { search: "", dates: {}, rules: [] }

export function isFiltered({ search, dates, rules }: TableFilters) {
  return search !== "" || dates.from !== undefined || rules.length > 0
}

/** Hàng khớp cả ô tìm, khoảng ngày và mọi điều kiện. text: chữ để tìm; date: ngày để so với khoảng. */
export function matchesFilters(
  row: Record<string, unknown>,
  { search, dates: { from, to = from }, rules }: TableFilters,
  { text, date }: { text: string; date: Date }
) {
  return (
    text.toLowerCase().includes(search.trim().toLowerCase()) &&
    (!from || date >= from) &&
    (!to || date <= to) &&
    matchesRules(row, rules)
  )
}
