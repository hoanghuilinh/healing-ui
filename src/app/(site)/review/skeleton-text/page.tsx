import { SkeletonText, type SkeletonTextSize } from "@/registry/healing/ui/skeleton"

import spec from "../../../../../scripts/review/skeleton-text.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/skeleton-text.json.
// Figma rộng 320; tắt nhấp nháy để ảnh chụp đứng yên.
export default function SkeletonTextReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl [&_*]:animate-none!">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <SkeletonText key={i} lines={Number(v.lines)} size={v.size as SkeletonTextSize} className="w-80" />
          ))}
        </div>
      ))}
    </div>
  )
}
