"use client"

import CopyIcon from "@healing-icons/react/outline/copy"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { DescriptionList, DescriptionListItem, type DescriptionListLayout, type DescriptionListSize } from "@/registry/healing/ui/description-list"

import spec from "../../../../../scripts/review/description-list-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/description-list-item.json.
// Mỗi mục một danh sách riêng rộng 480 (Figma tắt showDivider). Nút hành động: Button utility tertiary 4xs (sm), 3xs (md), icon copy như Figma.
export default function DescriptionListItemReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-4xl bg-primary p-4xl">
          {r.variants.map((v, i) => (
            <DescriptionList
              key={i}
              className="w-120"
              layout={v.layout as DescriptionListLayout}
              size={v.size as DescriptionListSize}
            >
              <DescriptionListItem
                label="Label"
                emphasis={v.emphasis === "true"}
                action={
                  "showAction" in r.props ? (
                    <ButtonUtility size={v.size === "sm" ? "4xs" : "3xs"} hierarchy="tertiary" icon={<CopyIcon />} accessibleLabel="Copy" />
                  ) : undefined
                }
              >
                Value
              </DescriptionListItem>
            </DescriptionList>
          ))}
        </div>
      ))}
    </div>
  )
}
