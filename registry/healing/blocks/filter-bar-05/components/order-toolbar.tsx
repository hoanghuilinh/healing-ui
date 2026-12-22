"use client"

import * as React from "react"
import { MagnifierIcon, ShopIcon } from "@healing-icons/react"

import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import {
  addRule,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import {
  CHANNELS,
  COUNTRIES,
  findOrders,
  lastDays,
  ORDER_FIELDS,
  sameRange,
  STATUSES,
  TODAY,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { Button } from "@/registry/healing/ui/button"
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Thanh lọc đủ công cụ (Figma Filter bar type dropdowns-and-date-picker): ba ô chọn có nhãn và Clear bên trái; khoảng ngày, ngăn lọc,
// tìm kiếm bên phải. Ba ô chọn chỉ là lối tắt của các điều kiện "is any of": mọi bộ lọc nằm chung trong rules, nên màn hẹp (chỉ còn
// ngày, ngăn lọc, tìm kiếm) vẫn thấy và sửa được chúng trong ngăn lọc.

const ANY = "is any of"
const SHORTCUTS = ["channel", "status", "country"]
const RANGES = [7, 30, 90].map((days) => ({
  label: `Last ${days} days`,
  range: () => lastDays(days),
}))
const DEFAULT_DATES = lastDays(30)

export function OrderToolbar() {
  const searchButtonRef = React.useRef<HTMLButtonElement>(null)
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [searching, setSearching] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const [dates, setDates] = React.useState<DateRange>(DEFAULT_DATES)
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({ search, dates, rules })
  const active =
    search !== "" || rules.length > 0 || !sameRange(dates, DEFAULT_DATES)

  const shortcut = (field: string) =>
    rules.find((r) => r.field === field && r.operator === ANY)
  const shown = SHORTCUTS.flatMap((field) => shortcut(field) ?? [])
  const rest = rules.filter((r) => !shown.includes(r))

  function setShortcut(field: string, values: readonly string[]) {
    const others = rules.filter((r) => r !== shortcut(field))
    setRules(
      values.length > 0
        ? addRule(others, { field, operator: ANY, values })
        : others
    )
  }

  function closeSearch() {
    setSearch("")
    setSearching(false)
    requestAnimationFrame(() => searchButtonRef.current?.focus())
  }

  function clear() {
    setSearch("")
    setSearching(false)
    setDates(DEFAULT_DATES)
    setRules([])
  }

  /** Nút vừa bấm biến mất theo bộ lọc: đưa focus về số kết quả. */
  function clearResults() {
    clear()
    countRef.current?.focus()
  }

  return (
    <div className="@container flex flex-col gap-2xl">
      <div
        role="search"
        aria-label="Orders"
        className="flex flex-wrap items-end gap-xl"
      >
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Channel</FieldLabel>
          <Select
            size="sm"
            items={[
              { value: "", label: "All channels" },
              ...CHANNELS.map((c) => ({ value: c, label: c })),
            ]}
            value={shortcut("channel")?.values[0] ?? ""}
            onValueChange={(value) =>
              setShortcut("channel", value ? [value] : [])
            }
          >
            <SelectTrigger>
              <ShopIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-fg-quaternary"
              />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All channels</SelectItem>
              {CHANNELS.map((channel) => (
                <SelectItem key={channel} value={channel}>
                  {channel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Status</FieldLabel>
          <MultiSelectFilter
            options={STATUSES}
            value={shortcut("status")?.values ?? []}
            onValueChange={(values) => setShortcut("status", values)}
            placeholder="All statuses"
            searchPlaceholder="Search statuses"
          />
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Country</FieldLabel>
          <MultiSelectFilter
            options={COUNTRIES}
            value={shortcut("country")?.values ?? []}
            onValueChange={(values) => setShortcut("country", values)}
            placeholder="All countries"
            searchPlaceholder="Search countries"
          />
        </Field>
        <Button
          size="sm"
          hierarchy="secondary"
          disabled={!active}
          focusableWhenDisabled
          onClick={clear}
          className="max-tablet:hidden"
        >
          Clear
        </Button>
        {/* Từ 768 px đã có nút Clear nên link bỏ lọc chỉ hiện ở màn hẹp. */}
        <OrderCount
          ref={countRef}
          count={orders.length}
          onClear={active ? clearResults : undefined}
          className="tablet:[&_button]:hidden"
        />
        {/* Khung chứa thanh hẹp hơn 1152 px thì cả cụm xuống hàng riêng, mở ô tìm không làm xô hàng. */}
        <div className="flex w-full flex-wrap items-center gap-xl @6xl:ml-auto @6xl:w-auto">
          <DatePicker
            mode="range"
            size="sm"
            today={TODAY}
            presets={RANGES}
            showPresetName
            value={dates}
            onValueChange={setDates}
            className="mr-auto @6xl:mr-0"
          />
          <FilterDrawer
            fields={ORDER_FIELDS}
            rules={rest}
            onRulesChange={(next) =>
              setRules(next.reduce((all, r) => addRule(all, r), shown))
            }
            className="max-tablet:hidden"
          />
          <FilterDrawer
            compact
            fields={ORDER_FIELDS}
            rules={rules}
            onRulesChange={setRules}
            className="tablet:hidden"
          />
          {searching ? (
            <SearchField
              autoFocus
              value={search}
              onValueChange={setSearch}
              onBlur={() => {
                if (search === "") setSearching(false)
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape") return
                event.preventDefault()
                closeSearch()
              }}
              className="max-tablet:order-1 tablet:w-60"
            />
          ) : (
            <IconButton
              ref={searchButtonRef}
              size="sm"
              hierarchy="secondary"
              icon={<MagnifierIcon />}
              accessibleLabel="Search orders"
              aria-expanded={false}
              onClick={() => setSearching(true)}
            />
          )}
        </div>
      </div>
      <OrdersTable orders={orders} onClear={clearResults} />
    </div>
  )
}
