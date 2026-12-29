"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { capturePointer } from "@/registry/healing/lib/hold-pointer"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { isRtl } from "@/registry/healing/lib/rtl"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma: List item (15672:121). Bảng ánh xạ: docs/mapping/list.md. shadcn gọi Item; Healing gọi List (luật tên 2).
// List là <ul role="list">, mỗi ListItem là <li>; dòng bấm được thì truyền render={<a href />} hoặc render={<button />}.

type ListSize = "sm" | "md" | "cell"

const ListContext = React.createContext<{ size: ListSize }>({ size: "sm" })
// ListGroup nối tên (tiêu đề) và mô tả (chú thích) cho List bên trong.
const ListGroupContext = React.createContext<{ labelledBy?: string; describedBy?: string }>({})

type ListProps = React.ComponentProps<"ul"> & {
  /**
   * sm (dòng 40, chữ sm, icon 16, mặc định) · md (dòng 48, chữ md, icon 20) ·
   * cell (Figma Cell, kiểu iOS Settings: khung bo 12 nền bg-primary, dòng 44 hoặc 62, ô icon màu 30, kẻ dưới lùi theo ô icon).
   */
  size?: ListSize
}

/** Danh sách các đối tượng: mỗi dòng có tiêu đề, mô tả, phần đầu, giá trị, hành động. Đặt trong Card khi cần khung. */
function List({ size = "sm", className, ...props }: ListProps) {
  const ctx = React.useMemo(() => ({ size }), [size])
  const group = React.useContext(ListGroupContext)
  return (
    <ListContext.Provider value={ctx}>
      <ul
        data-slot="list"
        data-size={size}
        role="list"
        aria-labelledby={group.labelledBy}
        aria-describedby={group.describedBy}
        className={cn("flex w-full flex-col", size === "cell" && "overflow-hidden rounded-xl bg-primary print:overflow-clip forced-colors:border", className)}
        {...props}
      />
    </ListContext.Provider>
  )
}

const ROW: Record<ListSize, string> = {
  sm: "min-h-10 gap-lg px-lg py-sm",
  md: "min-h-12 gap-lg px-lg py-md",
  // Figma Cell: lề trái 12, khe 10, phải 12; padding dọc nằm ở ListItemContent (10 một dòng, cao 44; 8 có mô tả, cao 62), ô icon 30 căn giữa dòng. Kẻ dưới border-secondary
  // bắt đầu sau ô icon (12 + 30 + 10) hoặc từ lề 12; dòng cuối không kẻ.
  cell: [
    "relative min-h-11 gap-lg rounded-none py-0 pe-xl ps-xl",
    "after:absolute after:end-0 after:bottom-0 after:start-xl after:h-px after:bg-(--color-border-secondary)",
    "has-[[data-slot=list-item-media]]:after:start-[calc(var(--spacing-xl)+30px+var(--spacing-lg))] [li:last-child>&]:after:hidden",
  ].join(" "),
}

type ListItemProps = useRender.ComponentProps<"div"> & {
  /** Mục đang chọn: nền bg-selected, tiêu đề đậm màu brand; đặt aria-current. */
  selected?: boolean
  /** Khoá dòng: chữ và icon màu disabled; dòng bấm được thì không bấm được. */
  disabled?: boolean
  /** Thuộc tính cho thẻ <li> bao ngoài. */
  itemProps?: React.ComponentProps<"li">
  /**
   * Nút đầu dòng, lộ ra khi vuốt sang phải (Figma Cell swipe actions side=leading): 1 đến 3 ListSwipeAction, hành động tích cực
   * (Ghim, Đánh dấu đã đọc).
   */
  leadingActions?: React.ReactNode
  /** Nút cuối dòng, lộ ra khi vuốt sang trái (side=trailing): More, hành động phá huỷ đặt cuối (mép ngoài). */
  trailingActions?: React.ReactNode
}

// Vuốt: kéo ngang quá 8 px mới tính là vuốt (không chặn cuộn dọc); thả quá nửa bề rộng nút thì mở, không thì đóng.
const SWIPE_SLOP = 8
const ACTION_WIDTH = 72

/** Đếm nút vuốt, kể cả khi bọc trong Fragment (<>…</>). */
function countActions(node: React.ReactNode): number {
  return React.Children.toArray(node).reduce<number>(
    (n, child) =>
      n +
      (React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === React.Fragment
        ? countActions(child.props.children)
        : 1),
    0,
  )
}

