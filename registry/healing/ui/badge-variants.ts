// Sinh một lần bằng script (scratchpad), sửa tay được; giữ class viết đủ để Tailwind quét thấy.
// Figma: Badge (1046:3819), .Dot (1046:12310), .Badge close X (4824:404158). Bảng ánh xạ: docs/mapping/badge.md.

export const BADGE_COLORS = [
  "gray",
  "brand",
  "error",
  "warning",
  "success",
  "slate",
  "sky",
  "blue",
  "indigo",
  "purple",
  "pink",
  "orange",
] as const
export const BADGE_TYPES = [
  "outline-pill",
  "outline",
  "soft",
  "strong",
  "solid",
  "modern",
] as const
export const BADGE_SIZES = ["sm", "md", "lg"] as const

export type BadgeColor = (typeof BADGE_COLORS)[number]
export type BadgeType = (typeof BADGE_TYPES)[number]
export type BadgeSize = (typeof BADGE_SIZES)[number]
/** Nội dung phụ của Badge, tương ứng trục `icon` trong Figma. */
export type BadgeSlot =
  | "none"
  | "dot"
  | "x-close"
  | "icon-trailing"
  | "icon-leading"
  | "only"
  | "country"
  | "avatar"

/** Nền, chữ, viền theo type và color (type modern dùng MODERN, không theo color). */
export const BADGE_TONE: Record<
  BadgeColor,
  Record<"outline" | "soft" | "strong" | "solid", string>
> = {
  gray: {
    outline:
      "bg-utility-neutral-50 text-utility-neutral-700 inset-ring inset-ring-utility-neutral-200",
    soft: "bg-utility-neutral-100 text-utility-neutral-700",
    strong: "bg-utility-neutral-300 text-utility-neutral-900",
    solid: "bg-utility-neutral-700 text-primary-on-inverse",
  },
  brand: {
    outline:
      "bg-utility-brand-50 text-utility-brand-700 inset-ring inset-ring-utility-brand-200",
    soft: "bg-utility-brand-100 text-utility-brand-700",
    strong: "bg-utility-brand-300 text-utility-brand-900",
    solid: "bg-utility-brand-700 text-primary-on-inverse",
  },
  error: {
    outline:
      "bg-utility-red-50 text-utility-red-700 inset-ring inset-ring-utility-red-200",
    soft: "bg-utility-red-100 text-utility-red-700",
    strong: "bg-utility-red-300 text-utility-red-900",
    solid: "bg-utility-red-700 text-primary-on-inverse",
  },
  warning: {
    outline:
      "bg-utility-yellow-50 text-utility-yellow-700 inset-ring inset-ring-utility-yellow-200",
    soft: "bg-utility-yellow-100 text-utility-yellow-700",
    strong: "bg-utility-yellow-300 text-utility-yellow-900",
    solid: "bg-utility-yellow-700 text-primary-on-inverse",
  },
  success: {
    outline:
      "bg-utility-green-50 text-utility-green-700 inset-ring inset-ring-utility-green-200",
    soft: "bg-utility-green-100 text-utility-green-700",
    strong: "bg-utility-green-300 text-utility-green-900",
    solid: "bg-utility-green-700 text-primary-on-inverse",
  },
  slate: {
    outline:
      "bg-utility-slate-50 text-utility-slate-700 inset-ring inset-ring-utility-slate-200",
    soft: "bg-utility-slate-100 text-utility-slate-700",
    strong: "bg-utility-slate-300 text-utility-slate-900",
    solid: "bg-utility-slate-700 text-primary-on-inverse",
  },
  sky: {
    outline:
      "bg-utility-sky-50 text-utility-sky-700 inset-ring inset-ring-utility-sky-200",
    soft: "bg-utility-sky-100 text-utility-sky-700",
    strong: "bg-utility-sky-300 text-utility-sky-900",
    solid: "bg-utility-sky-700 text-primary-on-inverse",
  },
  blue: {
    outline:
      "bg-utility-blue-50 text-utility-blue-700 inset-ring inset-ring-utility-blue-200",
    soft: "bg-utility-blue-100 text-utility-blue-700",
    strong: "bg-utility-blue-300 text-utility-blue-900",
    solid: "bg-utility-blue-700 text-primary-on-inverse",
  },
  indigo: {
    outline:
      "bg-utility-indigo-50 text-utility-indigo-700 inset-ring inset-ring-utility-indigo-200",
    soft: "bg-utility-indigo-100 text-utility-indigo-700",
    strong: "bg-utility-indigo-300 text-utility-indigo-900",
    solid: "bg-utility-indigo-700 text-primary-on-inverse",
  },
  purple: {
    outline:
      "bg-utility-purple-50 text-utility-purple-700 inset-ring inset-ring-utility-purple-200",
    soft: "bg-utility-purple-100 text-utility-purple-700",
    strong: "bg-utility-purple-300 text-utility-purple-900",
    solid: "bg-utility-purple-700 text-primary-on-inverse",
  },
  pink: {
    outline:
      "bg-utility-pink-50 text-utility-pink-700 inset-ring inset-ring-utility-pink-200",
    soft: "bg-utility-pink-100 text-utility-pink-700",
    strong: "bg-utility-pink-300 text-utility-pink-900",
    solid: "bg-utility-pink-700 text-primary-on-inverse",
  },
  orange: {
    outline:
      "bg-utility-orange-50 text-utility-orange-700 inset-ring inset-ring-utility-orange-200",
    soft: "bg-utility-orange-100 text-utility-orange-700",
    strong: "bg-utility-orange-300 text-utility-orange-900",
    solid: "bg-utility-orange-700 text-primary-on-inverse",
  },
}

