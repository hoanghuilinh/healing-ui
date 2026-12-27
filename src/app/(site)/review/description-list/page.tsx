import { DescriptionList, DescriptionListItem, type DescriptionListLayout, type DescriptionListSize } from "@/registry/healing/ui/description-list"

import spec from "../../../../../scripts/review/description-list.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/description-list.json.
// Mỗi biến thể Figma rộng 480, 4 mục "Label", "Value"; chữ tiếng Anh như Figma.
export default function DescriptionListReview() {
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
              {[0, 1, 2, 3].map((k) => (
                <DescriptionListItem key={k} label="Label">
                  Value
                </DescriptionListItem>
              ))}
            </DescriptionList>
          ))}
        </div>
      ))}
    </div>
  )
}
