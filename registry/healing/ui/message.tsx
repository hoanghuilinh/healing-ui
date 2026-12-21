"use client"

import * as React from "react"
import {
  CheckDoubleIcon,
  CheckIcon,
  CircleWarningIcon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

// Figma: Message 1242:996 (type 9 × sent 2 × actionsPanel 2), .Message action panel, .Message action button, .Message status icon.
// Bảng ánh xạ: docs/mapping/message.md. Tin dạng dòng (tên, giờ, khung viền) cho kênh nhóm, hỗ trợ; chat kiểu Messenger dùng Bubble.

type MessageStatus = "unread" | "read" | "failed"

const STATUS: Record<
  MessageStatus,
  { icon: React.ReactNode; label: string; color: string }
> = {
  unread: { icon: <CheckIcon />, label: "Đã gửi", color: "text-fg-quaternary" },
  read: {
    icon: <CheckDoubleIcon />,
    label: "Đã xem",
    color: "text-fg-brand-secondary",
  },
  failed: {
    icon: <CircleWarningIcon />,
    label: "Gửi lỗi",
    color: "text-fg-error-primary",
  },
}

type MessageProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** Tin mình gửi: không avatar, khung nền bg-primary, góc trên phải vuông. */
  sent?: boolean
  /** Tên người gửi: Text sm Medium, text-secondary. Cũng là tên của article. */
  name: React.ReactNode
  /** Giờ gửi: Text xs, text-tertiary. Chuỗi hiển thị; đặt dateTime để máy đọc được. */
  time?: React.ReactNode
  /** Giá trị máy đọc của giờ (thuộc tính dateTime của thẻ time), ví dụ "2026-12-17T09:41". */
  dateTime?: string
  /** Trạng thái gửi cạnh giờ, chỉ tin gửi (Figma showStatusIcon): unread một dấu, read hai dấu brand, failed cảnh báo đỏ. */
  status?: MessageStatus
  /** Avatar md 32 bên trái, chỉ tin nhận. */
  avatar?: React.ReactNode
  /** Đang soạn (Figma type writing): khung ba chấm, không có giờ và nội dung. */
  typing?: boolean
  /** Hàng cảm xúc dưới khung (Figma showReactions), ví dụ BubbleReactions. */
  reactions?: React.ReactNode
  /** Cụm thao tác hiện khi rê chuột hoặc focus vào tin (Figma actionsPanel): MessageActions. */
  actions?: React.ReactNode
  /** Nội dung trong khung: chữ, MessageReply, tệp, ảnh. */
  children?: React.ReactNode
}

