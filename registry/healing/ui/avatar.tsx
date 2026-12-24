"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cva } from "class-variance-authority"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Avatar theo Figma 14237:8818 (docs/mapping/avatar.md).
// Ba set status (bottom, top, icon) gộp thành AvatarBadge như shadcn; Avatar empty icon là AvatarFallback
// không có chữ; Avatar profile photo là size 4xl, 5xl, 6xl.
// Số đo theo size đặt bằng biến CSS trên gốc để phần con dùng chung:
// --avatar-radius (bo góc lớp nền), --avatar-inset (khoảng viền ngoài, shape rounded), --avatar-status (khung status Figma).

type AvatarSize = "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl"
type AvatarShape = "circle" | "rounded"
type AvatarColor = "gray" | "brand" | "sky" | "blue" | "indigo" | "purple" | "pink" | "orange"

type AvatarContextValue = { size: AvatarSize; shape: AvatarShape; color: AvatarColor }
const AvatarContext = React.createContext<AvatarContextValue>({ size: "md", shape: "circle", color: "gray" })
// AvatarGroup (avatar-group.tsx) đặt cỡ chung cho mọi Avatar bên trong; prop size của Avatar vẫn thắng.
const AvatarGroupContext = React.createContext<{ size: AvatarSize } | null>(null)

const avatarVariants = cva(
  "group/avatar relative inline-flex shrink-0 select-none align-middle after:pointer-events-none after:absolute after:inset-(--avatar-inset) after:rounded-(--avatar-radius) after:inset-ring-(--color-border-image) after:content-['']",
  {
    variants: {
      // Khung 16 đến 160 px. Chữ initials theo text style Figma; status theo khung status Figma.
      size: {
        "2xs": "size-4 text-xs [--avatar-status:8px] after:inset-ring-[0.5px]",
        xs: "size-5 text-xs [--avatar-status:10px] after:inset-ring-[0.5px]",
        sm: "size-6 text-xs [--avatar-status:12px] after:inset-ring-[0.5px]",
        md: "size-8 text-sm [--avatar-status:16px] after:inset-ring-[0.5px]",
        lg: "size-10 text-md [--avatar-status:18px] after:inset-ring-[0.5px]",
        xl: "size-12 text-lg [--avatar-status:20px] after:inset-ring-[0.5px]",
        "2xl": "size-14 text-lg [--avatar-status:24px] after:inset-ring-[0.5px]",
        "3xl": "size-16 text-display-xs [--avatar-status:28px] after:inset-ring-[0.5px]",
        "4xl": "size-18 text-display-xs [--avatar-status:32px] after:inset-ring-[0.5px]",
        "5xl": "size-24 text-display-sm [--avatar-status:38.4px] after:inset-ring-[0.75px]",
        "6xl": "size-40 text-display-lg [--avatar-status:64px] after:inset-ring-[0.75px]",
      },
      shape: {
        circle: "rounded-full [--avatar-inset:0px] [--avatar-radius:9999px]",
        // rounded: lớp ngoài nền bg-primary viền border-secondary_alt, lớp nền lùi vào --avatar-inset, có bóng.
        rounded:
          "rounded-[calc(var(--avatar-radius)+var(--avatar-inset))] bg-primary p-(--avatar-inset) inset-ring-(--color-border-secondary-alt) after:shadow-xs",
      },
    },
    compoundVariants: [
      { shape: "rounded", size: "2xs", className: "[--avatar-radius:4px] [--avatar-inset:1px] inset-ring-[0.5px]" },
      { shape: "rounded", size: "xs", className: "[--avatar-radius:5px] [--avatar-inset:1px] inset-ring-[0.5px]" },
      { shape: "rounded", size: "sm", className: "[--avatar-radius:6px] [--avatar-inset:1px] inset-ring-[0.5px]" },
      { shape: "rounded", size: "md", className: "[--avatar-radius:8px] [--avatar-inset:1px] inset-ring-[0.5px]" },
      { shape: "rounded", size: "lg", className: "[--avatar-radius:10px] [--avatar-inset:1px] inset-ring-[0.75px]" },
      { shape: "rounded", size: "xl", className: "[--avatar-radius:12px] [--avatar-inset:1.5px] inset-ring-[0.75px]" },
      { shape: "rounded", size: "2xl", className: "[--avatar-radius:14px] [--avatar-inset:2px] inset-ring-1" },
      { shape: "rounded", size: "3xl", className: "[--avatar-radius:16px] [--avatar-inset:2px] inset-ring-1" },
      { shape: "rounded", size: "4xl", className: "[--avatar-radius:18px] [--avatar-inset:3px] inset-ring-1" },
      { shape: "rounded", size: "5xl", className: "[--avatar-radius:24px] [--avatar-inset:4px] inset-ring-1 after:shadow-xl" },
      { shape: "rounded", size: "6xl", className: "[--avatar-radius:40px] [--avatar-inset:6px] inset-ring-1 after:shadow-2xl" },
    ],
    defaultVariants: { size: "md", shape: "circle" },
  }
)

