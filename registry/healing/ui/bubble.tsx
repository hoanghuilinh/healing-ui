"use client"

import * as React from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import PlusIcon from "@healing-icons/react/outline/plus"

import { localeDigits } from "@/registry/healing/lib/digits"
import { asWritten, InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Figma: Bubble 18388:4346 (type 3 × sent 2 × position 4), Reaction button 1244:298, Reaction picker 18387:3930. Bảng ánh xạ: docs/mapping/bubble.md.
// Bong bóng tin nhắn kiểu Messenger: không có tên, giờ phía trên; ghép nhiều bong bóng liên tiếp bằng BubbleGroup.

const LABELS = {
  typing: "Typing",
  pick: "Pick a reaction",
  add: "Add a reaction",
}

type BubbleType = "text" | "media" | "typing"
type BubblePosition = "single" | "first" | "middle" | "last"

/** Góc phía người gửi thu về radius-xs theo vị trí trong chuỗi (Figma position). */
const CORNER: Record<"sent" | "received", Record<BubblePosition, string>> = {
  received: { single: "", first: "rounded-es-xs", middle: "rounded-s-xs", last: "rounded-ss-xs" },
  sent: { single: "", first: "rounded-ee-xs", middle: "rounded-e-xs", last: "rounded-se-xs" },
}

const BubbleGroupContext = React.createContext<{ sent: boolean } | null>(null)

type BubbleProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** text (mặc định): chữ Text md, đệm 8 và 12. media: không nền, không đệm, cắt góc nội dung. typing: ba chấm đang soạn. */
  type?: BubbleType
  /** Tin mình gửi: nền bg-brand-solid, chữ text-on-brand-solid, canh phải. Trong BubbleGroup lấy theo nhóm. */
  sent?: boolean
  /** single · first · middle · last: vị trí trong chuỗi tin liên tiếp. Trong BubbleGroup tự tính. */
  position?: BubblePosition
  /** Giờ trong bong bóng, dưới chữ, canh phải: Text xs. */
  time?: React.ReactNode
  /** Phần cảm xúc (BubbleReactions) đè lên mép dưới 8 px. */
  reactions?: React.ReactNode
  children?: React.ReactNode
}

/** Một bong bóng tin nhắn. Bo radius-3xl (20); rộng tối đa 304 trên mobile, 480 từ md. */
function Bubble({ type = "text", sent: sentProp, position = "single", time, reactions, className, children, ...props }: BubbleProps) {
  const labels = useLabels("bubble", LABELS)
  const group = React.useContext(BubbleGroupContext)
  const sent = sentProp ?? group?.sent ?? false
  const side = sent ? "sent" : "received"
  return (
    <div
      data-slot="bubble"
      data-type={type}
      data-sent={sent || undefined}
      data-position={position}
      className={cn("flex max-w-76 flex-col tablet:max-w-120", sent ? "items-end self-end" : "items-start self-start", className)}
      {...props}
    >
      {type === "typing" ? (
        <div
          data-slot="bubble-body"
          role="status"
          aria-label={labels.typing}
          className="flex items-center gap-xs rounded-3xl bg-secondary forced-edge px-xl py-2xl"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              className="size-2 rounded-full bg-fg-quaternary motion-safe:animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      ) : (
        <div
          data-slot="bubble-body"
          className={cn(
            // Vài đoạn văn trong một tin: cách nhau 16 (gap 4 cộng 12), bằng cỡ chữ.
            "flex min-w-0 flex-col gap-xs overflow-hidden rounded-3xl print:overflow-clip [&>:is(p,ul,ol)+:is(p,ul,ol)]:mt-xl",
            type === "text" && "px-xl py-md text-md wrap-anywhere",
            type === "text" && (sent ? "bg-brand-solid text-on-brand-solid" : "bg-secondary text-primary forced-edge"),
            CORNER[side][position]
          )}
        >
          <InlineText dir="auto">{children}</InlineText>
          {time != null ? (
            <span data-slot="bubble-time" className={cn("self-stretch text-end text-xs", sent && type === "text" ? "text-primary-on-brand" : "text-tertiary")}>
              {time}
            </span>
          ) : null}
        </div>
      )}
      {reactions ? <div className="relative -mt-md px-md">{reactions}</div> : null}
    </div>
  )
}

type BubbleGroupProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Cả nhóm là tin mình gửi (canh phải, nền brand). */
  sent?: boolean
  /** Tên người gửi phía trên (Figma showName, chat nhóm): Text xs Medium, text-tertiary. Cũng là tên của nhóm (role group). */
  name?: React.ReactNode
  /** Tên đọc của nhóm khi không hiện name, ví dụ "Tin của Minh Tú". */
  "aria-label"?: string
  /** Avatar xs đặt ở đáy chuỗi, chỉ cho tin nhận (Figma showAvatar). */
  avatar?: React.ReactNode
  /** Dòng trạng thái dưới tin cuối (Figma showStatus): chữ "Đã xem" kèm AvatarGroup người đã xem; Text xs, text-tertiary. */
  status?: React.ReactNode
}

/** Chuỗi tin liên tiếp của một người (Figma Message group): tên, avatar, các Bubble cách nhau 2 (tự đặt position), trạng thái. */
function BubbleGroup({ sent = false, name, avatar, status, className, children, ...props }: BubbleGroupProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<BubbleProps>[]
  const n = items.length
  const nameId = React.useId()
  const showAvatar = !sent && avatar != null
  // Tên, trạng thái thụt vào 32 khi có avatar (Figma), không thì 12 cho thẳng chữ trong bong bóng.
  const inset = sent ? "pe-xl" : showAvatar ? "ps-5xl" : "ps-xl"
  const labelled = name != null || props["aria-label"] != null
  return (
    <BubbleGroupContext.Provider value={{ sent }}>
      <div
        data-slot="bubble-group"
        data-sent={sent || undefined}
        role={labelled ? "group" : undefined}
        aria-labelledby={name != null ? nameId : undefined}
        className={cn("flex flex-col gap-xs", sent ? "items-end" : "items-start", className)}
        {...props}
      >
        {name != null ? (
          <div id={nameId} data-slot="bubble-group-name" className={cn("text-xs font-medium text-tertiary", inset)}>
            {asWritten(name)}
          </div>
        ) : null}
        <div className={cn("flex max-w-full items-end gap-md", sent && "self-end")}>
          {showAvatar ? (
            <span data-slot="bubble-group-avatar" className="flex shrink-0">
              {avatar}
            </span>
          ) : null}
          <div data-slot="bubble-group-messages" className={cn("flex min-w-0 flex-col gap-xxs", sent ? "items-end" : "items-start")}>
            {items.map((child, i) =>
              child.props.position
                ? child
                : React.cloneElement(child, {
                    position: n === 1 ? "single" : i === 0 ? "first" : i === n - 1 ? "last" : "middle",
                  })
            )}
          </div>
        </div>
        {status != null ? (
          <div data-slot="bubble-group-status" className={cn("flex items-center gap-xs text-xs text-tertiary", sent ? "" : inset)}>
            {status}
          </div>
        ) : null}
      </div>
    </BubbleGroupContext.Provider>
  )
}

/** Hàng cảm xúc dưới bong bóng: các BubbleReaction cách nhau 2. */
function BubbleReactions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-reactions" className={cn("flex flex-wrap gap-xxs", className)} {...props} />
}

type BubbleReactionProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Mình đã thả cảm xúc này: nền bg-brand-primary, viền border-brand (aria-pressed). */
  selected?: boolean
  /** Số người thả. */
  count?: number
  /** Cảm xúc: icon 16 hoặc ký tự. */
  children: React.ReactNode
  /** Tên đọc, ví dụ "Thích". Số đếm được đọc kèm. */
  accessibleLabel: string
}

