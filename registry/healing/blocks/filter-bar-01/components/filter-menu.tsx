"use client"

import * as React from "react"
import PlusIcon from "@healing-icons/react/outline/plus"

import { FilterRuleFields } from "@/registry/healing/blocks/filter-bar-01/components/filter-rule-fields"
import {
  countRules,
  type FilterField,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { FilterTrigger } from "@/registry/healing/blocks/filter-bar-01/components/filter-trigger"
import { useFilterDraft } from "@/registry/healing/blocks/filter-bar-01/components/use-filter-draft"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Filter dropdown menu (Figma 12232:366410): nút Filters mở bảng điều kiện ngay dưới, rộng 624; chưa có điều kiện nào thì là lời mời
// thêm, rộng 280. Nhiều điều kiện hoặc màn hẹp thì dùng FilterDrawer.

type FilterMenuProps = {
  fields: readonly FilterField[]
  rules: readonly FilterRule[]
  onRulesChange: (rules: FilterRule[]) => void
  /** Mép của bảng thẳng với nút: end (mặc định, Figma right-aligned) · start. */
  align?: "start" | "end"
  className?: string
}

export function FilterMenu({
  fields,
  rules,
  onRulesChange,
  align = "end",
  className,
}: FilterMenuProps) {
  const { open, draft, addedId, onOpenChange, add, change, remove, apply } =
    useFilterDraft(rules, onRulesChange)
  const addRef = React.useRef<HTMLButtonElement>(null)
  const empty = draft.length === 0

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <FilterTrigger
            chevron
            count={countRules(rules)}
            className={className}
          />
        }
      />
      <PopoverContent
        align={align}
        className={cn("gap-0 p-0", empty ? "w-70" : "w-156")}
      >
        {empty ? (
          <div className="flex flex-col items-start gap-xl p-2xl">
            <div className="flex flex-col gap-xs">
              <PopoverTitle>No filters yet</PopoverTitle>
              <PopoverDescription>
                Add one to narrow down the results.
              </PopoverDescription>
            </div>
            <Button
              autoFocus
              size="xs"
              hierarchy="secondary"
              iconLeading={<PlusIcon />}
              onClick={add}
            >
              Add filter
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              apply()
            }}
          >
            <PopoverTitle className="sr-only">Filters</PopoverTitle>
            <div className="flex flex-col gap-xl p-2xl">
              {draft.map((rule, index) => (
                <FilterRuleFields
                  key={rule.id}
                  rule={rule}
                  position={index + 1}
                  fields={fields}
                  onChange={change}
                  onRemove={() => {
                    remove(rule.id)
                    // Gỡ điều kiện cuối cùng là bỏ lọc: áp dụng ngay vì bảng trống không có nút Apply.
                    if (draft.length === 1) onRulesChange([])
                    addRef.current?.focus()
                  }}
                  autoFocus={rule.id === addedId}
                />
              ))}
            </div>
            <div className="flex items-center gap-xl border-t border-secondary px-2xl py-xl">
              <Button
                ref={addRef}
                size="xs"
                hierarchy="secondary"
                iconLeading={<PlusIcon />}
                onClick={add}
                className="me-auto"
              >
                Add filter
              </Button>
              <PopoverClose render={<Button size="xs" hierarchy="secondary" />}>
                Cancel
              </PopoverClose>
              <Button type="submit" size="xs">
                Apply
              </Button>
            </div>
          </form>
        )}
      </PopoverContent>
    </Popover>
  )
}