// Nền và chữ initials: utility 200 và 800; gray dùng neutral 200 và 700 như Figma.
const FALLBACK_COLOR: Record<AvatarColor, string> = {
  gray: "bg-utility-neutral-200 text-utility-neutral-700",
  brand: "bg-utility-brand-200 text-utility-brand-800",
  sky: "bg-utility-sky-200 text-utility-sky-800",
  blue: "bg-utility-blue-200 text-utility-blue-800",
  indigo: "bg-utility-indigo-200 text-utility-indigo-800",
  purple: "bg-utility-purple-200 text-utility-purple-800",
  pink: "bg-utility-pink-200 text-utility-pink-800",
  orange: "bg-utility-orange-200 text-utility-orange-800",
}

type AvatarProps = AvatarPrimitive.Root.Props & {
  /** 2xs 16 px đến 6xl 160 px. Mặc định md (32 px), hoặc cỡ của AvatarGroup bao ngoài. */
  size?: AvatarSize
  /** circle (tròn) hoặc rounded (vuông bo góc, có viền ngoài). */
  shape?: AvatarShape
  /** Màu nền của AvatarFallback. Mặc định gray. */
  color?: AvatarColor
}

function Avatar({ className, size: sizeProp, shape = "circle", color = "gray", ...props }: AvatarProps) {
  const group = React.useContext(AvatarGroupContext)
  const size = sizeProp ?? group?.size ?? "md"
  const value = React.useMemo(() => ({ size, shape, color }), [size, shape, color])
  return (
    <AvatarContext.Provider value={value}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-size={size}
        data-shape={shape}
        className={cn(avatarVariants({ size, shape }), className)}
        {...props}
      />
    </AvatarContext.Provider>
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full rounded-(--avatar-radius) object-cover", className)}
      {...props}
    />
  )
}

/** Hình người giữ chỗ (Avatar empty icon, avatar-placeholder): vẽ lại hai Ellipse của Figma, màu fg-tertiary. */
function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-full fill-current text-fg-tertiary">
      <circle cx="20" cy="16" r="8" />
      <ellipse cx="20" cy="43" rx="16" ry="16" />
    </svg>
  )
}

function AvatarFallback({ className, children, ...props }: AvatarPrimitive.Fallback.Props) {
  const { color, size } = React.useContext(AvatarContext)
  const empty = children == null || children === ""
  // Khung 16 px chỉ vừa một chữ, như Figma.
  const initials = size === "2xs" && typeof children === "string" ? [...children.normalize()][0] : children
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center overflow-hidden rounded-(--avatar-radius) font-medium forced-edge",
        FALLBACK_COLOR[empty ? "gray" : color],
        className
      )}
      {...props}
    >
      {empty ? <AvatarPlaceholder /> : initials}
    </AvatarPrimitive.Fallback>
  )
}

type AvatarStatus = "online" | "offline" | "busy" | "away" | "notification"
type AvatarBadgeColor = "blue" | "violet" | "green" | "gray" | "red"

const BADGE_COLOR: Record<AvatarBadgeColor, string> = {
  blue: "bg-utility-blue-500",
  violet: "bg-utility-violet-500",
  green: "bg-success-solid",
  gray: "bg-utility-neutral-500",
  red: "bg-utility-red-500",
}

