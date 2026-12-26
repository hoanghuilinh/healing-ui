"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"

import { ONE_LINE } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/healing/ui/tooltip"

// Figma: Toggle (17010:8571). Bảng ánh xạ: docs/mapping/toggle.md.
// Hình như Button tertiary (cùng cao, padding, bo góc, chữ theo size); bật: nền bg-active, chữ text-primary,
// icon fg-secondary, hover nền bg-secondary_hover. Tắt: icon fg-quaternary (hover _hover). Khoá mờ 50% như Button.

type ToggleSize = "xs" | "sm" | "md" | "lg"

/** Size do Toggle group truyền xuống; prop size của Toggle vẫn thắng. */
const ToggleSizeContext = React.createContext<ToggleSize | undefined>(undefined)

const PRESSED = [
  "data-pressed:bg-active data-pressed:text-primary data-pressed:hover:bg-secondary-hover data-pressed:hover:text-primary data-pressed:forced-highlight",
  "data-pressed:focus-visible:bg-active data-pressed:active:bg-secondary-hover",
  "[&_[data-slot=toggle-icon]]:text-fg-quaternary hover:[&_[data-slot=toggle-icon]]:text-fg-quaternary-hover",
  "data-pressed:[&_[data-slot=toggle-icon]]:text-fg-secondary data-pressed:hover:[&_[data-slot=toggle-icon]]:text-fg-secondary",
].join(" ")

// Khung vuông khi chỉ có icon: rộng bằng chiều cao, padding đều (như Icon button).
const SQUARE: Record<ToggleSize, string> = {
  xs: "w-(--control-height-xs) p-(--button-padding-icon-xs)",
  sm: "w-(--control-height-sm) p-(--button-padding-icon-sm)",
  md: "w-(--control-height-md) p-(--button-padding-icon-md)",
  lg: "w-(--control-height-lg) p-(--button-padding-icon-lg)",
}

type ToggleBaseProps = Omit<TogglePrimitive.Props, "className" | "children"> & {
  className?: string
  /** xs · sm · md · lg: cao 32, 36, 40, 44 px như Button (mặc định xs như Figma, hoặc theo Toggle group). */
  size?: ToggleSize
}

type ToggleWithLabel = ToggleBaseProps & {
  children: React.ReactNode
  /** Icon trước chữ (Figma showIconLeading + iconLeading). */
  iconLeading?: React.ReactNode
  /** Icon sau chữ (Figma showIconTrailing + iconTrailing). */
  iconTrailing?: React.ReactNode
  icon?: never
  accessibleLabel?: never
  tooltip?: never
}

type ToggleIconOnly = ToggleBaseProps & {
  /** Chỉ có icon: nút vuông (Figma iconOnly=true + icon). */
  icon: React.ReactNode
  /** Tên đọc, thành aria-label (bắt buộc khi chỉ có icon). Giữ nguyên khi bật, tắt: trình đọc màn hình đọc thêm "đã nhấn". */
  accessibleLabel: string
  /** Tooltip hiện accessibleLabel (mặc định true). Chuỗi: hiện chữ đó, ví dụ kèm phím tắt. false: tắt. */
  tooltip?: boolean | string
  children?: never
  iconLeading?: never
  iconTrailing?: never
}

type ToggleProps = ToggleWithLabel | ToggleIconOnly

/**
 * Nút giữ trạng thái nhấn (aria-pressed): in đậm, ghim, hiện lưới. Nhiều nút liền nhau dùng Toggle group.
 * A11y: tên nút giữ nguyên khi bật, tắt (đừng đổi chữ theo trạng thái); chỉ có icon thì bắt buộc accessibleLabel.
 */
function Toggle(props: ToggleProps) {
  const {
    className,
    size: sizeProp,
    icon,
    accessibleLabel,
    tooltip = true,
    iconLeading,
    iconTrailing,
    children,
    ...rest
  } = props
  const groupSize = React.useContext(ToggleSizeContext)
  const size = sizeProp ?? groupSize ?? "xs"
  const iconOnly = icon !== undefined

  const button = (
    <TogglePrimitive
      // Trong nhóm thì nút khoá không nhận focus (Base UI), nên không giữ focus như lúc đứng riêng.
      render={<ButtonRoot focusableWhenDisabled={groupSize ? false : undefined} />}
      data-slot="toggle"
      data-size={size}
      aria-label={iconOnly ? accessibleLabel : undefined}
      className={cn(
        buttonVariants({ size, hierarchy: "tertiary" }),
        PRESSED,
        iconOnly ? SQUARE[size] : "max-w-full",
        className
      )}
      {...rest}
    >
      {iconOnly ? (
        <span data-slot="toggle-icon" className="inline-flex" aria-hidden="true">
          {icon}
        </span>
      ) : (
        <>
          {iconLeading ? (
            <span data-slot="toggle-icon" className="inline-flex" aria-hidden="true">
              {iconLeading}
            </span>
          ) : null}
          <span className={cn(ONE_LINE, "px-xxs")}>{children}</span>
          {iconTrailing ? (
            <span data-slot="toggle-icon" className="inline-flex" aria-hidden="true">
              {iconTrailing}
            </span>
          ) : null}
        </>
      )}
    </TogglePrimitive>
  )

  if (!iconOnly || tooltip === false) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{tooltip === true ? accessibleLabel : tooltip}</TooltipContent>
    </Tooltip>
  )
}

export { Toggle, ToggleSizeContext }
export type { ToggleProps, ToggleSize }