/** offset theo chiều chữ: dương là đang lộ nút đầu dòng, âm là nút cuối dòng. */
function useSwipe(leadingCount: number, trailingCount: number) {
  const [offset, setOffset] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const start = React.useRef<{ x: number; y: number; turn: 1 | -1; base: number; active: boolean } | null>(null)
  const moved = React.useRef(false)
  const max = leadingCount * ACTION_WIDTH
  const min = -trailingCount * ACTION_WIDTH
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  const enabled = leadingCount + trailingCount > 0
  const handlers = enabled
    ? {
        onPointerDown: (e: React.PointerEvent) => {
          // Kéo trong menu mở từ dòng không phải là vuốt dòng.
          if (e.button !== 0 || !e.currentTarget.contains(e.target as Node)) return
          start.current = { x: e.clientX, y: e.clientY, turn: isRtl(e.currentTarget) ? -1 : 1, base: offset, active: false }
          moved.current = false
        },
        onPointerMove: (e: React.PointerEvent) => {
          const s = start.current
          if (!s) return
          const dx = (e.clientX - s.x) * s.turn
          const dy = e.clientY - s.y
          if (!s.active) {
            if (Math.abs(dy) > SWIPE_SLOP && Math.abs(dy) > Math.abs(dx)) {
              start.current = null
              return
            }
            if (Math.abs(dx) < SWIPE_SLOP) return
            s.active = true
            moved.current = true
            setDragging(true)
            capturePointer(e.currentTarget, e.pointerId)
          }
          setOffset(clamp(s.base + dx))
        },
        onPointerUp: () => {
          const s = start.current
          start.current = null
          if (!s?.active) return
          setDragging(false)
          setOffset((o) => (o > max / 2 && max > 0 ? max : o < min / 2 && min < 0 ? min : 0))
        },
        onPointerCancel: () => {
          start.current = null
          setDragging(false)
          setOffset(0)
        },
        // Vừa vuốt thì không tính là bấm dòng; dòng đang mở thì bấm để đóng.
        onClickCapture: (e: React.MouseEvent) => {
          if (moved.current) {
            // Click ngay sau khi thả tay vuốt: nuốt, giữ nguyên vị trí vừa snap.
            e.preventDefault()
            e.stopPropagation()
            moved.current = false
          } else if (offset !== 0) {
            e.preventDefault()
            e.stopPropagation()
            setOffset(0)
          }
        },
      }
    : {}
  return { offset, setOffset, dragging, handlers, open: (side: "leading" | "trailing") => setOffset(side === "leading" ? max : min) }
}

/**
 * Một dòng. Mặc định là div (không bấm). Bấm được: render={<a href="…" />} (mở trang) hoặc render={<button />}.
 * Dòng có ListItemActions (nút sửa, xoá) thì không bấm cả dòng: không lồng hai điều khiển.
 */
