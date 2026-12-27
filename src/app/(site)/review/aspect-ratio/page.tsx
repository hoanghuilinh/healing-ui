import { AspectRatio } from "@/registry/healing/ui/aspect-ratio"

import spec from "../../../../../scripts/review/aspect-ratio.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/aspect-ratio.json.
// Figma: khung cao 100 (dọc 2x3 cao 150), ảnh mẫu. Khung tạm Figma thay ảnh bằng nền trắng để chỉ so khung, bo góc, viền ảnh.
const RATIO: Record<string, [number, number]> = {
  "anamorphic-2.39x1": [2.39, 239],
  "univisium-2x1": [2, 200],
  "widescreen-16x9": [16 / 9, 178],
  "landscape-3x2": [3 / 2, 150],
  "portrait-2x3": [2 / 3, 100],
  "square-1x1": [1, 100],
}

export default function AspectRatioReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-2xl bg-primary p-2xl">
          {r.variants.map((v) => {
            const [ratio, width] = RATIO[v.ratio]
            return (
              <div key={v.ratio} style={{ width }}>
                <AspectRatio ratio={ratio} className="bg-primary" />
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