// Chấm status theo Figma (khung status 32): vòng bg-primary 20, chấm 12 (notification: vòng 16, chấm 12).
const STATUS_DOT: Record<AvatarStatus, string> = {
  online: "bg-fg-success-secondary",
  offline: "bg-primary inset-ring-[calc(var(--avatar-status)*2/32)] inset-ring-utility-neutral-500",
  busy: "bg-fg-error-secondary",
  away: "bg-fg-warning-secondary",
  notification: "bg-utility-red-500 forced-colors:bg-[CanvasText]",
}

/** Tên đọc của chấm trạng thái. */
const LABELS: Record<AvatarStatus, string> = {
  online: "Online",
  offline: "Offline",
  busy: "Busy",
  away: "Away",
  notification: "New notification",
}

type AvatarBadgeProps = React.ComponentProps<"span"> & {
  /** Chấm trạng thái. Bỏ trống thì badge chứa icon (children), ví dụ verified, pin. */
  status?: AvatarStatus
  /** Góc đặt badge: bottom (mặc định, như shadcn) hoặc top. */
  position?: "top" | "bottom"
  /** Màu nền badge icon (status top của Figma). Mặc định blue (verified). */
  color?: AvatarBadgeColor
  /**
   * Tên đọc cho trình đọc màn hình. Có label thì badge là role="img"; không có thì ẩn khỏi trình đọc.
   * Với status, mặc định là tên trạng thái ("Online", "Busy"); truyền "" để ẩn.
   */
  label?: string
}

function AvatarBadge({ className, status, position = "bottom", color = "blue", label, children, ...props }: AvatarBadgeProps) {
  const { shape } = React.useContext(AvatarContext)
  const labels = useLabels("avatar", LABELS)
  const name = label ?? (status ? labels[status] : undefined)
  const a11y = name ? { role: "img", "aria-label": name } : { "aria-hidden": true as const }
  const isDot = status !== undefined
  return (
    <span
      data-slot="avatar-badge"
      data-position={position}
      data-status={status}
      {...a11y}
      className={cn(
        "absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary",
        // Tâm badge: bottom nằm trên đường chéo 45 độ của hình tròn (85.36%), rounded lùi về góc; top như Figma.
        position === "top"
          ? "top-[17.2%] left-[82.8%]"
          : shape === "circle"
            ? "top-[85.36%] left-[85.36%]"
            : "top-[calc(100%-var(--avatar-status)*0.28)] left-[calc(100%-var(--avatar-status)*0.28)]",
        isDot
          ? status === "notification"
            ? "size-[calc(var(--avatar-status)*16/32)] p-[calc(var(--avatar-status)*2/32)]"
            : "size-[calc(var(--avatar-status)*20/32)] p-[calc(var(--avatar-status)*4/32)]"
          : "size-[calc(var(--avatar-status)*28/32)] p-[calc(var(--avatar-status)*2/32)]",
        className
      )}
      {...props}
    >
      {isDot ? (
        <span
          className={cn(
            "relative block size-full overflow-hidden rounded-full",
            STATUS_DOT[status],
            // busy: vạch trắng 6x2 trên chấm 12; away: khuyết hình trăng (hình tròn 8 nền bg-primary ở góc trên trái).
            status === "busy" &&
              "after:absolute after:top-[41.67%] after:left-1/4 after:h-[16.67%] after:w-1/2 after:rounded-full after:bg-fg-white after:content-[''] forced-colors:after:bg-[Canvas]!",
            status === "away" &&
              "after:absolute after:-top-[16.67%] after:-left-[16.67%] after:size-2/3 after:rounded-full after:bg-primary after:content-['']"
          )}
        />
      ) : (
        <span
          className={cn(
            "flex size-full forced-edge items-center justify-center rounded-full text-fg-white [&_svg]:size-[calc(var(--avatar-status)*16/32)]",
            BADGE_COLOR[color]
          )}
        >
          {children}
        </span>
      )}
    </span>
  )
}

export { AvatarGroupContext, Avatar, AvatarImage, AvatarFallback, AvatarBadge, avatarVariants }
export type { AvatarProps, AvatarBadgeProps, AvatarSize, AvatarShape, AvatarColor, AvatarStatus, AvatarBadgeColor }
