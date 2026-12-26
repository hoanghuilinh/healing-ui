"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Tag, TagGroup, type TagSize } from "@/registry/healing/ui/tag"

const START = ["Thiết kế", "Nghiên cứu người dùng", "Figma", "Hệ thống thiết kế", "Truy cập", "Prototype"]

/** Bộ lọc đã áp, gỡ được từng thẻ hoặc xoá hết. */
function RemovableTags({ size = "md" }: { size?: TagSize }) {
  const [tags, setTags] = React.useState(START)
  return (
    <div className="flex flex-col items-start gap-lg">
      <TagGroup aria-label="Kỹ năng đã chọn" className="max-w-(--width-md)">
        {tags.map((name) => (
          <Tag key={name} size={size} onRemove={() => setTags(tags.filter((tag) => tag !== name))}>
            {name}
          </Tag>
        ))}
      </TagGroup>
      <Button size="sm" hierarchy="tertiary" onClick={() => setTags(tags.length ? [] : START)}>
        {tags.length ? "Xoá hết" : "Khôi phục"}
      </Button>
    </div>
  )
}

export { RemovableTags }
