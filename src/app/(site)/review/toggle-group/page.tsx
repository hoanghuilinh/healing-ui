import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextUnderlineIcon from "@healing-icons/react/outline/text-underline"

import type { ToggleSize } from "@/registry/healing/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/registry/healing/ui/toggle-group"

import spec from "../../../../../scripts/review/toggle-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/toggle-group.json.
// Icon, nút bật như mẫu Figma: single bật căn trái; multiple bật B, I.
export default function ToggleGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) =>
            v.type === "single" ? (
              <ToggleGroup key={i} aria-label="Căn lề" size={v.size as ToggleSize} defaultValue={["left"]}>
                <ToggleGroupItem value="left" icon={<TextAlignLeftIcon />} accessibleLabel="Căn trái" tooltip={false} />
                <ToggleGroupItem value="center" icon={<TextAlignCenterIcon />} accessibleLabel="Căn giữa" tooltip={false} />
                <ToggleGroupItem value="right" icon={<TextAlignRightIcon />} accessibleLabel="Căn phải" tooltip={false} />
              </ToggleGroup>
            ) : (
              <ToggleGroup key={i} aria-label="Kiểu chữ" multiple size={v.size as ToggleSize} defaultValue={["b", "i"]}>
                <ToggleGroupItem value="b" icon={<TextBoldIcon />} accessibleLabel="Đậm" tooltip={false} />
                <ToggleGroupItem value="i" icon={<TextItalicIcon />} accessibleLabel="Nghiêng" tooltip={false} />
                <ToggleGroupItem value="u" icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân" tooltip={false} />
              </ToggleGroup>
            ),
          )}
        </div>
      ))}
    </div>
  )
}
