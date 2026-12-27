"use client"

import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import { AvatarGroup, AvatarGroupAdd, AvatarGroupCount, type AvatarGroupSize } from "@/registry/healing/ui/avatar-group"

import spec from "../../../../../scripts/review/avatar-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/avatar-group.json.
// Ảnh mẫu khác ảnh Figma: chỉ so khung, cỡ, khoảng chồng, ô +N, nút thêm.
type V = { size: string; add?: boolean; stroke?: boolean }
const IMG = ["/examples/avatar-1.svg", "/examples/avatar-2.svg", "/examples/avatar-3.svg"]

function Faces({ n }: { n: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Avatar key={i}>
          <AvatarImage src={IMG[i % 3]} alt="" />
        </Avatar>
      ))}
    </>
  )
}

export default function AvatarGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as V[]).map((v, i) =>
            r.id.startsWith("compact") ? (
              <AvatarGroup key={i} variant="compact" stroke={v.stroke} size={v.size as AvatarGroupSize} aria-label="Nhóm">
                <Faces n={3} />
                <AvatarGroupCount>+4</AvatarGroupCount>
              </AvatarGroup>
            ) : (
              <AvatarGroup key={i} size={v.size as AvatarGroupSize} aria-label="Nhóm">
                <Faces n={5} />
                <AvatarGroupCount>+5</AvatarGroupCount>
                {v.add ? <AvatarGroupAdd tooltip={false} /> : null}
              </AvatarGroup>
            )
          )}
        </div>
      ))}
    </div>
  )
}
