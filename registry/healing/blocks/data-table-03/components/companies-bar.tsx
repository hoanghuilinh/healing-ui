import {
  isFiltered,
  type TableFilters,
} from "@/registry/healing/blocks/data-table-01/components/table-filters"
import { COMPANY_FIELDS } from "@/registry/healing/blocks/data-table-03/components/companies"
import {
  lastDays,
  sameRange,
  TODAY,
} from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import { FilterMenu } from "@/registry/healing/blocks/filter-bar-01/components/filter-menu"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { Button } from "@/registry/healing/ui/button"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Thanh trên bảng (Figma Filter bar type date-filters): Today, ô chọn khoảng có sẵn và khoảng ngày tự chọn cùng ghi một giá trị; ô tìm và
// menu Filters bên phải. Màn hẹp: nút khoảng ngày (bên trong có sẵn các khoảng) một hàng, ô tìm và ngăn lọc một hàng.

const PERIODS = [
  { label: "Any time", dates: {} },
  { label: "Today", dates: lastDays(1) },
  { label: "Last 30 days", dates: lastDays(30) },
  { label: "Last 90 days", dates: lastDays(90) },
  { label: "Last 365 days", dates: lastDays(365) },
]
// Bảng chọn ngày có sẵn đúng các khoảng này: màn hẹp ẩn hai ô kia mà vẫn đủ lựa chọn.
const PRESETS = PERIODS.slice(1).map(({ label, dates }) => ({
  label,
  range: () => dates,
}))

type CompaniesBarProps = {
  filters: TableFilters
  onFiltersChange: (patch: Partial<TableFilters>) => void
  /** Bỏ mọi điều kiện rồi đưa focus về bảng: nút Clear biến mất theo. */
  onClear: () => void
}

export function CompaniesBar({
  filters: { search, dates, rules },
  onFiltersChange,
  onClear,
}: CompaniesBarProps) {
  const period = PERIODS.find((other) => sameRange(other.dates, dates))
  return (
    <div
      role="search"
      aria-label="Companies"
      className="flex flex-wrap items-center gap-xl border-b border-secondary px-4xl py-xl max-tablet:px-2xl"
    >
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => onFiltersChange({ dates: lastDays(1) })}
        className="max-tablet:hidden"
      >
        Today
      </Button>
      <Select
        size="sm"
        value={period?.label ?? null}
        onValueChange={(label) => {
          const next = PERIODS.find((other) => other.label === label)
          if (next) onFiltersChange({ dates: next.dates })
        }}
      >
        <SelectTrigger
          aria-label="Customer since"
          className="w-36 max-tablet:hidden"
        >
          <SelectValue placeholder="Custom" />
        </SelectTrigger>
        <SelectContent>
          {PERIODS.map(({ label }) => (
            <SelectItem key={label} value={label}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <DatePicker
        mode="range"
        presentation="auto"
        size="sm"
        today={TODAY}
        presets={PRESETS}
        placeholder="Customer since"
        value={dates}
        onValueChange={(next) => onFiltersChange({ dates: next })}
      />
      {isFiltered({ search, dates, rules }) ? (
        <Button size="sm" hierarchy="tertiary" onClick={onClear}>
          Clear
        </Button>
      ) : null}
      {/* Thẻ hẹp hơn 1024 px thì ô tìm xuống hàng riêng, gõ tìm không làm xô hàng. */}
      <div className="flex w-full gap-xl @5xl:ml-auto @5xl:w-auto">
        <SearchField
          shortcut
          placeholder="Search companies"
          value={search}
          onValueChange={(next) => onFiltersChange({ search: next })}
          className="@5xl:w-70"
        />
        <FilterMenu
          fields={COMPANY_FIELDS}
          rules={rules}
          onRulesChange={(next) => onFiltersChange({ rules: next })}
          className="max-tablet:hidden"
        />
        <FilterDrawer
          compact
          fields={COMPANY_FIELDS}
          rules={rules}
          onRulesChange={(next) => onFiltersChange({ rules: next })}
          description="Show companies that match every filter."
          className="tablet:hidden"
        />
      </div>
    </div>
  )
}
