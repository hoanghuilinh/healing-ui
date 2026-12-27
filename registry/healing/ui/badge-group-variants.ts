export const BADGE_GROUP_COLORS = [
  "gray",
  "brand",
  "error",
  "warning",
  "success",
] as const

// Hằng và bảng class của Badge group (Figma 1046:8088), tách khỏi component client để trang server import được.
// Bảng ánh xạ: docs/mapping/badge-group.md.

export const BADGE_GROUP_TYPES = ["pill-color", "badge-modern"] as const
export const BADGE_GROUP_SIZES = ["md", "lg"] as const
export const BADGE_GROUP_POSITIONS = ["leading", "trailing"] as const

export type BadgeGroupColor = (typeof BADGE_GROUP_COLORS)[number]
export type BadgeGroupType = (typeof BADGE_GROUP_TYPES)[number]
export type BadgeGroupSize = (typeof BADGE_GROUP_SIZES)[number]
export type BadgeGroupPosition = (typeof BADGE_GROUP_POSITIONS)[number]

/** pill-color: nền, hover, viền, chữ câu, mũi tên theo color (gray: chữ câu text-secondary). */
export const BADGE_GROUP_PILL: Record<
  BadgeGroupColor,
  { box: string; message: string; arrow: string }
> = {
  gray: {
    box: "bg-utility-neutral-50 hover:bg-utility-neutral-100 disabled:bg-utility-neutral-50 inset-ring-utility-neutral-200",
    message: "text-secondary",
    arrow: "text-utility-neutral-500",
  },
  brand: {
    box: "bg-utility-brand-50 hover:bg-utility-brand-100 disabled:bg-utility-brand-50 inset-ring-utility-brand-200",
    message: "text-utility-brand-700",
    arrow: "text-utility-brand-500",
  },
  error: {
    box: "bg-utility-red-50 hover:bg-utility-red-100 disabled:bg-utility-red-50 inset-ring-utility-red-200",
    message: "text-utility-red-700",
    arrow: "text-utility-red-500",
  },
  warning: {
    box: "bg-utility-yellow-50 hover:bg-utility-yellow-100 disabled:bg-utility-yellow-50 inset-ring-utility-yellow-200",
    message: "text-utility-yellow-700",
    arrow: "text-utility-yellow-500",
  },
  success: {
    box: "bg-utility-green-50 hover:bg-utility-green-100 disabled:bg-utility-green-50 inset-ring-utility-green-200",
    message: "text-utility-green-700",
    arrow: "text-utility-green-500",
  },
}

export const BADGE_GROUP_TYPE: Record<BadgeGroupType, string> = {
  "pill-color": "rounded-full focus-visible:shadow-focus-ring",
  "badge-modern":
    "rounded-lg bg-primary text-secondary shadow-xs inset-ring-(--color-border-primary) hover:bg-secondary disabled:bg-primary focus-visible:shadow-focus-ring-shadow-xs",
}

/** Padding, cỡ chữ đọc từ biến Figma. Trailing modern bắt đầu bằng chấm nên lề trái nhỏ hơn ở md. */
export const BADGE_GROUP_PAD: Record<
  BadgeGroupPosition,
  Record<BadgeGroupType, Record<BadgeGroupSize, string>>
> = {
  leading: {
    "pill-color": { md: "py-xs pe-md ps-xs", lg: "py-xs pe-md ps-xs" },
    "badge-modern": { md: "py-xs pe-md ps-xs", lg: "py-xs pe-md ps-xs" },
  },
  trailing: {
    "pill-color": { md: "py-xs pe-xs ps-xl", lg: "py-xs pe-xs ps-xl" },
    "badge-modern": { md: "py-xs pe-xs ps-lg", lg: "py-xs pe-xs ps-xl" },
  },
}

export const BADGE_GROUP_SIZE: Record<
  BadgeGroupSize,
  { box: string; badge: "sm" | "md"; dot: "sm" | "md"; dotGap: string }
> = {
  md: { box: "h-7 text-xs", badge: "sm", dot: "sm", dotGap: "gap-sm" },
  lg: { box: "h-8 text-sm", badge: "md", dot: "md", dotGap: "gap-md" },
}