function ListItem({
  selected = false,
  disabled = false,
  itemProps,
  leadingActions,
  trailingActions,
  className,
  render,
  ref,
  ...props
}: ListItemProps) {
  const { size } = React.useContext(ListContext)
  const interactive = render !== undefined
  const [own] = useKeepFocus(ref)
  const leadingCount = countActions(leadingActions)
  const trailingCount = countActions(trailingActions)
  const swipe = useSwipe(disabled ? 0 : leadingCount, disabled ? 0 : trailingCount)
  const swipeable = leadingCount + trailingCount > 0
  const row = useRender({
    defaultTagName: "div",
    render,
    ref: own,
    props: mergeProps<"div">(
      {
        ...({
          "data-slot": "list-item-row",
          "data-selected": selected ? "true" : undefined,
          "data-disabled": disabled ? "true" : undefined,
          "aria-current": selected ? "true" : undefined,
          "aria-disabled": interactive && disabled ? true : undefined,
        } as object),
        className: cn(
          "group/list-item flex w-full items-center rounded-md text-start outline-none",
          ROW[size],
          // Dòng đang focus nổi lên trên dòng kế: nền của dòng dưới (đang chọn, hover) không che cạnh dưới của viền.
          interactive && "cursor-pointer focus-visible:relative focus-visible:z-10 focus-visible:shadow-focus-ring",
          interactive && !selected && !disabled && "hover:bg-primary-hover active:bg-(--color-bg-primary-pressed)",
          // Cell: đang chạm nền bg-primary_pressed (Figma state active), không hover. Khung cắt viền ngoài nên vẽ viền trong:
          // bỏ đường kẻ dưới, bo theo góc khung ở dòng đầu, dòng cuối để vòng khép kín.
          size === "cell" &&
            interactive &&
            "hover:bg-transparent focus-visible:shadow-none focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring) focus-visible:after:hidden [li:first-child>&]:focus-visible:rounded-t-xl [li:last-child>&]:focus-visible:rounded-b-xl",
          selected && "bg-(--color-bg-selected) forced-highlight",
          disabled && "pointer-events-none",
          // Dòng vuốt được: nền đặc che các nút phía sau, trượt theo ngón tay, không chặn cuộn dọc.
          swipeable && "relative z-10 touch-pan-y bg-primary select-none hover:bg-primary",
          swipeable && !swipe.dragging && "transition-transform duration-200 ease-out motion-reduce:transition-none",
          swipe.offset !== 0 && "translate-x-(--swipe) rtl:-translate-x-(--swipe)",
          className,
        ),
        ...(swipeable
          ? {
              ...swipe.handlers,
              // Trong Drawer: vuốt ngang là của dòng, vuốt dọc vẫn cuộn danh sách hoặc kéo ngăn.
              "data-base-ui-swipe-ignore": "x",
              // Liên kết mặc định kéo thả được: trình duyệt huỷ pointer giữa chừng, nên tắt kéo gốc.
              draggable: false,
              onDragStart: (e: React.DragEvent) => e.preventDefault(),
              style: swipe.offset ? ({ "--swipe": `${swipe.offset}px` } as React.CSSProperties) : undefined }
          : {}),
      },
      props,
    ),
  })
  if (!swipeable) {
    return (
      <li data-slot="list-item" {...itemProps} className={cn("print:break-inside-avoid", itemProps?.className)}>
        {row}
      </li>
    )
  }
  // Bàn phím, trình đọc màn hình: nút vẫn trong DOM sau dòng; focus vào nút thì mở phía đó, rời dòng thì đóng.
  const side = (which: "leading" | "trailing", children: React.ReactNode) =>
    children ? (
      <div
        data-slot="list-swipe-actions"
        data-side={which}
        className={cn("absolute inset-y-0 flex", which === "leading" ? "start-0" : "end-0")}
        onFocus={() => swipe.open(which)}
      >
        {children}
      </div>
    ) : null
  return (
    <li
      data-slot="list-item"
      data-swipe={swipe.offset > 0 ? "leading" : swipe.offset < 0 ? "trailing" : undefined}
      {...itemProps}
      className={cn("relative overflow-hidden print:break-inside-avoid", itemProps?.className)}
      onBlur={(e) => {
        itemProps?.onBlur?.(e)
        if (!e.currentTarget.contains(e.relatedTarget)) swipe.setOffset(0)
      }}
      onKeyDown={(e) => {
        itemProps?.onKeyDown?.(e)
        if (e.key === "Escape" && swipe.offset !== 0) swipe.setOffset(0)
      }}
    >
      {row}
      {side("leading", leadingActions)}
      {side("trailing", trailingActions)}
    </li>
  )
}

type ListSwipeActionProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Icon 18 (bắt buộc). */
  icon: React.ReactNode
  /** Nhãn dưới icon (Text xs Medium) và tên đọc. */
  label: string
  /** gray (More) · brand (Ghim, Đã đọc) · danger (Xoá; đặt cuối, mép ngoài). Mặc định gray. */
  tone?: "gray" | "brand" | "danger"
}

const SWIPE_TONE = {
  gray: "bg-secondary-solid text-(--color-text-white)",
  brand: "bg-brand-solid text-(--color-text-on-brand-solid)",
  danger: "bg-error-solid text-(--color-text-white)",
}

/** Nút lộ ra khi vuốt dòng (Figma .Swipe action): rộng 72, cao bằng dòng, icon 18 và nhãn. */
function ListSwipeAction({ icon, label, tone = "gray", className, ...props }: ListSwipeActionProps) {
  return (
    <ButtonRoot
      data-slot="list-swipe-action"
      data-tone={tone}
      className={cn(
        "flex h-full w-18 flex-col items-center justify-center gap-xxs text-xs font-medium outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-current data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-[18px]",
        SWIPE_TONE[tone],
        className,
      )}
      {...props}
    >
      {icon}
      <span>{asWritten(label)}</span>
    </ButtonRoot>
  )
}

