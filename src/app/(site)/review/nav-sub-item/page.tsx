"use client"

import { SidebarMenuSubButton } from "@/registry/healing/ui/sidebar"

import spec from "../../../../../scripts/review/nav-sub-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/nav-sub-item.json. Mỗi mục rộng 272.
export default function NavSubItemReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-[272px]">
              <SidebarMenuSubButton
                size={v.size as "sm" | "md"}
                isActive={v.current === "true"}
                href="#"
                aria-disabled={v.state === "disabled" || undefined}
              >
                <span>{r.props.label}</span>
              </SidebarMenuSubButton>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
