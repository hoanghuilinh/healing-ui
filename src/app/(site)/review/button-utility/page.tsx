"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { ButtonUtility, type ButtonUtilityHierarchy, type ButtonUtilitySize } from "@/registry/healing/ui/button-utility"

import spec from "../../../../../scripts/review/button-utility.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/button-utility.json. Icon plus ở cả hai bên (Figma đổi bằng swap).
export default function ButtonUtilityReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <ButtonUtility
              key={i}
              size={v.size as ButtonUtilitySize}
              hierarchy={v.hierarchy as ButtonUtilityHierarchy}
              icon={<PlusIcon />}
              accessibleLabel="Add"
              tooltip={false}
              disabled={v.state === "disabled"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