/** Phần đầu: icon (16 ở sm, 20 ở md), Avatar, Featured icon, Checkbox, Radio. Một danh sách dùng một cỡ phần đầu. */
function ListItemMedia({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-media"
      className={cn(
        "flex shrink-0 items-center text-fg-quaternary group-data-selected/list-item:text-fg-tertiary group-data-disabled/list-item:text-fg-disabled",
        size === "sm" ? "[&>svg]:size-4" : "[&>svg]:size-5",
        // Cell: ô icon 30 bo 8 nền bg-brand-solid (đổi màu bằng className), icon 18 trắng; khoá thì nền bg-disabled.
        size === "cell" &&
          "size-[30px] justify-center rounded-md bg-brand-solid text-fg-white group-data-disabled/list-item:bg-disabled group-data-disabled/list-item:text-fg-disabled [&>svg]:size-[18px]",
        className,
      )}
      {...props}
    />
  )
}

/** Cột chữ: ListItemTitle và ListItemDescription, giãn hết chỗ còn lại. */
function ListItemContent({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-xxs",
        // Bên cạnh có giá trị dài: chữ của dòng giữ ít nhất nửa hàng, giá trị xuống dòng trong phần còn lại.
        "has-[~[data-slot=list-item-value]]:min-w-1/2",
        size === "cell" && "py-lg has-[[data-slot=list-item-description]]:py-md",
        className,
      )}
      {...props}
    />
  )
}

function ListItemTitle({ className, children, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-title"
      className={cn(
        size === "cell" ? "font-normal" : "font-medium",
        "text-primary group-data-selected/list-item:font-semibold group-data-selected/list-item:text-(--color-text-brand-secondary) group-data-disabled/list-item:text-disabled",
        size === "sm" ? "text-sm" : "text-md",
        className,
      )}
      {...props}
    >
      {asWritten(children)}
    </span>
  )
}

function ListItemDescription({ className, children, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-description"
      className={cn("text-tertiary group-data-disabled/list-item:text-disabled", size === "sm" ? "text-xs" : "text-sm", className)}
      {...props}
    >
      {asWritten(children)}
    </span>
  )
}

/** Giá trị hiện tại cạnh chevron, ví dụ "Tiếng Việt" ở dòng Ngôn ngữ. */
function ListItemValue({ className, children, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(ListContext)
  return (
    <span
      data-slot="list-item-value"
      className={cn("min-w-0 text-end text-tertiary group-data-disabled/list-item:text-disabled", size === "sm" ? "text-sm" : "text-md", className)}
      {...props}
    >
      {asWritten(children)}
    </span>
  )
}

/**
 * Phần cuối: chevron (báo mở chi tiết, icon 20), Icon button tertiary (2xs ở sm, xs ở md), Switch, Badge, Checkbox.
 * Icon trực tiếp bên trong tự có cỡ 20 và màu fg-quaternary.
 */
function ListItemActions({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="list-item-actions"
      className={cn(
        "flex shrink-0 items-center gap-xs text-fg-quaternary group-data-selected/list-item:text-fg-tertiary group-data-disabled/list-item:text-fg-disabled [&>svg]:size-5",
        className,
      )}
      {...props}
    />
  )
}

type ListGroupProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Tiêu đề nhóm trên khung (Figma Cell group showTitle): Text sm Medium text-tertiary; là tên của danh sách. */
  title?: React.ReactNode
  /** Chữ chú thích dưới khung (Figma showFooter): Text xs text-tertiary; nối bằng aria-describedby. */
  footer?: React.ReactNode
}

/**
 * Nhóm Cell kiểu iOS Settings (Figma Cell group): tiêu đề, một List size="cell", chú thích; cách nhau 6, chữ lùi 12.
 * Đặt trên nền bg-secondary.
 */
function ListGroup({ title, footer, className, children, ...props }: ListGroupProps) {
  const titleId = React.useId()
  const footerId = React.useId()
  return (
    <div data-slot="list-group" className={cn("flex w-full flex-col gap-sm", className)} {...props}>
      {title != null ? (
        <div id={titleId} data-slot="list-group-title" className="px-xl text-sm font-medium text-tertiary">
          {asWritten(title)}
        </div>
      ) : null}
      <ListGroupContext.Provider value={{ labelledBy: title != null ? titleId : undefined, describedBy: footer != null ? footerId : undefined }}>
        {children}
      </ListGroupContext.Provider>
      {footer != null ? (
        <div id={footerId} data-slot="list-group-footer" className="px-xl text-xs text-tertiary">
          {asWritten(footer)}
        </div>
      ) : null}
    </div>
  )
}

export { List, ListGroup, ListItem, ListSwipeAction, ListItemMedia, ListItemContent, ListItemTitle, ListItemDescription, ListItemValue, ListItemActions }
export type { ListProps, ListGroupProps, ListItemProps, ListSize, ListSwipeActionProps }
