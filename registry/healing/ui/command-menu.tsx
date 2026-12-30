"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { useVisibleArea } from "@/registry/healing/lib/visible-area"

// Bảng lệnh (Cmd+K) dựng trên Base UI Autocomplete ở chế độ inline (danh sách luôn hiện, không popup riêng):
// ô nhập là combobox điều khiển listbox, mục đang trỏ qua aria-activedescendant. Không dùng thư viện cmdk.

const LABELS = { results: "Results", dialog: "Commands" }

// Root có hai overload (mục phẳng hoặc theo nhóm); gói thành một chữ ký để truyền items kiểu hợp.
const AutocompleteRoot = AutocompletePrimitive.Root as <Item>(props: AutocompletePrimitive.Root.Props<Item>) => React.ReactElement

type CommandMenuProps<Item> = Omit<AutocompletePrimitive.Root.Props<Item>, "open" | "inline" | "children"> & {
  className?: string
  children?: React.ReactNode
}

/**
 * Khung bảng lệnh: ô tìm ở trên, danh sách lọc theo chữ gõ ở dưới. Truyền `items` (phẳng hoặc theo nhóm
 * `{ label, items }`); mục là object có `label` (chữ để lọc). Mục đầu luôn được trỏ sẵn, Enter chạy lệnh.
 */
function CommandMenu<Item>({ className, children, autoHighlight = "always", keepHighlight = true, onItemHighlighted, ...props }: CommandMenuProps<Item>) {
  // Mục đang trỏ giữ nguyên khi chuột rời danh sách: phải biết nó được trỏ bằng phím hay bằng chuột để mục khoá không sáng lên.
  const [keyboard, setKeyboard] = React.useState(false)
  return (
    <AutocompleteRoot
      open
      inline
      autoHighlight={autoHighlight}
      keepHighlight={keepHighlight}
      onItemHighlighted={(item, details) => {
        setKeyboard(details.reason === "keyboard")
        onItemHighlighted?.(item, details)
      }}
      {...props}
    >
      <div
        data-slot="command-menu"
        data-keyboard={keyboard || undefined}
        className={cn("print-frame flex w-full min-w-0 flex-col overflow-hidden rounded-xl bg-primary text-primary print:overflow-clip", className)}
      >
        {children}
      </div>
    </AutocompleteRoot>
  )
}

type CommandMenuInputProps = AutocompletePrimitive.Input.Props & {
  /** Phím tắt mở bảng (Kbd) hiện cuối ô, ví dụ <Kbd>⌘K</Kbd>. */
  shortcut?: React.ReactNode
}

/** Ô tìm: icon kính lúp 20, Text md, đệm 16, kẻ dưới border-secondary. Cần tên: aria-label hoặc nhãn. */
function CommandMenuInput({ className, shortcut, ...props }: CommandMenuInputProps) {
  return (
    <AutocompletePrimitive.InputGroup
      data-slot="command-menu-input-group"
      className="flex items-center gap-md p-2xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
    >
      <MagnifierIcon aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />
      <AutocompletePrimitive.Input
        data-slot="command-menu-input"
        className={cn(
          "h-6 w-full min-w-0 flex-1 bg-transparent text-md text-primary outline-none placeholder:text-placeholder",
          className
        )}
        {...props}
      />
      {shortcut && <span dir="ltr" className="-my-xxs flex shrink-0">{shortcut}</span>}
    </AutocompletePrimitive.InputGroup>
  )
}

/** Vùng danh sách cuộn được (cao tối đa 424 như Figma type users, hoặc 60% khoảng màn hình còn thấy). Children là hàm (nhóm hoặc mục) => phần tử. */
function CommandMenuList({ className, ...props }: AutocompletePrimitive.List.Props) {
  const labels = useLabels("command-menu", LABELS)
  return (
    <AutocompletePrimitive.List
      data-slot="command-menu-list"
      // Danh sách cuộn được nhưng mục không nhận focus (focus ở ô tìm): tabIndex -1 để cuộn bằng chuột vẫn hợp lệ với axe.
      tabIndex={-1}
      aria-label={labels.results}
      className={cn("print-frame-body flex max-h-[min(var(--visible-height,100dvh)*0.6,26.5rem)] in-data-short:max-h-[26.5rem] flex-col overflow-y-auto overscroll-contain scroll-py-md empty:hidden", className)}
      {...props}
    />
  )
}

