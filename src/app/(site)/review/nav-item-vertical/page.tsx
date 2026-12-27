"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { SidebarRailButton } from "@/registry/healing/ui/sidebar"

import spec from "../../../../../scripts/review/nav-item-vertical.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/nav-item-vertical.json.
// Figma full-active rộng 99 (nhãn 83 cố định), icon-active rộng 74; nền hàng theo surface.
export default function NavItemVerticalReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <SidebarRailButton
              key={v.state}
              variant={v.style === "icon-active" ? "icon" : "full"}
              isActive={v.current === "true"}
              icon={<PlusIcon />}
              className={v.style === "icon-active" ? "w-18.5" : "w-24.75"}
            >
              Label
            </SidebarRailButton>
          ))}
        </div>
      ))}
    </div>
  )
}