export const BADGE_MODERN =
  "bg-primary text-secondary shadow-xs inset-ring inset-ring-(--color-border-primary)"

/** Màu icon và dot: 500; icon trên nền strong 700. Nền solid: fg-primary-on-inverse. */
export const BADGE_ICON: Record<BadgeColor, { light: string; strong: string }> =
  {
    gray: {
      light: "text-utility-neutral-500",
      strong: "text-utility-neutral-700",
    },
    brand: {
      light: "text-utility-brand-500",
      strong: "text-utility-brand-700",
    },
    error: { light: "text-utility-red-500", strong: "text-utility-red-700" },
    warning: {
      light: "text-utility-yellow-500",
      strong: "text-utility-yellow-700",
    },
    success: {
      light: "text-utility-green-500",
      strong: "text-utility-green-700",
    },
    slate: {
      light: "text-utility-slate-500",
      strong: "text-utility-slate-700",
    },
    sky: { light: "text-utility-sky-500", strong: "text-utility-sky-700" },
    blue: { light: "text-utility-blue-500", strong: "text-utility-blue-700" },
    indigo: {
      light: "text-utility-indigo-500",
      strong: "text-utility-indigo-700",
    },
    purple: {
      light: "text-utility-purple-500",
      strong: "text-utility-purple-700",
    },
    pink: { light: "text-utility-pink-500", strong: "text-utility-pink-700" },
    orange: {
      light: "text-utility-orange-500",
      strong: "text-utility-orange-700",
    },
  }
export const BADGE_ICON_SOLID = "text-fg-primary-on-inverse"

/** Nút xoá surface default: icon 700; hover nền 200 (FB-24, CS-020), icon 800. */
export const BADGE_CLOSE: Record<BadgeColor, string> = {
  gray: "text-utility-neutral-700 hover:bg-utility-neutral-200 hover:text-utility-neutral-800",
  brand:
    "text-utility-brand-700 hover:bg-utility-brand-200 hover:text-utility-brand-800",
  error:
    "text-utility-red-700 hover:bg-utility-red-200 hover:text-utility-red-800",
  warning:
    "text-utility-yellow-700 hover:bg-utility-yellow-200 hover:text-utility-yellow-800",
  success:
    "text-utility-green-700 hover:bg-utility-green-200 hover:text-utility-green-800",
  slate:
    "text-utility-slate-700 hover:bg-utility-slate-200 hover:text-utility-slate-800",
  sky: "text-utility-sky-700 hover:bg-utility-sky-200 hover:text-utility-sky-800",
  blue: "text-utility-blue-700 hover:bg-utility-blue-200 hover:text-utility-blue-800",
  indigo:
    "text-utility-indigo-700 hover:bg-utility-indigo-200 hover:text-utility-indigo-800",
  purple:
    "text-utility-purple-700 hover:bg-utility-purple-200 hover:text-utility-purple-800",
  pink: "text-utility-pink-700 hover:bg-utility-pink-200 hover:text-utility-pink-800",
  orange:
    "text-utility-orange-700 hover:bg-utility-orange-200 hover:text-utility-orange-800",
}
/** Nút xoá surface solid (Badge type solid): icon fg-primary-on-inverse, hover nền 800. */
export const BADGE_CLOSE_SOLID: Record<BadgeColor, string> = {
  gray: "text-fg-primary-on-inverse hover:bg-utility-neutral-800",
  brand: "text-fg-primary-on-inverse hover:bg-utility-brand-800",
  error: "text-fg-primary-on-inverse hover:bg-utility-red-800",
  warning: "text-fg-primary-on-inverse hover:bg-utility-yellow-800",
  success: "text-fg-primary-on-inverse hover:bg-utility-green-800",
  slate: "text-fg-primary-on-inverse hover:bg-utility-slate-800",
  sky: "text-fg-primary-on-inverse hover:bg-utility-sky-800",
  blue: "text-fg-primary-on-inverse hover:bg-utility-blue-800",
  indigo: "text-fg-primary-on-inverse hover:bg-utility-indigo-800",
  purple: "text-fg-primary-on-inverse hover:bg-utility-purple-800",
  pink: "text-fg-primary-on-inverse hover:bg-utility-pink-800",
  orange: "text-fg-primary-on-inverse hover:bg-utility-orange-800",
}

