"use client"

import { RequirementItem, RequirementList } from "@/registry/healing/ui/requirement-list"

import spec from "../../../../../scripts/review/requirement-list.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/requirement-list.json. Rộng 320 như Figma.
export default function RequirementListReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          <RequirementList size={r.id as "sm" | "md"} className="w-80">
            <RequirementItem status="pending">Requirement text</RequirementItem>
            <RequirementItem status="met">Requirement text</RequirementItem>
            <RequirementItem status="failed">Requirement text</RequirementItem>
          </RequirementList>
        </div>
      ))}
    </div>
  )
}
