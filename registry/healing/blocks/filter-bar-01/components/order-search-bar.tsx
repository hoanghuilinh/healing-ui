"use client"

import * as React from "react"

import { TODAY } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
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
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"

// Thanh lọc đơn giản (Figma Filter bar type simple): ô tìm bên trái, khoảng ngày và menu Filters bên phải. Màn hẹp: ô tìm và nút mở
// ngăn lọc, khoảng ngày xuống hàng dưới cạnh số kết quả.

export function OrderSearchBar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [search, setSearch] = React.useState("")
  const [dates, setDates] = React.useState<DateRange>({})
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({ search, dates, rules })
  const active = search !== "" || dates.from !== undefined || rules.length > 0

  function clear() {
    setSearch("")
    setDates({})
    setRules([])
    countRef.current?.focus()
  }

  return (
    <div className="flex flex-col gap-2xl">
      <div
        role="search"
        aria-label="Orders"
        className="flex flex-wrap items-center gap-xl tablet:flex-nowrap"
      >
        <SearchField
          shortcut
          value={search}
          onValueChange={setSearch}
          className="min-w-40 flex-1 tablet:w-70 tablet:flex-initial"
        />
        <OrderCount
          ref={countRef}
          count={orders.length}
          onClear={active ? clear : undefined}
          className="tablet:flex-1"
        >
          <DatePicker
            mode="range"
            presentation="auto"
            size="sm"
            today={TODAY}
            value={dates}
            onValueChange={setDates}
            className="ml-auto"
          />
        </OrderCount>
        <FilterMenu
          fields={ORDER_FIELDS}
          rules={rules}
          onRulesChange={setRules}
          className="max-tablet:hidden"
        />
        <FilterDrawer
          fields={ORDER_FIELDS}
          rules={rules}
          onRulesChange={setRules}
          className="tablet:hidden"
        />
      </div>
      <OrdersTable orders={orders} onClear={clear} />
    </div>
  )
}