// Padding trái, phải và gap đọc từ biến gắn trong Figma (12/12/2026), theo size, dáng (pill / bo góc) và nội dung phụ.
// Phía có nội dung phụ hẹp hơn. Vài ô Figma không theo quy luật (bo góc sm icon-leading, icon-trailing; dot bo góc
// không hẹp lại): code giữ đúng Figma, hỏi ở FIGMA_FEEDBACK FB-25.
type Pad = Record<BadgeSize, Record<BadgeSlot, string>>
export const BADGE_PAD: Record<"pill" | "rounded", Pad> = {
  pill: {
    sm: {
      none: "px-md",
      dot: "pl-sm pr-md gap-xs",
      "x-close": "pl-md pr-xxs gap-xxs",
      "icon-trailing": "pl-md pr-sm gap-xxs",
      "icon-leading": "pl-sm pr-md gap-xxs",
      only: "p-xs",
      country: "pl-xxs pr-md gap-xs",
      avatar: "pl-xxs pr-md gap-xs",
    },
    md: {
      none: "px-lg",
      dot: "pl-md pr-lg gap-sm",
      "x-close": "pl-lg pr-xs gap-xxs",
      "icon-trailing": "pl-lg pr-md gap-xs",
      "icon-leading": "pl-md pr-lg gap-xs",
      only: "p-sm",
      country: "pl-xs pr-lg gap-sm",
      avatar: "pl-xs pr-lg gap-sm",
    },
    lg: {
      none: "px-xl",
      dot: "pl-lg pr-xl gap-sm",
      "x-close": "pl-xl pr-sm gap-xxs",
      "icon-trailing": "pl-xl pr-lg gap-xs",
      "icon-leading": "pl-lg pr-xl gap-xs",
      only: "p-md",
      country: "pl-sm pr-xl gap-sm",
      avatar: "pl-sm pr-xl gap-sm",
    },
  },
  rounded: {
    sm: {
      none: "px-sm",
      dot: "px-sm gap-xs",
      "x-close": "pl-sm pr-xxs gap-xxs",
      "icon-trailing": "pl-md pr-sm gap-xxs",
      "icon-leading": "pl-sm pr-md gap-xxs",
      only: "p-xs",
      country: "pl-xxs pr-sm gap-xs",
      avatar: "pl-xxs pr-sm gap-xs",
    },
    md: {
      none: "px-md",
      dot: "px-md gap-sm",
      "x-close": "pl-md pr-xs gap-xxs",
      "icon-trailing": "pl-md pr-sm gap-xs",
      "icon-leading": "pl-sm pr-md gap-xs",
      only: "p-sm",
      country: "pl-sm pr-md gap-sm",
      avatar: "pl-sm pr-md gap-sm",
    },
    lg: {
      none: "px-lg",
      dot: "px-lg gap-sm",
      "x-close": "pl-lg pr-sm gap-xxs",
      "icon-trailing": "pl-lg pr-md gap-xs",
      "icon-leading": "pl-md pr-lg gap-xs",
      only: "p-md",
      country: "pl-md pr-lg gap-sm",
      avatar: "pl-md pr-lg gap-sm",
    },
  },
}

/** Chiều cao, cỡ chữ, bo góc (dáng bo góc) theo size. Chỉ icon: vuông. */
export const BADGE_SIZE: Record<
  BadgeSize,
  { box: string; only: string; radius: string }
> = {
  sm: { box: "h-5 text-xs", only: "size-5", radius: "rounded-sm" },
  md: { box: "h-6 text-sm", only: "size-6", radius: "rounded-sm" },
  lg: { box: "h-7 text-sm", only: "size-7", radius: "rounded-md" },
}
