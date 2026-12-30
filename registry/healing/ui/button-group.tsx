"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import {
  InlineText,
  ONE_LINE,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"

// Figma: Button group (18277:38156), Button group item (1046:9312). Bảng ánh xạ: docs/mapping/button-group.md.
// Khung nhóm lo viền ngoài, bo góc, bóng; mỗi mục vẽ đường chia bên phải (bên dưới khi dọc), mục cuối bỏ.
// Khung không cắt phần tràn (khác Figma) để vòng focus của mục hiện đủ; mục đầu, cuối tự bo theo khung.

type ButtonGroupSize = "sm" | "md"
type ButtonGroupOrientation = "horizontal" | "vertical"

const GroupContext = React.createContext<{
  size: ButtonGroupSize
  orientation: ButtonGroupOrientation
}>({ size: "sm", orientation: "horizontal" })

type ButtonGroupProps = React.ComponentProps<"div"> & {
  /** sm · md: cao 36, 40 px (mặc định sm như Figma). Mọi mục theo size của nhóm. */
  size?: ButtonGroupSize
  /** vertical: các mục xếp dọc. Mặc định horizontal. */
  orientation?: ButtonGroupOrientation
}

/**
 * Các nút liền nhau cho hành động cùng chủ đề. A11y: role="group"; đặt aria-label hoặc aria-labelledby.
 * Tab đi qua từng nút. Thanh công cụ cần phím mũi tên thì dùng Toggle group.
 */
function ButtonGroup({
  className,
  size = "sm",
  orientation = "horizontal",
  ...props
}: ButtonGroupProps) {
  const value = React.useMemo(() => ({ size, orientation }), [size, orientation])
  return (
    <GroupContext.Provider value={value}>
      <div
        role="group"
        data-slot="button-group"
        data-size={size}
        data-orientation={orientation}
        className={cn(
          // Viền vẽ phía trong như Figma (stroke inside): ::after phủ trên các mục, không cộng thêm cao, rộng.
          "relative isolate inline-flex w-fit max-w-full items-stretch rounded-md shadow-xs-skeuomorphic",
          "after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[inherit] after:border after:border-primary",
          orientation === "vertical" && "flex-col",
          className
        )}
        {...props}
      />
    </GroupContext.Provider>
  )
}

// Đường chia: nét 1 px bên phải (dọc: bên dưới) của mọi mục trừ mục cuối. Vẽ bằng after: để nằm trong
// bề rộng mục như viền trong của Figma (mục chỉ icon rộng đúng 40).
const DIVIDER: Record<ButtonGroupOrientation, string> = {
  horizontal:
    "not-last:after:absolute not-last:after:inset-y-0 not-last:after:end-0 not-last:after:w-px not-last:after:bg-(--color-border-primary)",
  vertical:
    "not-last:after:absolute not-last:after:inset-x-0 not-last:after:bottom-0 not-last:after:h-px not-last:after:bg-(--color-border-primary)",
}
const CORNER: Record<ButtonGroupOrientation, string> = {
  horizontal: "first:rounded-s-[inherit] last:rounded-e-[inherit]",
  vertical: "first:rounded-t-[inherit] last:rounded-b-[inherit]",
}
// Cao, padding theo size; chỉ icon: rộng 40 (sm), 44 (md) như Figma.
const ITEM_SIZE: Record<ButtonGroupSize, string> = {
  sm: "min-h-9 px-xl py-md data-[icon-only]:px-lg",
  // md: icon đứng đầu thì đệm trái 12 (Figma iconPosition=leading), chữ không icon 16.
  md: "min-h-10 px-2xl py-md data-[icon-only]:px-xl [&:has(>[data-slot=button-group-item-content]>svg:first-child)]:ps-xl",
}

type ButtonGroupItemProps = ButtonRootProps & {
  /**
   * Nút bật tắt (công cụ): aria-pressed và nền nhấn như Figma current=true.
   * Chọn đúng một trong nhiều lựa chọn thì dùng Segmented control.
   */
  pressed?: boolean
  /** Chỉ có icon: nút gần vuông; bắt buộc kèm aria-label. */
  iconOnly?: boolean
}

