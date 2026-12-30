"use client"

import * as React from "react"
import ShopIcon from "@healing-icons/react/outline/shop"

import {
  lastDays,
  sameRange,
  TODAY,
} from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import type { FilterRule } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { filterShortcuts } from "@/registry/healing/blocks/filter-bar-01/components/filter-shortcuts"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import {
  CHANNELS,
  COUNTRIES,
  findOrders,
  ORDER_FIELDS,
  STATUSES,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import { SearchToggle } from "@/registry/healing/blocks/filter-bar-01/components/search-toggle"
import { SelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/select-filter"
import { Button } from "@/registry/healing/ui/button"
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

// Thanh lọc đủ công cụ (Figma Filter bar type dropdowns-and-date-picker): ba ô chọn có nhãn và Clear bên trái; khoảng ngày, ngăn lọc,
// tìm kiếm bên phải. Màn hẹp chỉ còn ngày, ngăn lọc, tìm kiếm; ngăn lọc khi đó giữ cả điều kiện của ba ô chọn (xem filter-shortcuts.tsx).

const RANGES = [7, 30, 90].map((days) => ({
  label: `Last ${days} days`,
  range: () => lastDays(days),
}))
const DEFAULT_DATES = lastDays(30)

export function OrderToolbar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [search, setSearch] = React.useState("")
  const [dates, setDates] = React.useState<DateRange>(DEFAULT_DATES)
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({ search, dates, rules })
  const active =
    search !== "" || rules.length > 0 || !sameRange(dates, DEFAULT_DATES)

  const shortcuts = filterShortcuts(rules, setRules, [
    "channel",
    "status",
    "country",
  ])

  function clear() {
    setSearch("")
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
          <SelectFilter
            icon={<ShopIcon />}
            options={CHANNELS}
            placeholder="All channels"
            {...shortcuts.of("channel")}
          />
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Status</FieldLabel>
          <MultiSelectFilter
            options={STATUSES}
            placeholder="All statuses"
            searchPlaceholder="Search statuses"
            {...shortcuts.of("status")}
          />
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Country</FieldLabel>
          <MultiSelectFilter
            options={COUNTRIES}
            placeholder="All countries"
            searchPlaceholder="Search countries"
            {...shortcuts.of("country")}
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
        <div className="flex w-full flex-wrap items-center gap-xl @6xl:ms-auto @6xl:w-auto">
          <DatePicker
            mode="range"
            presentation="auto"
            size="sm"
            today={TODAY}
            presets={RANGES}
            showPresetName
            value={dates}
            onValueChange={setDates}
            className="me-auto @6xl:me-0"
          />
          <FilterDrawer
            fields={ORDER_FIELDS}
            {...shortcuts.rest}
            className="max-tablet:hidden"
          />
          <FilterDrawer
            compact
            fields={ORDER_FIELDS}
            rules={rules}
            onRulesChange={setRules}
            className="tablet:hidden"
          />
          <SearchToggle
            label="Search orders"
            value={search}
            onValueChange={setSearch}
            className="max-tablet:order-1 tablet:w-60"
          />
        </div>
      </div>
      <OrdersTable orders={orders} onClear={clearResults} />
    </div>
  )
}
