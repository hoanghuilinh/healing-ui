"use client"

import * as React from "react"

import { useLabels } from "@/registry/healing/lib/labels"
import { asWritten, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"
import {
  buttonVariants,
  TACTILE_TONE,
  type ButtonVariantProps,
  type TactileTone,
} from "@/registry/healing/ui/button-variants"

const LABELS = { loading: "Loading..." }

/** Chữ của nút: đệm 2 px mỗi bên (Figma: labelWrapper). */
const LABEL = cn(ONE_LINE, "px-xxs")
/** Ô icon: màu do buttonVariants đặt theo hierarchy, đổi màu cùng nhịp với chữ. */
const ICON = "inline-flex transition-[color,opacity] duration-100 motion-reduce:transition-none"

type ButtonSize = NonNullable<ButtonVariantProps["size"]>
type ButtonHierarchy = NonNullable<ButtonVariantProps["hierarchy"]>
/** Bốn hierarchy có tone="danger" trong Figma. */
type DangerHierarchy = "primary" | "secondary" | "secondary-subtle" | "tertiary"

/** Ghép hierarchy và tone như Figma: tone="danger" chỉ đi với bốn hierarchy, ghép sai TypeScript báo lỗi. */
type ButtonTone =
  | { hierarchy?: DangerHierarchy; tone?: "default" | "danger" }
  | { hierarchy: Exclude<ButtonHierarchy, DangerHierarchy | "tactile">; tone?: "default" }
  /** Figma Tactile button: tone default (brand), neutral (gray), success (green), danger (red). */
  | { hierarchy: "tactile"; tone?: TactileTone }

type ButtonProps = Omit<ButtonRootProps, "className"> &
  ButtonTone & {
    className?: string
    size?: ButtonSize
    /** Icon trước chữ. Truyền là hiện (Figma: showIconLeading + iconLeading). */
    iconLeading?: React.ReactNode
    /** Icon sau chữ. Truyền là hiện (Figma: showIconTrailing + iconTrailing). */
    iconTrailing?: React.ReactNode
    /** Đang xử lý: hiện spinner thay icon, chặn bấm nhưng vẫn giữ focus. */
    loading?: boolean
    /** Chữ khi loading, cũng là tên đọc của nút. Mặc định "Loading...". */
    loadingLabel?: string
    /** false: khi loading chỉ còn spinner (tên đọc vẫn là loadingLabel). Mặc định true. */
    showLoadingText?: boolean
  }

function Button({
  className,
  size,
  hierarchy,
  tone,
  iconLeading,
  iconTrailing,
  loading = false,
  loadingLabel,
  showLoadingText = true,
  disabled = false,
  focusableWhenDisabled,
  type = "button",
  children,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: ButtonProps) {
  const labels = useLabels("button", LABELS)
  const labelId = React.useId()

  return (
    <ButtonRoot
      data-slot="button"
      data-hierarchy={hierarchy ?? "primary"}
      data-size={size ?? "md"}
      type={type}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || focusableWhenDisabled}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-labelledby={loading ? labelId : ariaLabelledBy}
      data-tactile-tone={hierarchy === "tactile" ? TACTILE_TONE[tone ?? "default"] : undefined}
      // Nhãn dài hơn khung thì nút dừng ở mép khung và chữ có dấu ba chấm. Vòng quay khi loading theo màu chữ (Figma).
      className={cn(
        buttonVariants({ size, hierarchy, tone }),
        loading && "[&_[data-slot=button-icon]]:text-current",
        "max-w-full",
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <SpinnerGraphic size="inline" data-slot="button-icon" />
          <span
            id={labelId}
            className={showLoadingText ? LABEL : "sr-only"}
            onPointerEnter={titleWhenCut}
          >
            {loadingLabel ?? labels.loading}
          </span>
        </>
      ) : (
        <>
          {iconLeading ? (
            <span
              data-slot="button-icon"
              className={ICON}
              aria-hidden="true"
            >
              {iconLeading}
            </span>
          ) : null}
          <span className={LABEL} onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
          {iconTrailing ? (
            <span
              data-slot="button-icon"
              className={ICON}
              aria-hidden="true"
            >
              {iconTrailing}
            </span>
          ) : null}
        </>
      )}
    </ButtonRoot>
  )
}

export { Button, buttonVariants }
export type { ButtonProps, ButtonSize, ButtonHierarchy }
