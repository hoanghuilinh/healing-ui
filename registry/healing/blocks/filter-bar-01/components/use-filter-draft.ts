"use client"

import * as React from "react"

import {
  addRule,
  isComplete,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"

// Bản nháp của Filter menu và Filter drawer: mở ra thì chép các điều kiện đang dùng; Cancel, Esc, bấm ra ngoài đều bỏ nháp; Apply mới ghi.

export function useFilterDraft(
  rules: readonly FilterRule[],
  onRulesChange: (rules: FilterRule[]) => void
) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<readonly FilterRule[]>(rules)
  /** Điều kiện vừa thêm: ô đầu của nó nhận focus. */
  const [addedId, setAddedId] = React.useState<number>()

  return {
    open,
    draft,
    addedId,
    onOpenChange: (next: boolean) => {
      if (next) {
        setDraft(rules)
        setAddedId(undefined)
      }
      setOpen(next)
    },
    add: () => {
      const next = addRule(draft)
      setDraft(next)
      setAddedId(next.at(-1)?.id)
    },
    change: (rule: FilterRule) => {
      setDraft(draft.map((r) => (r.id === rule.id ? rule : r)))
    },
    remove: (id: number) => {
      setDraft(draft.filter((r) => r.id !== id))
    },
    /** Ghi các điều kiện đã điền đủ rồi đóng. */
    apply: () => {
      onRulesChange(draft.filter(isComplete))
      setOpen(false)
    },
  }
}
