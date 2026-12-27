import { Skeleton, type SkeletonShape, type SkeletonSize } from "@/registry/healing/ui/skeleton"

import spec from "../../../../../scripts/review/skeleton.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/skeleton.json.
// Tắt nhấp nháy để ảnh chụp đứng yên (Figma vẽ ở độ đậm đầy đủ).
export default function SkeletonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl [&_*]:animate-none!">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Skeleton key={i} shape={v.shape as SkeletonShape} size={v.size as SkeletonSize} />
          ))}
        </div>
      ))}
    </div>
  )
}
