"use client"

import * as React from "react"

import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import {
  CHANNELS,
  findOrders,
  STATUSES,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { Button } from "@/registry/healing/ui/button"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

// Thanh lọc bằng ô chọn (Figma Filter bar type dropdowns): ô tìm, hai ô chọn nhiều có nhãn, nút Clear. Màn hẹp: nhãn chỉ còn cho trình
// đọc, Clear thành nút X cuối hàng.

export function OrderDropdownsBar() {
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [search, setSearch] = React.useState("")
  const [statuses, setStatuses] = React.useState<string[]>([])
  const [channels, setChannels] = React.useState<string[]>([])
  const orders = findOrders({ search, statuses, channels })
  const active = search !== "" || statuses.length > 0 || channels.length > 0

  function clear() {
    setSearch("")
    setStatuses([])
    setChannels([])
  }

  return (
    <div className="flex flex-col gap-2xl">
      <div
        role="search"
        aria-label="Orders"
        className="flex flex-wrap items-end gap-xl"
      >
        <Field className="w-full tablet:w-auto tablet:max-w-70 tablet:min-w-40 tablet:flex-1">
          <FieldLabel className="max-tablet:sr-only">Search</FieldLabel>
          <SearchField value={search} onValueChange={setSearch} />
        </Field>
        <Field className="min-w-0 flex-1 tablet:w-40 tablet:flex-none">
          <FieldLabel className="max-tablet:sr-only">Status</FieldLabel>
          <MultiSelectFilter
            options={STATUSES}
            value={statuses}
            onValueChange={setStatuses}
            placeholder="All statuses"
            searchPlaceholder="Search statuses"
          />
        </Field>
        <Field className="min-w-0 flex-1 tablet:w-40 tablet:flex-none">
          <FieldLabel className="max-tablet:sr-only">Channel</FieldLabel>
          <MultiSelectFilter
            options={CHANNELS}
            value={channels}
            onValueChange={setChannels}
            placeholder="All channels"
            searchPlaceholder="Search channels"
          />
        </Field>
        <CloseButton
          size="sm"
          accessibleLabel="Clear filters"
          disabled={!active}
          focusableWhenDisabled
          onClick={clear}
          className="-ml-md shrink-0 tablet:hidden"
        />
        <OrderCount ref={countRef} count={orders.length} />
        <Button
          size="sm"
          hierarchy="secondary"
          disabled={!active}
          focusableWhenDisabled
          onClick={clear}
          className="ml-auto max-tablet:hidden"
        >
          Clear
        </Button>
      </div>
      <OrdersTable
        orders={orders}
        onClear={() => {
          clear()
          countRef.current?.focus()
        }}
      />
    </div>
  )
}
