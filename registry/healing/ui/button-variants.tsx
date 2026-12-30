import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"

// Style của Button, tách khỏi button.tsx (client) để trang server gọi được buttonVariants, ví dụ cho thẻ a có hình nút.
// Figma: Button (3287:427074). Bảng ánh xạ: docs/mapping/button.md.
// Viền vẽ bằng lớp ::before nằm trong nút (như stroke INSIDE của Figma) nên không đổi kích thước nút.
const RIM =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:content-['']"
// Viền gradient: nền gradient trên ::before, mask chừa lại phần viền.
// Dùng longhand: shorthand `mask` đặt lại mask-composite về add, làm gradient phủ cả nút.
const RIM_GRADIENT =
  "before:[mask-image:linear-gradient(black,black),linear-gradient(black,black)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude]"
// Icon trên nền đậm mờ 0,6 (hover, active 0,7) ở mọi state, theo Figma. Tương phản cao: vẽ đủ nét.
const SOLID_ICON =
  "[&_[data-slot=button-icon]]:opacity-60 hover:[&_[data-slot=button-icon]]:opacity-70 active:[&_[data-slot=button-icon]]:opacity-70 forced-colors:[&_[data-slot=button-icon]]:opacity-100!"
// Nền nhạt: icon có màu fg-* riêng, nhạt hơn chữ một bậc; rê chuột, nhấn thì đậm lên. Icon tự mang class màu thì giữ màu của nó.
const MUTED_ICON =
  "[&_[data-slot=button-icon]]:text-fg-quaternary hover:[&_[data-slot=button-icon]]:text-fg-quaternary-hover active:[&_[data-slot=button-icon]]:text-fg-quaternary-hover"
const BRAND_ICON =
  "[&_[data-slot=button-icon]]:text-fg-brand-secondary hover:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover active:[&_[data-slot=button-icon]]:text-fg-brand-secondary-hover"
const ERROR_ICON =
  "[&_[data-slot=button-icon]]:text-fg-error-secondary hover:[&_[data-slot=button-icon]]:text-fg-error-primary active:[&_[data-slot=button-icon]]:text-fg-error-primary"

// Cỡ icon theo cỡ nút: icon đặt thẳng, trong khung icon (data-slot …-icon), trong thẻ riêng của nơi dùng, và Spinner. Icon của component khác
// nằm trong nút (Badge, Kbd, Avatar) giữ cỡ của nó. Nhờ :where, className="[&_svg]:size-6" của nơi dùng luôn thắng.
const ICON_16 = "[&_:where(svg:not(&_[data-slot]:not([data-slot$=-icon],[data-slot=spinner],&)_svg))]:size-4"
const ICON_20 = "[&_:where(svg:not(&_[data-slot]:not([data-slot$=-icon],[data-slot=spinner],&)_svg))]:size-5"

