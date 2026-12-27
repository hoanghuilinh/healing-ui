"use client"

import CircleCheckIcon from "@healing-icons/react/outline/circle-check"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { PropertyField, PropertyFieldValue } from "@/registry/healing/ui/property-field"
import { Tag } from "@/registry/healing/ui/tag"

import spec from "../../../../../scripts/review/property-field.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/property-field.json.
type V = { type: string; state: string }

const status = (
  <Badge type="outline-pill" color="gray" dot>
    Label
  </Badge>
)

function Content({ v }: { v: V }) {
  if (v.state === "placeholder") return <PropertyFieldValue />
  switch (v.type) {
    case "select":
      return <PropertyFieldValue type="select">Value</PropertyFieldValue>
    case "status":
      return <PropertyFieldValue>{status}</PropertyFieldValue>
    case "person":
      return (
        <PropertyFieldValue>
          <Tag avatar={<Avatar size="2xs"><AvatarFallback /></Avatar>}>Label</Tag>
        </PropertyFieldValue>
      )
    case "tags":
      return (
        <PropertyFieldValue>
          <Tag>Label</Tag>
          <Tag>Label</Tag>
        </PropertyFieldValue>
      )
    default:
      return <PropertyFieldValue>Value</PropertyFieldValue>
  }
}

export default function PropertyFieldReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) =>
            v.type === "field" ? (
              <div key={i} className="w-100">
                <PropertyField label="Label" icon={<CircleCheckIcon />}>
                  <PropertyFieldValue>{status}</PropertyFieldValue>
                </PropertyField>
              </div>
            ) : (
              // Ô giá trị đứng riêng cần PropertyField để có nhãn; cột nhãn ẩn khỏi ảnh bằng lề âm và cắt.
              <div key={i} className="w-70 overflow-hidden">
                <PropertyField label="Label" className="-ml-34 w-104">
                  <Content v={v} />
                </PropertyField>
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  )
}
