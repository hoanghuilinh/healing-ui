"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Tag, TagGroup, type TagSize } from "@/registry/healing/ui/tag"

const START = ["Thiết kế", "Nghiên cứu người dùng", "Figma", "Hệ thống thiết kế", "Truy cập", "Prototype"]

/** Bộ lọc đã áp, gỡ được: xoá xong focus sang thẻ kế tiếp, hết thẻ thì sang nút Xoá hết. */
function RemovableTags({ size = "md" }: { size?: TagSize }) {
  const [tags, setTags] = React.useState(START)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const clearRef = React.useRef<HTMLButtonElement>(null)
  const pending = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (pending.current == null) return
    const i = Math.min(pending.current, tags.length - 1)
    pending.current = null
    if (i >= 0) refs.current[i]?.focus()
    else clearRef.current?.focus()
  }, [tags])

  const remove = (i: number) => {
    pending.current = i
    setTags((t) => t.filter((_, k) => k !== i))
  }

  return (
    <div className="flex flex-col items-start gap-lg">
      <TagGroup aria-label="Kỹ năng đã chọn" className="max-w-(--width-md)">
        {tags.map((t, i) => (
          <Tag
            key={t}
            size={size}
            onRemove={() => remove(i)}
            removeRef={(el) => {
              refs.current[i] = el
            }}
          >
            {t}
          </Tag>
        ))}
      </TagGroup>
      <Button ref={clearRef} size="sm" hierarchy="tertiary" onClick={() => setTags(tags.length ? [] : START)}>
        {tags.length ? "Xoá hết" : "Khôi phục"}
      </Button>
    </div>
  )
}

export { RemovableTags }
