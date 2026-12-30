"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cva } from "class-variance-authority"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Avatar theo Figma 14237:8818 (docs/mapping/avatar.md).
// Ba set status (bottom, top, icon) gộp thành AvatarBadge như shadcn; Avatar empty icon là AvatarFallback
// không có chữ (placeholder person, company, image); Avatar profile photo là size 4xl, 5xl, 6xl kèm ring.
// Số đo theo size đặt bằng biến CSS trên gốc để phần con dùng chung:
// --avatar-radius (bo góc lớp nền), --avatar-inset (khoảng viền ngoài, shape rounded), --avatar-status (khung status Figma).

type AvatarSize = "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl"
type AvatarShape = "circle" | "rounded"
type AvatarColor = "gray" | "brand" | "sky" | "blue" | "indigo" | "purple" | "pink" | "orange"

type AvatarContextValue = { size: AvatarSize; shape: AvatarShape; color: AvatarColor }
const AvatarContext = React.createContext<AvatarContextValue>({ size: "md", shape: "circle", color: "gray" })
// AvatarGroup (avatar-group.tsx) đặt cỡ chung cho mọi Avatar bên trong; prop size của Avatar vẫn thắng.
const AvatarGroupContext = React.createContext<{ size: AvatarSize } | null>(null)

const variants = cva(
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
      ring: { true: "", false: "" },
    },
    compoundVariants: [
      // ring: vành bg-primary viền ngoài 1, ảnh lùi vào như shape rounded; dấu xác minh nhỏ hơn (31.5 trên 160).
      {
        shape: "circle",
        ring: true,
        className: "bg-primary p-(--avatar-inset) ring-1 ring-(--color-border-secondary-alt) [--avatar-inset:2px]",
      },
      { shape: "circle", ring: true, size: "4xl", className: "[--avatar-inset:3px] [--avatar-status:27px]" },
      { shape: "circle", ring: true, size: "5xl", className: "[--avatar-inset:4px] [--avatar-status:33px] after:shadow-xl" },
      { shape: "circle", ring: true, size: "6xl", className: "[--avatar-inset:6px] [--avatar-status:44px] after:shadow-2xl" },
      // Tương phản cao: viền ngoài đã là khung, lớp trong cách đó 1 đến 3 px mà kẻ thêm thì thành nét đôi.
      // Từ 5xl lớp trong lùi xa hơn nên giữ cả hai, như khung có vành.
      {
        shape: "rounded",
        size: ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"],
        className: "forced-colors:after:[--forced-edge:0px]!",
      },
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
    defaultVariants: { size: "md", shape: "circle", ring: false },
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

/** Class của avatar, đã gộp bằng cn: số đo của ring thắng số đo theo cỡ. */
const avatarVariants = (props?: Parameters<typeof variants>[0]) => cn(variants(props))

type AvatarProps = AvatarPrimitive.Root.Props & {
  /** 2xs 16 px đến 6xl 160 px. Mặc định md (32 px), hoặc cỡ của AvatarGroup bao ngoài. */
  size?: AvatarSize
  /** circle (tròn) hoặc rounded (vuông bo góc, có viền ngoài). */
  shape?: AvatarShape
  /** Màu nền của AvatarFallback. Mặc định gray. */
  color?: AvatarColor
  /** Vành nền trang quanh ảnh tròn, cho ảnh hồ sơ và ảnh nằm trên ảnh bìa (Figma Avatar profile photo). shape rounded luôn có. */
  ring?: boolean
}

function Avatar({
  className,
  size: sizeProp,
  shape = "circle",
  color = "gray",
  ring = false,
  ...props
}: AvatarProps) {
  const group = React.useContext(AvatarGroupContext)
  const size = sizeProp ?? group?.size ?? "md"
  const value = React.useMemo(() => ({ size, shape, color }), [size, shape, color])
  return (
    <AvatarContext.Provider value={value}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-size={size}
        data-shape={shape}
        className={cn(avatarVariants({ size, shape, ring }), className)}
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

type AvatarPlaceholder = "person" | "company" | "image"

/** Ô cửa sổ 4x4 bo 0.5 của hình công ty. */
const pane = (x: number, y: number) =>
  `M${x + 0.5} ${y}h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Z`

/** Hai toà nhà cắt ở đáy khung, cửa sổ là lỗ (evenodd) nên nền màu nào cũng đúng. */
const COMPANY_PATH = [
  "M5 40V17.79a2 2 0 0 1 2-2h8V10a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v30Z",
  ...[20, 27, 34].map((y) => pane(9, y)),
  ...[12.21, 19.21, 26.21, 33.21].flatMap((y) => [pane(19, y), pane(26, y)]),
].join("")

/** Hình giữ chỗ trong khung 40 của Figma (Avatar empty icon), màu fg-tertiary. */
const PLACEHOLDER: Record<AvatarPlaceholder, React.ReactNode> = {
  person: (
    <>
      <circle cx="20" cy="16" r="8" />
      <ellipse cx="20" cy="43" rx="16" ry="16" />
    </>
  ),
  company: <path fillRule="evenodd" d={COMPANY_PATH} />,
  image: (
    <>
      <path
        fillRule="evenodd"
        d="M13.93 30h12.14A3.93 3.93 0 0 0 30 26.07V13.93A3.93 3.93 0 0 0 26.07 10H13.93A3.93 3.93 0 0 0 10 13.93v12.14A3.93 3.93 0 0 0 13.93 30Zm-1.79-3.93c0 .38.12.73.32 1.02l7.98-7.97a3.93 3.93 0 0 1 5.55 0l1.87 1.86v-7.05c0-.99-.8-1.79-1.79-1.79H13.93c-.99 0-1.79.8-1.79 1.79Z"
      />
      <circle cx="16.07" cy="17.5" r="1.79" />
    </>
  ),
}

type AvatarFallbackProps = AvatarPrimitive.Fallback.Props & {
  /** Hình giữ chỗ khi không có chữ: person (người) · company (công ty, tổ chức) · image (ảnh chưa tải hoặc lỗi). Mặc định person. */
  placeholder?: AvatarPlaceholder
}

function AvatarFallback({ className, children, placeholder = "person", ...props }: AvatarFallbackProps) {
  const { color, size } = React.useContext(AvatarContext)
  const empty = children == null || children === ""
  // Khung 16 px chỉ vừa một chữ, như Figma.
  const initials = size === "2xs" && typeof children === "string" ? [...children.normalize()][0] : children
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      data-placeholder={empty ? placeholder : undefined}
      className={cn(
        "flex size-full items-center justify-center overflow-hidden rounded-(--avatar-radius) font-medium",
        FALLBACK_COLOR[empty ? "gray" : color],
        className
      )}
      {...props}
    >
      {empty ? (
        <svg viewBox="0 0 40 40" aria-hidden="true" className="size-full fill-current text-fg-tertiary">
          {PLACEHOLDER[placeholder]}
        </svg>
      ) : (
        asWritten(initials)
      )}
    </AvatarPrimitive.Fallback>
  )
}

type AvatarStatus = "online" | "offline" | "busy" | "away" | "notification" | "verified"
type AvatarBadgeColor = "blue" | "violet" | "green" | "gray" | "red"

const BADGE_COLOR: Record<AvatarBadgeColor, string> = {
  blue: "bg-utility-blue-500",
  violet: "bg-utility-violet-500",
  green: "bg-success-solid",
  gray: "bg-utility-neutral-500",
  red: "bg-utility-red-500",
}

// Chấm status theo Figma (khung status 32): vòng bg-primary 20, chấm 12 (notification: vòng 16, chấm 12).
const STATUS_DOT: Record<Exclude<AvatarStatus, "verified">, string> = {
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
  verified: "Verified",
}

/** Con dấu răng cưa của Figma (status top, verified) trong khung status 32: viền bg-primary 2 ở ngoài, dấu 23, dấu tích trắng 10. */
function VerifiedSeal() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-full">
      <path
        strokeLinejoin="round"
        className="fill-utility-blue-500 stroke-(--color-bg-primary) stroke-4 [paint-order:stroke]"
        d="M19.93 7.51a1 1 0 0 1-.71-.29l-2.51-2.51a1 1 0 0 0-1.42 0l-2.51 2.51a1 1 0 0 1-.71.29H8.51a1 1 0 0 0-1 1v3.56a1 1 0 0 1-.29.71l-2.51 2.51a1 1 0 0 0 0 1.42l2.51 2.51a1 1 0 0 1 .29.71v3.56a1 1 0 0 0 1 1h3.56a1 1 0 0 1 .71.29l2.51 2.51a1 1 0 0 0 1.42 0l2.51-2.51a1 1 0 0 1 .71-.29h3.56a1 1 0 0 0 1-1v-3.56a1 1 0 0 1 .29-.71l2.51-2.51a1 1 0 0 0 0-1.42l-2.51-2.51a1 1 0 0 1-.29-.71V8.51a1 1 0 0 0-1-1Z"
      />
      <path
        className="fill-fg-white"
        d="M20.64 11.7a.94.94 0 0 0-1.32.17L14.7 18.03l-2.06-2.35a.94.94 0 0 0-1.4 1.29l2.81 3.21a.94.94 0 0 0 1.44-.05l5.31-7.08a.94.94 0 0 0-.16-1.35Z"
      />
    </svg>
  )
}

