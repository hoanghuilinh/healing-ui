"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { MenuHeader } from "@/registry/healing/ui/menu"

import spec from "../../../../../scripts/review/menu-header.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/menu-header.json.
// MenuHeader đặt -mt-sm, mb-sm để sát mép menu; ở đây bỏ hai lề đó để so riêng phần đầu (rộng 240 như Figma).
// subheading là MenuLabel, đã so cùng Menu (Stable).
export default function MenuHeaderReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          <div className="w-60">
            {r.id === "header" ? <MenuHeader className="m-0" title="Title" description="Description" /> : null}
            {r.id === "avatar-group" ? (
              <MenuHeader
                className="m-0"
                avatar={
                  <Avatar size="lg">
                    <AvatarImage src="/examples/avatar-1.svg" alt="" />
                    <AvatarFallback>N</AvatarFallback>
                  </Avatar>
                }
                title="Name"
                description="Description"
              />
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )
}