const variants = cva(
  [
    "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none",
    "transition-[background-color,color,box-shadow,opacity] duration-100 outline-none motion-reduce:transition-none",
    "data-disabled:pointer-events-none data-disabled:not-data-loading:opacity-50",
    "[&_svg]:shrink-0",
    // Tương phản cao: nút nào cũng có viền (thay cho lớp viền ::before), rê chuột thì viền đổi màu Highlight; nút chính
    // (primary, tactile) tô màu Highlight.
    "forced-edge hover:forced-hover forced-colors:before:hidden",
    RIM,
  ],
  {
    variants: {
      size: {
        "2xs": ["h-(--control-height-2xs) gap-xs rounded-(--button-radius-sm) px-(--button-padding-x-2xs) py-(--button-padding-y-2xs) text-sm", ICON_16],
        xs: ["h-(--control-height-xs) gap-xs rounded-(--button-radius-md) px-(--button-padding-x-xs) py-(--button-padding-y-xs) text-sm", ICON_16],
        sm: ["h-(--control-height-sm) gap-xs rounded-(--button-radius-md) px-(--button-padding-x-sm) py-(--button-padding-y-sm) text-sm", ICON_20],
        md: ["h-(--control-height-md) gap-xs rounded-(--button-radius-lg) px-(--button-padding-x-md) py-(--button-padding-y-md) text-sm", ICON_20],
        lg: ["h-(--control-height-lg) gap-sm rounded-(--button-radius-xl) px-(--button-padding-x-lg) py-(--button-padding-y-lg) text-md", ICON_20],
        xl: ["h-(--control-height-xl) gap-sm rounded-(--button-radius-xl) px-(--button-padding-x-xl) py-(--button-padding-y-xl) text-md", ICON_20],
      },
      hierarchy: {
        primary: [
          "bg-brand-solid text-on-brand-solid hover:bg-brand-solid-hover active:bg-brand-solid-pressed forced-action",
          "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
          "before:bg-(image:--gradient-skeuomorphic-border) before:p-xxs",
          RIM_GRADIENT,
          SOLID_ICON,
        ],
        "primary-neutral": [
          "bg-inverse-solid text-primary-on-inverse hover:bg-inverse-solid-hover active:bg-inverse-solid-pressed forced-action",
          "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
          "before:bg-(image:--gradient-skeuomorphic-border) before:p-xxs",
          RIM_GRADIENT,
          SOLID_ICON,
        ],
        secondary: [
          "bg-primary text-secondary before:border before:border-primary",
          "hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-pressed active:text-secondary-hover",
          "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic data-disabled:not-data-loading:not-focus-visible:shadow-xs",
          MUTED_ICON,
        ],
        "secondary-brand": [
          "bg-brand-primary text-brand-secondary before:border before:border-brand-subtle",
          "hover:bg-brand-secondary hover:text-brand-secondary-hover active:bg-brand-primary-pressed active:text-brand-primary",
          "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic data-disabled:not-data-loading:not-focus-visible:shadow-xs",
          BRAND_ICON,
        ],
        "secondary-subtle": [
          "bg-tertiary text-secondary hover:bg-tertiary-hover hover:text-secondary-hover",
          "focus-visible:shadow-focus-ring active:bg-tertiary-pressed active:text-secondary-hover",
          MUTED_ICON,
        ],
        tertiary: [
          "bg-transparent text-tertiary hover:bg-primary-hover hover:text-tertiary-hover",
          "focus-visible:bg-primary focus-visible:shadow-focus-ring active:bg-primary-pressed active:text-tertiary-hover",
          MUTED_ICON,
        ],
        "tertiary-brand": [
          "bg-transparent text-brand-secondary hover:bg-brand-primary hover:text-brand-secondary-hover",
          "focus-visible:bg-primary focus-visible:shadow-focus-ring active:bg-brand-secondary active:text-brand-secondary-hover",
          BRAND_ICON,
        ],
        elevated: [
          "bg-primary text-secondary before:border before:border-secondary",
          "hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-pressed active:text-secondary-hover",
          "shadow-md hover:shadow-lg focus-visible:shadow-focus-ring-shadow-sm active:shadow-md",
          MUTED_ICON,
        ],
        glass: [
          "bg-alpha-white-80 text-secondary backdrop-blur-lg before:border before:border-image",
          "hover:bg-alpha-white-90 hover:text-secondary-hover active:bg-alpha-white-70 active:text-secondary-hover",
          "shadow-lg focus-visible:forced-focus-ring focus-visible:shadow-[var(--shadow-focus-ring),var(--shadow-lg)]",
          MUTED_ICON,
        ],
        overlay: [
          "bg-overlay-control text-white backdrop-blur-lg hover:bg-overlay-control-hover active:bg-overlay-control-pressed",
          "focus-visible:bg-overlay-control-hover focus-visible:shadow-focus-ring-inverse",
          "before:bg-(image:--gradient-overlay-border) before:p-px",
          RIM_GRADIENT,
        ],
        "overlay-light": [
          "bg-overlay-control-light text-black backdrop-blur-lg hover:bg-overlay-control-light-hover active:bg-overlay-control-light-pressed",
          "focus-visible:bg-overlay-control-light-hover focus-visible:shadow-focus-ring-inverse",
          "before:bg-(image:--gradient-overlay-border) before:p-px",
          RIM_GRADIENT,
        ],
        // Figma Tactile button 18407:1298 (gộp thành hierarchy): viên thuốc, thân gradient 3 điểm,
        // đốm sáng toả từ trên (hover to hơn, active mờ đi), gờ viền gradient 1 px (đáy 2 px, nhấn còn 1 px),
        // bóng Tactile/* (quầng sáng màu, bóng tiếp xúc, vệt sáng trên, bóng tối dưới). Màu lấy từ biến --tactile-*
        // theo data-tactile-tone (Button, Icon button tự đặt từ tone).
        tactile: [
          "rounded-full text-(--tactile-content) forced-action",
          // Icon mờ 60% như Figma (iconLeading, iconTrailing, icon opacity 0.6); spinner khi loading giữ nguyên.
          "not-data-loading:[&_[data-slot=button-icon]]:opacity-60 forced-colors:[&_[data-slot=button-icon]]:opacity-100!",
          "[--tactile-spot:60%] [--tactile-spot-w:85%] [--tactile-spot-h:50%] hover:[--tactile-spot:100%] hover:[--tactile-spot-w:119%] hover:[--tactile-spot-h:81%] active:[--tactile-spot:30%] active:[--tactile-spot-w:85%] active:[--tactile-spot-h:50%]",
          "bg-[radial-gradient(ellipse_var(--tactile-spot-w)_var(--tactile-spot-h)_at_50%_10%,color-mix(in_srgb,var(--tactile-highlight)_var(--tactile-spot),transparent),transparent),linear-gradient(var(--tactile-body-top),var(--tactile-body-mid),var(--tactile-body-bottom))]",
          "before:bg-[linear-gradient(var(--tactile-rim-top),var(--tactile-rim-bottom))] before:px-px before:pt-px before:pb-0.5 active:before:pb-px",
          RIM_GRADIENT,
          "shadow-[0_6px_12px_-2px_var(--tactile-glow),0_1px_2px_var(--tactile-shade),inset_0_1.5px_1px_var(--tactile-highlight),inset_0_-2px_3px_var(--tactile-shade)]",
          "hover:shadow-[0_8px_16px_-2px_var(--tactile-glow),0_1px_2px_var(--tactile-shade),inset_0_1.5px_1px_var(--tactile-highlight),inset_0_-2px_3px_var(--tactile-shade)]",
          "focus-visible:forced-focus-ring focus-visible:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-focus-ring),0_1px_2px_var(--tactile-shade),inset_0_1.5px_1px_var(--tactile-highlight),inset_0_-2px_3px_var(--tactile-shade)]",
          "active:shadow-[0_0_1px_var(--tactile-shade),inset_0_2px_3px_var(--tactile-shade),inset_0_-1px_1px_var(--tactile-highlight)]",
        ],
        "overlay-ghost": [
          "bg-transparent text-white hover:bg-overlay-control active:bg-overlay-control-hover forced-colors:bg-[Canvas]",
          "hover:backdrop-blur-lg focus-visible:bg-overlay-control focus-visible:shadow-focus-ring-inverse focus-visible:backdrop-blur-lg active:backdrop-blur-lg",
          "before:bg-(image:--gradient-overlay-border) before:p-px before:opacity-0 hover:before:opacity-100 focus-visible:before:opacity-100 active:before:opacity-100",
          RIM_GRADIENT,
        ],
      },
      tone: {
        default: "",
        danger: "",
        // Chỉ cho hierarchy tactile (Figma color gray, green).
        neutral: "",
        success: "",
      },
    },
    compoundVariants: [
      {
        hierarchy: "primary",
        tone: "danger",
        className:
          "bg-error-solid text-white hover:bg-error-solid-hover focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic active:bg-error-solid-pressed",
      },
      {
        hierarchy: "secondary",
        tone: "danger",
        className: [
          "text-error-primary before:border-error-subtle hover:bg-error-primary hover:text-error-primary-hover focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic active:bg-error-secondary active:text-error-primary-hover",
          ERROR_ICON,
        ],
      },
      {
        hierarchy: "secondary-subtle",
        tone: "danger",
        className: [
          "bg-error-primary text-error-primary hover:bg-error-secondary hover:text-error-primary-hover focus-visible:shadow-focus-ring-error active:bg-error-primary-pressed active:text-error-primary-hover",
          ERROR_ICON,
        ],
      },
      {
        hierarchy: "tertiary",
        tone: "danger",
        className: [
          "text-error-primary hover:bg-error-primary hover:text-error-primary-hover focus-visible:shadow-focus-ring-error active:bg-error-secondary active:text-error-primary-hover",
          ERROR_ICON,
        ],
      },
    ],
    defaultVariants: {
      size: "md",
      hierarchy: "primary",
      tone: "default",
    },
  }
)

type ButtonVariantProps = VariantProps<typeof variants>

/** Class của nút, đã gộp bằng cn: gắn thẳng lên thẻ a thì màu của tone="danger" vẫn đè đúng màu của hierarchy. */
const buttonVariants = (props?: Parameters<typeof variants>[0]) => cn(variants(props))

type TactileTone = "default" | "neutral" | "success" | "danger"
/** tone của hierarchy tactile → mode 4.6 Tactile (data-tactile-tone): brand, gray, green, red. */
const TACTILE_TONE: Record<TactileTone, "brand" | "gray" | "green" | "red"> = {
  default: "brand",
  neutral: "gray",
  success: "green",
  danger: "red",
}

export { buttonVariants, RIM, RIM_GRADIENT, TACTILE_TONE }
export type { ButtonVariantProps, TactileTone }