type AvatarBadgeProps = React.ComponentProps<"span"> & {
  /** Chấm trạng thái, hoặc verified (con dấu đã xác minh). Bỏ trống thì badge chứa icon (children), ví dụ ghim, yêu thích. */
  status?: AvatarStatus
  /**
   * Logo hay ảnh nhỏ thay icon (status bottom company của Figma), ví dụ logo công ty người đó làm việc: img, Image hoặc svg.
   * Khung trắng ở cả nền tối để logo nền trong suốt vẫn rõ. Để alt="" và ghi tên ở label.
   */
  image?: React.ReactNode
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

function AvatarBadge({
  className,
  status,
  position = "bottom",
  color = "blue",
  label,
  image,
  children,
  ...props
}: AvatarBadgeProps) {
  const { shape } = React.useContext(AvatarContext)
  const labels = useLabels("avatar", LABELS)
  const name = label ?? (status ? labels[status] : undefined)
  const a11y = name ? { role: "img", "aria-label": name } : { "aria-hidden": true as const }
  const seal = status === "verified"
  const dot = seal ? undefined : status
  const logo = status === undefined && image != null
  return (
    <span
      data-slot="avatar-badge"
      data-position={position}
      data-status={status}
      {...a11y}
      className={cn(
        "absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 items-center justify-center",
        !seal && "rounded-full bg-primary",
        // Tâm badge: bottom nằm trên đường chéo 45 độ của hình tròn (85.36%), rounded lùi về góc; top như Figma.
        position === "top"
          ? "top-[17.2%] start-[82.8%]"
          : shape === "circle"
            ? "top-[85.36%] start-[85.36%]"
            : "top-[calc(100%-var(--avatar-status)*0.28)] start-[calc(100%-var(--avatar-status)*0.28)]",
        seal
          ? "size-(--avatar-status)"
          : logo
            ? "size-[calc(var(--avatar-status)*20/32)] bg-fg-white p-[calc(var(--avatar-status)*1.43/32)]"
            : dot === undefined
              ? "size-[calc(var(--avatar-status)*28/32)] p-[calc(var(--avatar-status)*2/32)]"
              : dot === "notification"
                ? "size-[calc(var(--avatar-status)*16/32)] p-[calc(var(--avatar-status)*2/32)]"
                : "size-[calc(var(--avatar-status)*20/32)] p-[calc(var(--avatar-status)*4/32)]",
        className
      )}
      {...props}
    >
      {seal ? (
        <VerifiedSeal />
      ) : logo ? (
        <span className="block size-full overflow-hidden rounded-full [&>*]:size-full [&>img]:object-cover">{image}</span>
      ) : dot !== undefined ? (
        <span
          className={cn(
            "relative block size-full overflow-hidden rounded-full",
            STATUS_DOT[dot],
            // busy: vạch trắng 6x2 trên chấm 12; away: khuyết hình trăng (hình tròn 8 ở góc trên trái, cắt bằng mask nên mép không lem màu).
            dot === "busy" &&
              "after:absolute after:top-[41.67%] after:start-1/4 after:h-[16.67%] after:w-1/2 after:rounded-full after:bg-fg-white after:content-[''] forced-colors:after:bg-[Canvas]!",
            dot === "away" &&
              "[mask-image:radial-gradient(circle_closest-side_at_16.67%_16.67%,transparent_194%,black_206%)]"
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
export type {
  AvatarProps,
  AvatarFallbackProps,
  AvatarBadgeProps,
  AvatarSize,
  AvatarShape,
  AvatarColor,
  AvatarPlaceholder,
  AvatarStatus,
  AvatarBadgeColor,
}
