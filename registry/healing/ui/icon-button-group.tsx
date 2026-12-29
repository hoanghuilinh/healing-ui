"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"
import {
  IconButton,
  type IconButtonProps,
} from "@/registry/healing/ui/icon-button"

// Figma: Icon button group (18970:439). Bảng ánh xạ: docs/mapping/icon-button-group.md.
// Viên bo tròn chứa 1 đến 3 Icon button lg nối liền. Viên mang nền, viền, bóng của hierarchy;
// mục bỏ nền, viền, bóng (như Figma), chỉ tô nền hover, active của hierarchy và vẽ vòng focus riêng.

type IconButtonGroupHierarchy =
  | "secondary"
  | "elevated"
  | "glass"
  | "overlay"
  | "overlay-light"
type IconButtonGroupOrientation = "horizontal" | "vertical"

const GroupContext = React.createContext<{
  hierarchy: IconButtonGroupHierarchy
  orientation: IconButtonGroupOrientation
}>({ hierarchy: "secondary", orientation: "horizontal" })

// Viền nằm trên mục (before:z-10) để nền hover của mục đầu, cuối không che viền viên.
const GROUP: Record<IconButtonGroupHierarchy, string> = {
  secondary:
    "bg-primary shadow-xs-skeuomorphic before:border before:border-primary",
  elevated: "bg-primary shadow-md before:border before:border-secondary",
  glass:
    "bg-alpha-white-80 shadow-lg backdrop-blur-lg before:border before:border-image",
  overlay: cn(
    "bg-overlay-control backdrop-blur-lg before:bg-(image:--gradient-overlay-border) before:p-px",
    RIM_GRADIENT
  ),
  "overlay-light": cn(
    "bg-overlay-control-light backdrop-blur-lg before:bg-(image:--gradient-overlay-border) before:p-px",
    RIM_GRADIENT
  ),
}

// Mục: bỏ nền, viền, bóng, blur của Icon button (Figma override); giữ màu chữ, icon, nền hover, active.
// Mục đang focus nổi lên trên viền viên (z-20) để vòng focus phủ viền, không bị viền đè.
const BARE =
  "bg-transparent shadow-none backdrop-blur-none before:hidden hover:shadow-none active:shadow-none hover:backdrop-blur-none rounded-none focus-visible:z-20"
// Vòng focus của mục: không kèm bóng của nút đơn.
const ITEM_FOCUS: Record<IconButtonGroupHierarchy, string> = {
  secondary: "focus-visible:shadow-focus-ring",
  elevated: "focus-visible:shadow-focus-ring",
  // glass của Icon button dùng shadow arbitrary (focus ring + lg), cn không gộp được: dùng !important.
  glass: "focus-visible:shadow-focus-ring!",
  overlay: "focus-visible:shadow-focus-ring-inverse",
  "overlay-light": "focus-visible:shadow-focus-ring-inverse",
}
// Mục đầu, cuối bo theo viên; mục giữa vuông.
const ITEM_RADIUS: Record<IconButtonGroupOrientation, string> = {
  horizontal: "first:rounded-s-full last:rounded-e-full",
  vertical: "first:rounded-t-full last:rounded-b-full",
}

type IconButtonGroupProps = Omit<React.ComponentProps<"div">, "aria-label"> & {
  /** Nền, viền, bóng của viên và màu icon mục. Mặc định secondary. */
  hierarchy?: IconButtonGroupHierarchy
  /** vertical: cột nút nổi cạnh bản đồ, camera. Mặc định horizontal. */
  orientation?: IconButtonGroupOrientation
  /** Tên của nhóm (bắt buộc), ví dụ "Page actions". */
  "aria-label": string
}

/**
 * Nhóm 1 đến 3 Icon button trong một viên bo tròn. A11y: role="group" có tên; Tab đi qua từng mục.
 */
function IconButtonGroup({
  className,
  hierarchy = "secondary",
  orientation = "horizontal",
  children,
  ...props
}: IconButtonGroupProps) {
  const value = React.useMemo(
    () => ({ hierarchy, orientation }),
    [hierarchy, orientation]
  )
  return (
    <GroupContext.Provider value={value}>
      <div
        role="group"
        data-slot="icon-button-group"
        data-orientation={orientation}
        className={cn(
          "relative isolate inline-flex w-fit rounded-full print:break-inside-avoid",
          RIM,
          "before:z-10",
          orientation === "vertical" && "flex-col",
          GROUP[hierarchy],
          className
        )}
        {...props}
      >
        {children}
      </div>
    </GroupContext.Provider>
  )
}

type IconButtonGroupItemProps = Omit<
  IconButtonProps,
  "size" | "hierarchy" | "tone"
>

/** Một mục của nhóm: Icon button lg; hierarchy lấy từ nhóm. */
function IconButtonGroupItem({ className, ...props }: IconButtonGroupItemProps) {
  const { hierarchy, orientation } = React.useContext(GroupContext)
  // hierarchy của nhóm là hierarchy hợp lệ của IconButton, không có tone.
  const itemProps = { ...props, hierarchy } as IconButtonProps
  return (
    <IconButton
      {...itemProps}
      size="lg"
      data-group-item=""
      className={cn(
        BARE,
        ITEM_FOCUS[hierarchy],
        ITEM_RADIUS[orientation],
        className
      )}
    />
  )
}

export { IconButtonGroup, IconButtonGroupItem }
export type {
  IconButtonGroupProps,
  IconButtonGroupItemProps,
  IconButtonGroupHierarchy,
}
