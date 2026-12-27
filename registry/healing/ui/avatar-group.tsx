"use client"

import * as React from "react"
import PlusIcon from "@healing-icons/react/outline/plus"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback, AvatarGroupContext } from "@/registry/healing/ui/avatar"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Avatar group theo Figma 18277:57803 và Compact avatar group 14237:11729 (docs/mapping/avatar-group.md).
// Hai set gộp thành một component: variant default (chồng, ô +N
// là avatar chữ, nút thêm) và compact (khung pill, số đếm là chữ). size đặt theo cỡ Avatar bên trong
// (sm 24, md 32, lg 40) cho cả hai variant; Figma Avatar group gọi là xs, sm, md.
// Như shadcn: div role="group" có aria-label, phần con đặt thẳng theo thứ tự (avatar, số đếm, nút thêm).

const LABELS = { add: "Add people" }

type AvatarGroupSize = "sm" | "md" | "lg"
type AvatarGroupVariant = "default" | "compact"

type AvatarGroupContextValue = { size: AvatarGroupSize; variant: AvatarGroupVariant }
const GroupContext = React.createContext<AvatarGroupContextValue>({ size: "md", variant: "default" })

// Chồng lên nhau: default -4, -8, -12 px theo size; compact -2 px. Viền trắng 1.5 px ngoài mỗi avatar (Figma border-white).
// Chọn theo data-slot vì phần con có thể đến từ server component (React không giữ được kiểu phần tử để tách).
const OVERLAP: Record<AvatarGroupVariant, Record<AvatarGroupSize, string>> = {
  default: {
    sm: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-xs",
    md: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-md",
    lg: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-xl",
  },
  compact: {
    sm: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-xxs",
    md: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-xxs",
    lg: "[&>[data-slot=avatar]+[data-slot=avatar]]:-ms-xxs",
  },
}

// Compact: khung pill p 2, lề phải 8, 10, 12; số đếm cách avatar 6, 8, 10.
const COMPACT_FRAME: Record<AvatarGroupSize, string> = { sm: "pe-md", md: "pe-lg", lg: "pe-xl" }
const COMPACT_COUNT: Record<AvatarGroupSize, string> = { sm: "ms-sm text-xs", md: "ms-md text-sm", lg: "ms-lg text-md" }

type AvatarGroupProps = React.ComponentProps<"div"> & {
  /** Cỡ Avatar bên trong: sm 24, md 32, lg 40 px. Mặc định md. */
  size?: AvatarGroupSize
  /** default: chồng, ô +N tròn, có thể thêm nút thêm người. compact: khung pill nền trắng, số đếm là chữ. */
  variant?: AvatarGroupVariant
  /** Chỉ cho compact: viền border-secondary quanh khung (Figma style=stroke). */
  stroke?: boolean
}

function AvatarGroup({ className, size = "md", variant = "default", stroke = false, ...props }: AvatarGroupProps) {
  const value = React.useMemo(() => ({ size, variant }), [size, variant])
  const avatarSize = React.useMemo(() => ({ size }), [size])
  return (
    <GroupContext.Provider value={value}>
      <AvatarGroupContext.Provider value={avatarSize}>
        <div
          role="group"
          data-slot="avatar-group"
          data-size={size}
          data-variant={variant}
          className={cn(
            "inline-flex items-center",
            OVERLAP[variant][size],
            "[&>[data-slot=avatar]]:ring-[1.5px] [&>[data-slot=avatar]]:ring-(--color-border-white)",
            variant === "compact" && ["rounded-full bg-primary py-xxs ps-xxs shadow-xs", COMPACT_FRAME[size]],
            variant === "compact" && stroke && "ring-1 ring-(--color-border-secondary)",
            className
          )}
          {...props}
        />
      </AvatarGroupContext.Provider>
    </GroupContext.Provider>
  )
}

type AvatarGroupCountProps = React.ComponentProps<"span"> & {
  /** Tên đọc cho trình đọc màn hình, ví dụ "và 5 người khác". Bỏ trống thì đọc chữ hiển thị. */
  label?: string
}

function AvatarGroupCount({ className, label, children, ...props }: AvatarGroupCountProps) {
  const { size, variant } = React.useContext(GroupContext)
  const content = label ? (
    <>
      <span aria-hidden="true">{asWritten(children)}</span>
      <span className="sr-only">{label}</span>
    </>
  ) : (
    asWritten(children)
  )
  if (variant === "compact") {
    return (
      <span
        data-slot="avatar-group-count"
        className={cn("font-medium whitespace-nowrap text-tertiary", COMPACT_COUNT[size], className)}
        {...props}
      >
        {content}
      </span>
    )
  }
  // Default: ô tròn như Avatar chữ màu gray (Figma: Avatar initials "+5").
  return (
    <Avatar color="gray">
      <AvatarFallback data-slot="avatar-group-count" className={className} {...props}>
        {content}
      </AvatarFallback>
    </Avatar>
  )
}

const ADD_SIZE: Record<AvatarGroupSize, string> = {
  sm: "size-6 [&_svg]:size-4",
  md: "size-8 [&_svg]:size-4",
  lg: "size-10 [&_svg]:size-5",
}

type AvatarGroupAddProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Tên của nút (chỉ có icon). Mặc định "Add people". */
  accessibleLabel?: string
  /** Tooltip hiện accessibleLabel khi rê chuột, focus (mặc định true). false: tắt. */
  tooltip?: boolean
}

function AvatarGroupAdd({
  className,
  accessibleLabel,
  tooltip = true,
  type = "button",
  ...props
}: AvatarGroupAddProps) {
  const { size } = React.useContext(GroupContext)
  const labels = useLabels("avatar-group", LABELS)
  const name = accessibleLabel ?? labels.add
  const button = (
    <ButtonRoot
      data-slot="avatar-group-add"
      type={type}
      aria-label={name}
      className={cn(
        "ms-md inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-dashed border-primary bg-primary text-fg-quaternary outline-none transition-colors",
        "hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-primary data-disabled:hover:text-fg-quaternary",
        ADD_SIZE[size],
        className
      )}
      {...props}
    >
      <PlusIcon aria-hidden="true" />
    </ButtonRoot>
  )
  if (!tooltip) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  )
}

export { AvatarGroup, AvatarGroupCount, AvatarGroupAdd }
export type { AvatarGroupProps, AvatarGroupCountProps, AvatarGroupAddProps, AvatarGroupSize, AvatarGroupVariant }
