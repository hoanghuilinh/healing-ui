"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/registry/healing/lib/utils"
import { Toggle, ToggleSizeContext, type ToggleProps, type ToggleSize } from "@/registry/healing/ui/toggle"

// Figma: Toggle group (17010:8835). Bảng ánh xạ: docs/mapping/toggle-group.md.
// Các Toggle xếp sát, khe 4 (spacing-xs); size của nhóm truyền xuống mọi Toggle. type single · multiple là prop multiple.

type ToggleGroupProps = Omit<ToggleGroupPrimitive.Props, "className"> & {
  className?: string
  /** xs · sm · md · lg cho mọi Toggle trong nhóm (mặc định xs như Figma). */
  size?: ToggleSize
}

/**
 * Nhóm Toggle liên quan (căn lề, B I U). multiple=false (mặc định): chỉ một nút bật; true: bật nhiều nút.
 * A11y: role group, cần aria-label; mũi tên di chuyển giữa các nút, Tab vào và ra khỏi nhóm một lần.
 */
function ToggleGroup({ className, size = "xs", orientation = "horizontal", ...props }: ToggleGroupProps) {
  return (
    <ToggleSizeContext.Provider value={size}>
      <ToggleGroupPrimitive
        data-slot="toggle-group"
        data-size={size}
        orientation={orientation}
        // Khung hẹp hơn các nút thì xuống dòng, không tràn.
        className={cn(
          "inline-flex max-w-full gap-xs",
          orientation === "vertical" ? "flex-col items-stretch" : "flex-wrap items-center",
          className
        )}
        {...props}
      />
    </ToggleSizeContext.Provider>
  )
}

type ToggleGroupItemProps = ToggleProps & {
  /** Giá trị của nút trong mảng value của nhóm (bắt buộc). */
  value: string
}

/** Một Toggle trong nhóm: cùng prop với Toggle (icon + accessibleLabel hoặc chữ), size lấy theo nhóm. */
function ToggleGroupItem(props: ToggleGroupItemProps) {
  return <Toggle data-slot="toggle-group-item" {...props} />
}

export { ToggleGroup, ToggleGroupItem }
export type { ToggleGroupProps, ToggleGroupItemProps }