/**
 * Một nút trong nhóm (Figma Button group item). Icon đặt làm con, trước chữ; Dot cũng được.
 * Dùng render để làm trigger của Menu, Popover: `<MenuTrigger render={<ButtonGroupItem />} />`.
 */
function ButtonGroupItem({ className, pressed, iconOnly, children, ...props }: ButtonGroupItemProps) {
  const { size, orientation } = React.useContext(GroupContext)
  return (
    <ButtonRoot
      data-slot="button-group-item"
      data-icon-only={iconOnly ? "" : undefined}
      aria-pressed={pressed}
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center bg-primary text-sm font-semibold text-secondary outline-none transition-colors",
        // Nhóm ngang rộng hơn khung thì mục có chữ dài hẹp lại (dấu ba chấm); mục chỉ có icon giữ nguyên.
        iconOnly || orientation === "vertical" ? "shrink-0" : SHARE_ROW,
        "hover:bg-primary-hover hover:text-secondary-hover",
        "focus-visible:z-10 focus-visible:shadow-focus-ring",
        "aria-pressed:bg-primary-hover aria-pressed:text-secondary-hover aria-pressed:inset-ring-[1.5px] aria-pressed:inset-ring-(--color-border-control) aria-pressed:forced-highlight",
        "data-disabled:cursor-not-allowed data-disabled:hover-off data-disabled:hover:bg-primary data-disabled:hover:text-secondary data-disabled:*:opacity-50",
        "aria-pressed:data-disabled:hover:bg-primary-hover aria-pressed:data-disabled:hover:text-secondary-hover",
        // Icon 20, màu --group-icon (chỉ có icon thì đậm hơn một bậc). Icon có class màu riêng, icon của component khác (Badge, Kbd) giữ nguyên.
        "[&_svg]:shrink-0 [&_:where(svg:not(&_[data-slot]:not([data-slot=button-group-item-content],[data-slot=spinner],&)_svg))]:size-5 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=button-group-item-content],[data-slot=spinner],&)_svg))]:text-(--group-icon)",
        "[--group-icon:var(--color-fg-quaternary)] hover:[--group-icon:var(--color-fg-quaternary-hover)]",
        "data-[icon-only]:[--group-icon:var(--color-fg-tertiary)] data-[icon-only]:hover:[--group-icon:var(--color-fg-tertiary-hover)]",
        ITEM_SIZE[size],
        DIVIDER[orientation],
        CORNER[orientation],
        className
      )}
      {...props}
    >
      <span
        data-slot="button-group-item-content"
        className="inline-flex min-w-0 items-center gap-sm has-data-[slot=dot]:gap-md *:data-[slot=dot]:p-px"
      >
        <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
      </span>
    </ButtonRoot>
  )
}

type ButtonGroupTextProps = useRender.ComponentProps<"div">

/**
 * Chữ hoặc số không bấm được trong nhóm (giá trị của bước tăng giảm). Cùng cao và đường chia với mục.
 * Giá trị đổi khi bấm thì thêm aria-live="polite".
 */
function ButtonGroupText({ className, render, ...props }: ButtonGroupTextProps) {
  const { size, orientation } = React.useContext(GroupContext)
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        ...({ "data-slot": "button-group-text" } as object),
        className: cn(
          // Ô số của bước tăng giảm: rộng tối thiểu bằng mục chỉ icon (40, 44) như Figma.
          "relative inline-flex shrink-0 items-center justify-center bg-primary text-sm font-semibold text-secondary tabular-nums",
          size === "md" ? "min-w-11" : "min-w-10",
          ITEM_SIZE[size],
          DIVIDER[orientation],
          CORNER[orientation],
          className
        ),
      },
      props
    ),
    state: { slot: "button-group-text" },
  })
}

export { ButtonGroup, ButtonGroupItem, ButtonGroupText }
export type { ButtonGroupProps, ButtonGroupItemProps, ButtonGroupTextProps }
