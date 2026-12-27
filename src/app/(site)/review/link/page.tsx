import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { Link } from "@/registry/healing/ui/link"

import spec from "../../../../../scripts/review/link.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/link.json.
// Chữ "Link" như instance mặc định; props.showIconTrailing hiện chevron-right như Figma.
type Variant = { size: string; hierarchy: string; state: string }

export default function LinkReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => (
            <Link
              key={i}
              href={`#${r.id}`}
              size={v.size as "xs" | "sm" | "md"}
              hierarchy={v.hierarchy as "color" | "gray" | "white"}
              disabled={v.state === "disabled"}
              iconTrailing={(r as { props?: { showIconTrailing?: boolean } }).props?.showIconTrailing ? <ChevronRightIcon /> : undefined}
            >
              Link
            </Link>
          ))}
        </div>
      ))}
    </div>
  )
}
