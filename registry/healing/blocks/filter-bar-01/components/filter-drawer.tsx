"use client"

import * as React from "react"
import { BarsFilterIcon, PlusIcon } from "@healing-icons/react"

import { FilterRuleFields } from "@/registry/healing/blocks/filter-bar-01/components/filter-rule-fields"
import {
  countRules,
  type FilterField,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { FilterTrigger } from "@/registry/healing/blocks/filter-bar-01/components/filter-trigger"
import { useFilterDraft } from "@/registry/healing/blocks/filter-bar-01/components/use-filter-draft"
import { Button } from "@/registry/healing/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Filter drawer (Figma 12232:375462): ngăn trượt từ cạnh phải, rộng 400, cho nhiều điều kiện hoặc màn hẹp; mỗi điều kiện một khối, ngăn
// bằng kẻ đứt. Cancel, Esc, bấm nền đều bỏ thay đổi.

type FilterDrawerProps = {
  fields: readonly FilterField[]
  rules: readonly FilterRule[]
  onRulesChange: (rules: FilterRule[]) => void
  description?: string
  /** Màn hẹp nút mở chỉ còn icon và số. */
  compact?: boolean
  className?: string
}

export function FilterDrawer({
  fields,
  rules,
  onRulesChange,
  description = "Show items that match every filter.",
  compact,
  className,
}: FilterDrawerProps) {
  const { open, draft, addedId, onOpenChange, add, change, remove, apply } =
    useFilterDraft(rules, onRulesChange)
  const addRef = React.useRef<HTMLButtonElement>(null)

  const addButton = (
    <Button
      ref={addRef}
      size="sm"
      hierarchy="secondary"
      iconLeading={<PlusIcon />}
      onClick={add}
      className="self-start"
    >
      Add filter
    </Button>
  )

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger
        render={
          <FilterTrigger
            count={countRules(rules)}
            compact={compact}
            className={className}
          />
        }
      />
      <DrawerContent className="w-100">
        <DrawerHeader
          divider={false}
          icon={
            <FeaturedIcon type="modern" color="gray">
              <BarsFilterIcon />
            </FeaturedIcon>
          }
        >
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            apply()
          }}
        >
          <DrawerBody className="px-3xl pt-xxs pb-3xl tablet:px-3xl tablet:pt-xxs tablet:pb-3xl">
            <Dashes />
            {draft.map((rule, index) => (
              <React.Fragment key={rule.id}>
                <FilterRuleFields
                  layout="drawer"
                  rule={rule}
                  position={index + 1}
                  fields={fields}
                  onChange={change}
                  onRemove={() => {
                    remove(rule.id)
                    addRef.current?.focus()
                  }}
                  autoFocus={rule.id === addedId}
                />
                <Dashes />
              </React.Fragment>
            ))}
            {draft.length === 0 ? (
              <div className="flex flex-col gap-2xl">
                <div className="flex flex-col gap-xs">
                  <h3 className="text-md font-semibold text-primary">
                    No filters yet
                  </h3>
                  <p className="text-sm text-tertiary">
                    Add one to narrow down the results.
                  </p>
                </div>
                {addButton}
              </div>
            ) : (
              addButton
            )}
          </DrawerBody>
          <DrawerFooter layout="end" className="gap-xl px-3xl py-2xl">
            <DrawerClose render={<Button size="sm" hierarchy="secondary" />}>
              Cancel
            </DrawerClose>
            <Button type="submit" size="sm">
              Apply
            </Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  )
}

function Dashes() {
  return (
    <div
      aria-hidden
      className="shrink-0 border-t border-dashed border-primary"
    />
  )
}
