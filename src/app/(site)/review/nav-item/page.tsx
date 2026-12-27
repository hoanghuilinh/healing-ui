"use client"

import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import PlusIcon from "@healing-icons/react/outline/plus"

import { SidebarMenuBadge, SidebarMenuButton, SidebarProvider } from "@/registry/healing/ui/sidebar"

import spec from "../../../../../scripts/review/nav-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/nav-item.json.
// Mỗi mục rộng 272 như Figma; chỉ icon dựng trong khung group/sidebar data-collapsed như thanh thu gọn.
export default function NavItemReview() {
  return (
    <SidebarProvider className="min-h-0 flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const iconOnly = v.iconOnly === "true"
            const button = (
              <SidebarMenuButton
                size={v.size as "sm" | "md"}
                isActive={v.current === "true"}
                disabled={v.state === "disabled"}
                render={<button type="button" />}
              >
                <PlusIcon />
                <span>{r.props.label}</span>
                {r.props.showBadge && <SidebarMenuBadge>10</SidebarMenuBadge>}
                {r.props.showIconTrailing && <ChevronDownIcon className="size-4!" />}
              </SidebarMenuButton>
            )
            return iconOnly ? (
              <div key={i} data-collapsed="" className="group/sidebar">
                {button}
              </div>
            ) : (
              <div key={i} className="w-[272px]">
                {button}
              </div>
            )
          })}
        </div>
      ))}
    </SidebarProvider>
  )
}
