"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Loader6Icon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import {
  buttonVariants,
  type ButtonVariantProps,
} from "@/registry/healing/ui/button-variants"

type ButtonSize = NonNullable<ButtonVariantProps["size"]>
type ButtonHierarchy = NonNullable<ButtonVariantProps["hierarchy"]>
/** Bốn hierarchy có tone="danger" trong Figma. */
type DangerHierarchy = "primary" | "secondary" | "secondary-subtle" | "tertiary"

/** Ghép hierarchy và tone như Figma: tone="danger" chỉ đi với bốn hierarchy, ghép sai TypeScript báo lỗi. */
type ButtonTone =
  | { hierarchy?: DangerHierarchy; tone?: "default" | "danger" }
  | { hierarchy: Exclude<ButtonHierarchy, DangerHierarchy>; tone?: "default" }

type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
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
  loadingLabel = "Loading...",
  showLoadingText = true,
  disabled,
  focusableWhenDisabled,
  type = "button",
  children,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: ButtonProps) {
  const labelId = React.useId()

  return (
    <ButtonPrimitive
      data-slot="button"
      type={type}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || focusableWhenDisabled}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-labelledby={loading ? labelId : ariaLabelledBy}
      className={cn(buttonVariants({ size, hierarchy, tone }), className)}
      {...props}
    >
      {loading ? (
        <>
          <Loader6Icon
            data-slot="button-icon"
            className="motion-safe:animate-spin"
          />
          <span
            id={labelId}
            className={cn("px-xxs", !showLoadingText && "sr-only")}
          >
            {loadingLabel}
          </span>
        </>
      ) : (
        <>
          {iconLeading ? (
            <span
              data-slot="button-icon"
              className="inline-flex"
              aria-hidden="true"
            >
              {iconLeading}
            </span>
          ) : null}
          <span className="px-xxs">{children}</span>
          {iconTrailing ? (
            <span
              data-slot="button-icon"
              className="inline-flex"
              aria-hidden="true"
            >
              {iconTrailing}
            </span>
          ) : null}
        </>
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
export type { ButtonProps, ButtonSize, ButtonHierarchy }