/** Nút cảm xúc (Figma Reaction button): viên tròn đệm 8 và 4, viền 1 px, cao 24; bấm để thả hoặc bỏ. */
function BubbleReaction({ selected = false, count: people, accessibleLabel, className, children, ...props }: BubbleReactionProps) {
  const locale = useLocale()
  const count = people == null ? undefined : localeDigits(people, locale)
  return (
    <ButtonRoot
      suppressHydrationWarning
      data-slot="bubble-reaction"
      aria-pressed={selected}
      aria-label={count != null ? `${accessibleLabel}, ${count}` : accessibleLabel}
      className={cn(
        "inline-flex h-6 items-center gap-xs rounded-full px-md text-sm font-medium tabular-nums outline-none [&_svg]:size-4",
        "inset-ring transition-colors duration-100 motion-reduce:transition-none focus-visible:shadow-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        selected
          ? "bg-brand-primary text-brand-secondary inset-ring-(--color-border-brand) hover:text-brand-secondary-hover data-disabled:hover:text-brand-secondary forced-highlight"
          : "bg-secondary text-secondary inset-ring-(--color-border-secondary) hover:bg-secondary-hover data-disabled:hover:bg-secondary",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex">
        {children}
      </span>
      {count != null ? (
        <span aria-hidden suppressHydrationWarning>
          {count}
        </span>
      ) : null}
    </ButtonRoot>
  )
}

type BubbleReactionPickerProps = Omit<ToolbarPrimitive.Root.Props, "orientation"> & {
  /** Tên của thanh (role toolbar), mặc định "Pick a reaction". */
  "aria-label"?: string
  /** Có hàm này thì hiện nút + cuối thanh (Figma showAddButton) để mở bảng emoji đầy đủ. */
  onAddReaction?: () => void
  /** Tên nút +, mặc định "Add a reaction". */
  addLabel?: string
}

/** Thanh chọn cảm xúc nổi trên tin nhắn (Figma Reaction picker): viên bo full cao 48, đệm 4, khe 2, nền bg-primary, viền border-secondary, shadow-lg. Tab vào một lần, ← → đi giữa các cảm xúc. */
function BubbleReactionPicker({
  "aria-label": ariaLabel,
  onAddReaction,
  addLabel,
  className,
  children,
  ...props
}: BubbleReactionPickerProps) {
  const labels = useLabels("bubble", LABELS)
  return (
    <ToolbarPrimitive.Root
      data-slot="bubble-reaction-picker"
      aria-label={ariaLabel ?? labels.pick}
      className={cn(
        "inline-flex h-12 w-fit items-center gap-xxs rounded-full bg-primary p-xs shadow-lg inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    >
      {children}
      {onAddReaction ? (
        <ToolbarPrimitive.Button
          render={<IconButton icon={<PlusIcon />} accessibleLabel={addLabel ?? labels.add} hierarchy="tertiary" tooltip={false} className="rounded-full" />}
          onClick={onAddReaction}
        />
      ) : null}
    </ToolbarPrimitive.Root>
  )
}

type BubbleReactionPickerItemProps = Omit<ToolbarPrimitive.Button.Props, "children"> & {
  /** Cảm xúc mình đã thả: nền bg-brand-primary (aria-pressed). */
  selected?: boolean
  /** Cảm xúc: icon (24) hoặc ký tự. */
  children: React.ReactNode
  /** Tên đọc, ví dụ "Thích". */
  accessibleLabel: string
}

/** Một cảm xúc trong BubbleReactionPicker: ô tròn 40, icon 24; hover bg-primary-hover. */
function BubbleReactionPickerItem({ selected = false, accessibleLabel, className, children, ...props }: BubbleReactionPickerItemProps) {
  return (
    <ToolbarPrimitive.Button
      data-slot="bubble-reaction-picker-item"
      aria-pressed={selected}
      aria-label={accessibleLabel}
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full p-md text-xl leading-none outline-none [&_svg]:size-6",
        "text-fg-secondary transition-colors duration-100 motion-reduce:transition-none focus-visible:shadow-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        selected
          ? "bg-brand-primary text-fg-brand-primary forced-highlight"
          : "hover:bg-primary-hover data-disabled:hover:bg-transparent",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex">
        {children}
      </span>
    </ToolbarPrimitive.Button>
  )
}

export { Bubble, BubbleGroup, BubbleReaction, BubbleReactionPicker, BubbleReactionPickerItem, BubbleReactions }
export type {
  BubbleGroupProps,
  BubblePosition,
  BubbleProps,
  BubbleReactionPickerItemProps,
  BubbleReactionPickerProps,
  BubbleReactionProps,
  BubbleType,
}