type CommandMenuGroupProps = AutocompletePrimitive.Group.Props & {
  /** Tiêu đề nhóm (role group, tên theo tiêu đề). */
  heading?: React.ReactNode
}

/** Nhóm lệnh: đệm dọc 8, kẻ trên border-secondary giữa các nhóm (vẽ phía trong như Figma, không thêm chiều cao). */
function CommandMenuGroup({ className, heading, children, ...props }: CommandMenuGroupProps) {
  return (
    <AutocompletePrimitive.Group
      data-slot="command-menu-group"
      className={cn("flex flex-col py-md shadow-[inset_0_1px_0_var(--color-border-secondary)] not-first:forced-colors:border-t first:shadow-none", className)}
      {...props}
    >
      {heading && (
        <AutocompletePrimitive.GroupLabel
          data-slot="command-menu-group-heading"
          className="px-2xl pt-xs pb-xxs text-xs font-semibold text-tertiary"
        >
          {asWritten(heading)}
        </AutocompletePrimitive.GroupLabel>
      )}
      {children}
    </AutocompletePrimitive.Group>
  )
}

/** Lặp mục trong một nhóm: children là hàm (mục) => CommandMenuItem. */
const CommandMenuCollection = AutocompletePrimitive.Collection

type CommandMenuItemProps = AutocompletePrimitive.Item.Props & {
  /** Icon 20 trước chữ (hoặc Avatar xs). */
  icon?: React.ReactNode
  /** Chữ phụ: cạnh nhãn (mặc định) hoặc dưới nhãn khi `stacked`. */
  description?: React.ReactNode
  /** Chữ phụ xuống dòng dưới nhãn (Figma text=stacked). */
  stacked?: boolean
  /** Phím tắt cuối dòng (Kbd, KbdGroup). */
  shortcut?: React.ReactNode
}

/** Một lệnh: cách mép 8, cách nhau 4 (Figma đệm 2 trên dưới); bo 8, đệm 8 và 10, Text sm Medium; mọi dòng cao 36 (Kbd 24 thu lề âm 2; Figma dòng có phím tắt cao 40). Mục đang trỏ nền bg-primary-hover. Bấm hoặc Enter chạy onClick. */
function CommandMenuItem({ className, icon, description, stacked, shortcut, children, ...props }: CommandMenuItemProps) {
  return (
    <AutocompletePrimitive.Item
      data-slot="command-menu-item"
      className={cn(
        "mx-md my-xxs flex cursor-pointer items-center gap-md rounded-md py-md ps-lg pe-md text-sm outline-none select-none scroll-my-md",
        "data-highlighted:bg-primary-hover",
        // Khoá: chuột trỏ vào không sáng lên; mũi tên tới thì vẫn có nền.
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 not-in-data-keyboard:data-disabled:data-highlighted:bg-transparent",
        // Icon 20 (trong shortcut 16); icon có class cỡ riêng, icon của component khác (Kbd, Badge, Avatar) giữ nguyên.
        "[&_:where(svg:not([class*='size-'],&_[data-slot]_svg))]:size-5",
        className
      )}
      {...props}
    >
      {icon && <span className="flex shrink-0 text-fg-quaternary">{icon}</span>}
      <span className={cn("flex min-w-0 flex-1", stacked ? "flex-col" : "items-baseline gap-sm")}>
        <span className="truncate font-medium text-primary" onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
        {description && <span className="truncate text-tertiary" onPointerEnter={titleWhenCut}>{asWritten(description)}</span>}
      </span>
      {shortcut && <span data-slot="command-menu-shortcut" dir="ltr" className="-my-xxs flex shrink-0 items-center gap-xs text-fg-quaternary [&_:where(svg:not(&_[data-slot]_svg))]:size-4">{shortcut}</span>}
    </AutocompletePrimitive.Item>
  )
}

