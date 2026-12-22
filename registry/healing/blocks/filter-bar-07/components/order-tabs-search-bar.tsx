"use client"

import * as React from "react"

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
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

// Tab chế độ xem, ô tìm và ngăn lọc (Figma Filter bar type tabs-and-search). Tab đổi nhóm đơn hàng, ô tìm và bộ lọc giữ nguyên khi đổi
// tab. Màn hẹp: hàng tab, rồi ô tìm và nút lọc.

const VIEWS = ["All", "Paid", "Pending"]

export function OrderTabsSearchBar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [view, setView] = React.useState("All")
  const [search, setSearch] = React.useState("")
  const [rules, setRules] = React.useState<readonly FilterRule[]>([])
  const orders = findOrders({
    statuses: view === "All" ? [] : [view],
    search,
    rules,
  })
  const active = search !== "" || rules.length > 0

  function clear() {
    setSearch("")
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
          className="w-fit"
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
        />
        <div
          role="search"
          aria-label="Orders"
          className="flex min-w-0 gap-xl max-tablet:w-full tablet:ml-auto"
        >
          <SearchField
            shortcut
            value={search}
            onValueChange={setSearch}
            className="min-w-0 tablet:w-70"
          />
          <FilterDrawer
            compact
            fields={ORDER_FIELDS}
            rules={rules}
            onRulesChange={setRules}
          />
        </div>
      </div>
      <TabsContent value={view}>
        <OrdersTable orders={orders} onClear={clear} />
      </TabsContent>
    </Tabs>
  )
}
