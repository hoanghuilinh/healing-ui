import * as React from "react"

import {
  isFiltered,
  NO_FILTERS,
  type TableFilters,
} from "@/registry/healing/blocks/data-table-01/components/table-filters"
import { TODAY } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import type { FilterField } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import type { filterShortcuts } from "@/registry/healing/blocks/filter-bar-01/components/filter-shortcuts"
import { SearchToggle } from "@/registry/healing/blocks/filter-bar-01/components/search-toggle"
import { Button } from "@/registry/healing/ui/button"
import { DatePicker } from "@/registry/healing/ui/date-picker"

// Thanh trên bảng (Figma Filter bar type dropdowns-and-date-picker): các ô chọn có nhãn và nút Clear bên trái; khoảng ngày, ngăn lọc, tìm
// kiếm bên phải. Màn hẹp chỉ còn ba thứ sau: ngăn lọc khi đó giữ cả điều kiện của các ô chọn, còn sắp xếp thì bấm tên cột.

type TableToolbarProps = {
  /** Tên của vùng tìm kiếm, thường là tên bảng: "Invoices". */
  label: string
  filters: TableFilters
  onFiltersChange: (patch: Partial<TableFilters>) => void
  /** Bỏ lọc từ nút sẽ biến mất theo: xoá bộ lọc rồi đưa focus về bảng. */
  onClear: () => void
  fields: readonly FilterField[]
  shortcuts: ReturnType<typeof filterShortcuts>
  /** Tên cột ngày, là chữ trên nút khi chưa chọn: "Issue date". */
  dateLabel: string
  searchLabel: string
  /** Các ô chọn, mỗi ô một Field có nhãn. */
  children: React.ReactNode
}

export function TableToolbar({
  label,
  filters,
  onFiltersChange,
  onClear,
  fields,
  shortcuts,
  dateLabel,
  searchLabel,
  children,
}: TableToolbarProps) {
  const active = isFiltered(filters)
  return (
    <div
      role="search"
      aria-label={label}
      className="flex flex-wrap items-end gap-xl border-b border-secondary px-4xl py-xl max-tablet:px-2xl @6xl:flex-nowrap"
    >
      <div className="flex items-end gap-xl max-tablet:hidden">
        {children}
        <Button
          size="sm"
          hierarchy="secondary"
          disabled={!active}
          focusableWhenDisabled
          onClick={() => onFiltersChange(NO_FILTERS)}
        >
          Clear
        </Button>
      </div>
      {/* Thẻ hẹp hơn 1152 px thì cụm này xuống hàng riêng; rộng hơn thì ô tìm mở ra trong phần còn trống, không làm xô hàng. */}
      <div className="flex w-full flex-wrap items-center gap-xl @6xl:w-auto @6xl:min-w-0 @6xl:flex-1 @6xl:flex-nowrap @6xl:justify-end">
        <DatePicker
          mode="range"
          presentation="auto"
          size="sm"
          today={TODAY}
          placeholder={dateLabel}
          value={filters.dates}
          onValueChange={(dates) => onFiltersChange({ dates })}
        />
        {active ? (
          <Button
            size="sm"
            hierarchy="tertiary"
            onClick={onClear}
            className="tablet:hidden"
          >
            Clear
          </Button>
        ) : null}
        <FilterDrawer
          fields={fields}
          {...shortcuts.rest}
          className="max-tablet:hidden"
        />
        <FilterDrawer
          compact
          fields={fields}
          rules={filters.rules}
          onRulesChange={(rules) => onFiltersChange({ rules })}
          className="ml-auto tablet:hidden"
        />
        <SearchToggle
          label={searchLabel}
          value={filters.search}
          onValueChange={(search) => onFiltersChange({ search })}
          className="max-tablet:order-1 tablet:w-60"
        />
      </div>
    </div>
  )
}
