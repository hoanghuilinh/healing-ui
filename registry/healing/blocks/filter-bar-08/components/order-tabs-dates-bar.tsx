"use client"

import * as React from "react"

import { TODAY } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import type { FilterRule } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import {
  findOrders,
  ORDER_FIELDS,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

// Tab chế độ xem, khoảng ngày và ngăn lọc (Figma Filter bar type tabs-and-date-picker). Màn hẹp: tab và nút lọc một hàng, khoảng ngày
// xuống hàng dưới cạnh số kết quả.

const VIEWS = ["All", "Paid", "Pending", "Refunded"]

export function OrderTabsDatesBar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [view, setView] = React.useState("All")
  const [dates, setDates] = React.useState<DateRange>({})
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({
    statuses: view === "All" ? [] : [view],
    dates,
    rules,
  })
  const active = dates.from !== undefined || rules.length > 0

  function clear() {
    setDates({})
    setRules([])
    countRef.current?.focus()
  }

  return (
    <Tabs value={view} onValueChange={setView} className="gap-2xl">
      <div className="flex flex-wrap items-center gap-xl tablet:flex-nowrap">
        <TabsList
          type="track-compact"
          size="md"
          aria-label="Order status"
          className="w-fit min-w-0 shrink max-tablet:mr-auto max-tablet:max-w-[calc(100%-3rem)]"
        >
          {VIEWS.map((v) => (
            <TabsTrigger key={v} value={v}>
              {v}
            </TabsTrigger>
          ))}
        </TabsList>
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
        <FilterDrawer
          compact
          fields={ORDER_FIELDS}
          rules={rules}
          onRulesChange={setRules}
        />
      </div>
      <TabsContent value={view}>
        <OrdersTable orders={orders} onClear={clear} />
      </TabsContent>
    </Tabs>
  )
}
