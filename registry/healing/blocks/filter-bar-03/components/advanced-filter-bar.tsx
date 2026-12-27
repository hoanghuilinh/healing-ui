"use client"

import * as React from "react"
import BarsFilterIcon from "@healing-icons/react/outline/bars-filter"

import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import { FilterRuleFields } from "@/registry/healing/blocks/filter-bar-01/components/filter-rule-fields"
import {
  addRule,
  isComplete,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import {
  findOrders,
  ORDER_FIELDS,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import {
  OrderCount,
  OrdersTable,
} from "@/registry/healing/blocks/filter-bar-01/components/orders-table"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Thanh lọc nâng cao (Figma Filter bar type advanced-inactive-filter, advanced-active-filters): các điều kiện nằm ngay trên thanh và áp
// dụng khi vừa điền đủ, không cần Apply; nút đầu thêm điều kiện, hết chỗ thì xuống dòng. Màn hẹp: một nút rộng hết mở ngăn lọc.

type AdvancedFilterBarProps = {
  /** Điều kiện có sẵn, ví dụ của một chế độ xem đã lưu. Mặc định một điều kiện còn trống. */
  defaultRules?: readonly FilterRule[]
}

export function AdvancedFilterBar({
  defaultRules = addRule([]),
}: AdvancedFilterBarProps) {
  const addRef = React.useRef<HTMLButtonElement>(null)
  const countRef = React.useRef<HTMLParagraphElement>(null)
  const [rules, setRules] = React.useState<readonly FilterRule[]>(defaultRules)
  const [addedId, setAddedId] = React.useState<number>()
  const orders = findOrders({ rules })
  const touched = rules.some((r) => r.field !== null || r.values.length > 0)

  function add() {
    const next = addRule(rules)
    setRules(next)
    setAddedId(next.at(-1)?.id)
  }

  /** Nút vừa bấm biến mất theo bộ lọc: đưa focus về số kết quả. */
  function clearResults() {
    setRules([])
    countRef.current?.focus()
  }

  return (
    <div className="flex flex-col gap-2xl">
      <div
        role="search"
        aria-label="Orders"
        className="flex items-start gap-xl"
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-xl">
          {/* contents: nút thêm, từng điều kiện và số kết quả xếp chung một hàng, hết chỗ thì xuống dòng. */}
          <div className="contents max-tablet:hidden">
            <IconButton
              ref={addRef}
              size="sm"
              hierarchy="secondary"
              icon={<BarsFilterIcon />}
              accessibleLabel="Add filter"
              onClick={add}
            />
            {rules.map((rule, index) => (
              <FilterRuleFields
                key={rule.id}
                layout="bar"
                rule={rule}
                position={index + 1}
                fields={ORDER_FIELDS}
                onChange={(next) =>
                  setRules(rules.map((r) => (r.id === next.id ? next : r)))
                }
                onRemove={() => {
                  setRules(rules.filter((r) => r.id !== rule.id))
                  addRef.current?.focus()
                }}
                autoFocus={rule.id === addedId}
              />
            ))}
          </div>
          <FilterDrawer
            fields={ORDER_FIELDS}
            rules={rules.filter(isComplete)}
            onRulesChange={setRules}
            className="w-full tablet:hidden"
          />
          {/* Từ 768 px đã có nút Clear all nên link bỏ lọc chỉ hiện ở màn hẹp. */}
          <OrderCount
            ref={countRef}
            count={orders.length}
            onClear={touched ? clearResults : undefined}
            className="tablet:[&_button]:hidden"
          />
        </div>
        <Button
          size="sm"
          hierarchy="secondary"
          disabled={!touched}
          focusableWhenDisabled
          onClick={() => setRules([])}
          className="max-tablet:hidden"
        >
          Clear all
        </Button>
      </div>
      <OrdersTable orders={orders} onClear={clearResults} />
    </div>
  )
}