/** Không có kết quả: báo qua vùng trạng thái của Base UI. Đệm 24, dưới 40 như Figma type empty-state; đặt Empty state sm vào trong. */
function CommandMenuEmpty({ className, ...props }: AutocompletePrimitive.Empty.Props) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="command-menu-empty"
      className={cn("px-4xl text-center text-sm text-tertiary not-empty:pt-4xl not-empty:pb-6xl", className)}
      {...props}
    />
  )
}

function CommandMenuSeparator({ className, ...props }: AutocompletePrimitive.Separator.Props) {
  return (
    <AutocompletePrimitive.Separator
      data-slot="command-menu-separator"
      className={cn("my-xs h-px bg-(--color-border-secondary)", className)}
      {...props}
    />
  )
}

/** Chân bảng: gợi ý phím (↑ ↓ di chuyển, Enter chọn, Esc đóng), Text xs text-tertiary. */
function CommandMenuFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-menu-footer"
      className={cn(
        "flex flex-wrap items-center gap-x-xl gap-y-xs border-t border-secondary px-2xl py-md text-xs wrap-anywhere text-tertiary",
        className
      )}
      {...props}
    />
  )
}

/** Khoảng màn hình còn thấy, trừ phần bàn phím ảo đang che: bảng cách đỉnh 15% (màn thấp thì 12), danh sách co theo chỗ còn lại. */
function CommandMenuStage({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  useVisibleArea(ref)
  return (
    <DialogPrimitive.Viewport
      ref={ref}
      data-slot="command-menu-viewport"
      className="fixed inset-x-0 top-(--visible-top,0px) z-50 flex h-(--visible-height,100%) items-start justify-center px-xl pt-[calc(var(--visible-height,100dvh)*0.15)] pb-xl data-short:pt-xl print:hidden"
    >
      {children}
    </DialogPrimitive.Viewport>
  )
}

type CommandMenuDialogProps = Omit<DialogPrimitive.Root.Props, "children"> & {
  children?: React.ReactNode
  /** Tên hộp thoại cho trình đọc màn hình (Figma: Commands). Mặc định "Commands". */
  label?: string
  /** Nút mở (render của Dialog.Trigger), ví dụ <Button>. */
  trigger?: React.ReactElement
  className?: string
}

/**
 * Bảng lệnh trong hộp thoại: lớp phủ như Dialog, bảng rộng 640 cách đỉnh 15% màn hình. Esc đóng và trả focus về
 * chỗ mở. Phím tắt mở bảng (⌘K, Ctrl K) do trang tự bắt: xem ví dụ trong docs.
 */
function CommandMenuDialog({ label, trigger, className, children, ...props }: CommandMenuDialogProps) {
  const dir = usePortalDir()
  const labels = useLabels("command-menu", LABELS)
  return (
    <DialogPrimitive.Root {...props}>
      {trigger && <DialogPrimitive.Trigger render={trigger} />}
      <DialogPrimitive.Portal dir={dir}>
        <DialogPrimitive.Backdrop
          data-slot="command-menu-overlay"
          className="fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md print:hidden transition-opacity duration-150 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0"
        />
        <CommandMenuStage>
          <DialogPrimitive.Popup
            data-slot="command-menu-dialog"
            aria-label={label ?? labels.dialog}
            className={cn(
              "flex max-h-full w-full max-w-160 flex-col rounded-xl shadow-xl outline-none forced-colors:border",
              "transition-[opacity,scale] duration-150 motion-reduce:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
              className
            )}
          >
            {children}
          </DialogPrimitive.Popup>
        </CommandMenuStage>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuFooter,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
  CommandMenuSeparator,
}
export type { CommandMenuDialogProps, CommandMenuGroupProps, CommandMenuInputProps, CommandMenuItemProps, CommandMenuProps }
