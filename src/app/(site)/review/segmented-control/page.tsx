import {
  SegmentedControl,
  SegmentedControlItem,
  type SegmentedControlSize,
  type SegmentedControlType,
} from "@/registry/healing/ui/segmented-control"

import spec from "../../../../../scripts/review/segmented-control.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/segmented-control.json.
// Figma rộng 250, 3 mục "Label", mục đầu chọn; code chia đều bằng w-[250px].
export default function SegmentedControlReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <SegmentedControl
              key={i}
              size={v.size as SegmentedControlSize}
              type={v.type as SegmentedControlType}
              defaultValue="a"
              aria-label={`Segmented ${v.type} ${v.size}`}
              className="w-[250px]"
            >
              <SegmentedControlItem value="a">Label</SegmentedControlItem>
              <SegmentedControlItem value="b">Label</SegmentedControlItem>
              <SegmentedControlItem value="c">Label</SegmentedControlItem>
            </SegmentedControl>
          ))}
        </div>
      ))}
    </div>
  )
}
