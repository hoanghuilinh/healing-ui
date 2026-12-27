import { Dot } from "@/registry/healing/ui/dot"

import spec from "../../../../../scripts/review/dot.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/dot.json.
type Row = { id: string; variants: { size: string; color: string }[] }
type DotProps = React.ComponentProps<typeof Dot>

export default function DotReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {(spec.rows as Row[]).map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v, i) => (
            <Dot
              key={i}
              size={v.size as DotProps["size"]}
              color={v.color as DotProps["color"]}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
