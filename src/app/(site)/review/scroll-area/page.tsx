import { ScrollArea, type ScrollAreaSize, type ScrollAreaVariant } from "@/registry/healing/ui/scroll-area"

import spec from "../../../../../scripts/review/scroll-area.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/scroll-area.json.
// Figma chỉ vẽ rãnh cao 400 (rộng 12, 16, 20), thanh kéo dài 80 ở đầu rãnh. Code: vùng cuộn rộng bằng rãnh,
// nội dung dài 1920 để thanh kéo ra 80 (rãnh trừ đệm 8 hai đầu còn 384; 384 × 400 / 1920 = 80).
const WIDTH: Record<ScrollAreaSize, string> = { sm: "w-3", md: "w-4", lg: "w-5" }

export default function ScrollAreaReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <ScrollArea
              key={i}
              size={v.size as ScrollAreaSize}
              variant={v.style as ScrollAreaVariant}
              aria-label={`Scroll ${v.size}`}
              className={`h-100 ${WIDTH[v.size as ScrollAreaSize]}`}
            >
              <div className="h-480" />
            </ScrollArea>
          ))}
        </div>
      ))}
    </div>
  )
}
