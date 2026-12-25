"use client"

import * as React from "react"

import {
  lastDays,
  sameRange,
  TODAY,
} from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import { FilterMenu } from "@/registry/healing/blocks/filter-bar-01/components/filter-menu"
import type { FilterRule } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import {
  findOrders,
  ORDER_FIELDS,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { Button } from "@/registry/healing/ui/button"
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Thanh lọc theo ngày (Figma Filter bar type date-filters): Today, số ngày gần nhất và khoảng ngày tự chọn cùng ghi một giá trị; ô tìm và
// menu Filters bên phải. Màn hẹp: nút khoảng ngày (bên trong có sẵn các khoảng) một hàng, ô tìm và ngăn lọc một hàng.

const PERIODS = [7, 30, 90].map((days) => ({
  value: days,
  label: `${days} days`,
}))
// Bảng chọn ngày có sẵn đúng các khoảng này: màn hẹp ẩn Today và ô số ngày mà vẫn đủ lựa chọn.
const PRESETS = [
  { label: "Today", range: () => lastDays(1) },
  ...PERIODS.map(({ value }) => ({
    label: `Last ${value} days`,
    range: () => lastDays(value),
  })),
]
const DEFAULT_DATES = lastDays(30)

export function OrderDatesBar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [search, setSearch] = React.useState("")
  const [dates, setDates] = React.useState<DateRange>(DEFAULT_DATES)
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({ search, dates, rules })
  const period = PERIODS.find(({ value }) => sameRange(dates, lastDays(value)))
  const active =
    search !== "" || rules.length > 0 || !sameRange(dates, DEFAULT_DATES)

  function clear() {
    setSearch("")
    setDates(DEFAULT_DATES)
    setRules([])
    countRef.current?.focus()
  }

  return (
    <div className="@container flex flex-col gap-2xl">
      <div
        role="search"
        aria-label="Orders"
        className="flex flex-wrap items-center gap-xl"
      >
        <Button
          size="sm"
          hierarchy="secondary"
          onClick={() => setDates(lastDays(1))}
          className="max-tablet:hidden"
        >
          Today
        </Button>
        <Select
          size="sm"
          items={PERIODS}
          value={period?.value ?? null}
          onValueChange={(days) => {
            if (days !== null) setDates(lastDays(days))
          }}
        >
          <SelectTrigger aria-label="Period" className="w-32 max-tablet:hidden">
            <SelectValue placeholder="Custom" />
          </SelectTrigger>
          <SelectContent>
            {PERIODS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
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
          value={dates}
          onValueChange={setDates}
        />
        <OrderCount
          ref={countRef}
          count={orders.length}
          onClear={active ? clear : undefined}
        />
        {/* Khung chứa thanh hẹp hơn 1024 px thì ô tìm xuống hàng riêng, gõ tìm không làm xô hàng. */}
        <div className="flex w-full gap-xl @5xl:ml-auto @5xl:w-auto">
          <SearchField
            shortcut
            value={search}
            onValueChange={setSearch}
            className="@5xl:w-70"
          />
          <FilterMenu
            fields={ORDER_FIELDS}
            rules={rules}
            onRulesChange={setRules}
            className="max-tablet:hidden"
          />
          <FilterDrawer
            compact
            fields={ORDER_FIELDS}
            rules={rules}
            onRulesChange={setRules}
            className="tablet:hidden"
          />
        </div>
      </div>
      <OrdersTable orders={orders} onClear={clear} />
    </div>
  )
}
