"use client"

import LinkIcon from "@healing-icons/react/outline/link"
import TextAlignCenter2Icon from "@healing-icons/react/outline/text-align-center-2"
import TextAlignLeft2Icon from "@healing-icons/react/outline/text-align-left-2"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextUnderlineIcon from "@healing-icons/react/fill/text-underline"

import { Toolbar, ToolbarButton } from "@/registry/healing/ui/toolbar"

import spec from "../../../../../scripts/review/toolbar.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/toolbar.json.
// Rich text editor floating toolbar type=simple: In đậm bật, các nút còn lại như Figma.
export default function ToolbarReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          <Toolbar variant="floating" aria-label="Định dạng">
            <ToolbarButton icon={<TextBoldIcon />} accessibleLabel="In đậm" tooltip={false} defaultPressed />
            <ToolbarButton icon={<TextItalicIcon />} accessibleLabel="In nghiêng" tooltip={false} defaultPressed={false} />
            <ToolbarButton icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân" tooltip={false} defaultPressed={false} />
            <ToolbarButton icon={<TextAlignLeft2Icon />} accessibleLabel="Canh trái" tooltip={false} />
            <ToolbarButton icon={<TextAlignCenter2Icon />} accessibleLabel="Canh giữa" tooltip={false} />
            <ToolbarButton icon={<LinkIcon />} accessibleLabel="Liên kết" tooltip={false} />
          </Toolbar>
        </div>
      ))}
    </div>
  )
}