/** Một tin dạng dòng: avatar, tên và giờ, khung viền bo 8 (góc phía người gửi vuông), cảm xúc, thao tác khi rê chuột. */
function Message({
  sent = false,
  name,
  time,
  dateTime,
  status,
  avatar,
  typing = false,
  reactions,
  actions,
  className,
  children,
  ...props
}: MessageProps) {
  const nameId = React.useId()
  const st = sent && status ? STATUS[status] : null
  return (
    <article
      data-slot="message"
      data-sent={sent || undefined}
      aria-labelledby={nameId}
      className={cn("group/message flex w-full items-start gap-xl", className)}
      {...props}
    >
      {!sent && avatar != null ? (
        <span data-slot="message-avatar" className="flex shrink-0">
          {avatar}
        </span>
      ) : null}
      <div
        data-slot="message-content"
        className="flex min-w-0 flex-1 flex-col gap-sm"
      >
        <header
          data-slot="message-header"
          className="flex min-h-5 items-center gap-md"
        >
          <span
            id={nameId}
            className="min-w-0 flex-1 truncate text-sm font-medium text-secondary"
          >
            {name}
          </span>
          {!typing && (time != null || st) ? (
            <span className="flex shrink-0 items-center gap-xxs text-xs text-tertiary">
              {time != null ? <time dateTime={dateTime}>{time}</time> : null}
              {st ? (
                <span
                  role="img"
                  aria-label={st.label}
                  className={cn("flex [&_svg]:size-4", st.color)}
                >
                  {st.icon}
                </span>
              ) : null}
            </span>
          ) : null}
        </header>
        <div className="relative flex flex-col items-start">
          {typing ? (
            <div
              data-slot="message-body"
              role="status"
              aria-label="Đang soạn tin"
              className="flex items-center gap-xs rounded-md rounded-tl-none bg-secondary p-lg inset-ring inset-ring-(--color-border-secondary)"
            >
              {[
                ["bg-fg-tertiary", "items-end"],
                ["bg-fg-quaternary", "items-start"],
                ["bg-fg-tertiary", "items-end"],
              ].map(([bg, align], i) => (
                <span key={i} aria-hidden className={cn("flex h-2", align)}>
                  <span
                    className={cn(
                      "size-1 rounded-full motion-safe:animate-pulse",
                      bg
                    )}
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                </span>
              ))}
            </div>
          ) : (
            <div
              data-slot="message-body"
              className={cn(
                "flex w-full flex-col gap-sm rounded-md px-xl py-md text-md wrap-break-word text-primary inset-ring inset-ring-(--color-border-secondary)",
                sent
                  ? "rounded-tr-none bg-primary"
                  : "rounded-tl-none bg-secondary"
              )}
            >
              {children}
            </div>
          )}
          {actions != null && !typing ? (
            <div
              data-slot="message-actions-anchor"
              className="absolute right-md -bottom-3xl z-10 opacity-0 transition-opacity duration-100 group-focus-within/message:opacity-100 group-hover/message:opacity-100 motion-reduce:transition-none"
            >
              {actions}
            </div>
          ) : null}
        </div>
        {reactions != null && !typing ? (
          <div
            data-slot="message-reactions"
            className="flex justify-end [&_[data-slot=bubble-reactions]]:gap-xs"
          >
            {reactions}
          </div>
        ) : null}
      </div>
    </article>
  )
}

/** Trích tin được trả lời trong khung (Figma type message-reply): viền trái 3 px border-brand, Text sm, text-tertiary; nền ngược với khung (tin nhận bg-primary, tin gửi bg-secondary). */
function MessageReply({
  className,
  ...props
}: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="message-reply"
      className={cn(
        "w-full rounded-md bg-primary px-xl py-md text-sm text-tertiary group-data-sent/message:bg-secondary",
        "shadow-[inset_3px_0_0_var(--color-border-brand),inset_0_0_0_1px_var(--color-border-secondary)]",
        className
      )}
      {...props}
    />
  )
}

/** Cụm thao tác của tin (Figma .Message action panel): luôn ở chế độ tối (Figma ghim mode Dark), nền bg-primary-alt, bo 8, đệm 6 và 8, khe 6, shadow-xl. Cần aria-label. */
function MessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-actions"
      data-theme="dark"
      role="toolbar"
      className={cn(
        "flex items-center gap-sm rounded-md bg-primary-alt px-md py-sm shadow-xl",
        className
      )}
      {...props}
    />
  )
}

type MessageActionProps = Omit<
  React.ComponentProps<"button">,
  "children" | "aria-label"
> & {
  /** Icon 16 từ @healing-icons/react. */
  icon: React.ReactNode
  /** Tên đọc (bắt buộc), ví dụ "Trả lời". */
  accessibleLabel: string
}

/** Một nút trong MessageActions (Figma .Message action button): ô 20, icon 16 fg-quaternary, hover fg-quaternary-hover. */
function MessageAction({
  icon,
  accessibleLabel,
  className,
  ...props
}: MessageActionProps) {
  return (
    <button
      type="button"
      data-slot="message-action"
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className={cn(
        "inline-flex size-5 items-center justify-center rounded-xs p-xxs text-fg-quaternary outline-none [&_svg]:size-4",
        "transition-colors duration-100 hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex">
        {icon}
      </span>
    </button>
  )
}

export { Message, MessageAction, MessageActions, MessageReply }
export type { MessageActionProps, MessageProps, MessageStatus }
