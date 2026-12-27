import { SkipLink } from "@/registry/healing/ui/skip-link"

import spec from "../../../../../scripts/review/skip-link.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/skip-link.json.
// focus:static để liên kết hiện tại chỗ (trên trang thật là fixed góc trên trái).
export default function SkipLinkReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((_, i) => (
            <SkipLink key={i} href={`#${r.id}`} className="focus:static">
              Skip to main content
            </SkipLink>
          ))}
        </div>
      ))}
    </div>
  )
}
