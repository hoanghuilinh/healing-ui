"use client"

import * as React from "react"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import Sparkle2Icon from "@healing-icons/react/fill/sparkle-2"

import { withLocaleDigits } from "@/registry/healing/lib/digits"
import { InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { toolbarKeys } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility, type ButtonUtilityProps } from "@/registry/healing/ui/button-utility"

// Figma Assistant message (18368:1931), .Message branch (18367:1781). Bảng ánh xạ: docs/mapping/assistant-message.md.
// Một lượt hội thoại với trợ lý AI: user là bong bóng canh phải, assistant là chữ trần rộng hết cột.

const LABELS = {
  you: "You said",
  assistant: "Assistant said",
  sending: "Sending…",
  thinking: "Thinking…",
  error: "Something went wrong.",
  retry: "Retry",
  actions: "Message actions",
  versions: "Response versions",
  previous: "Previous response",
  next: "Next response",
  version: (current: number, count: number) => `Response ${current} of ${count}`,
}

type AssistantMessageFrom = "user" | "assistant"
type AssistantMessageStatus = "default" | "pending" | "streaming" | "error"

/** Khung hội thoại: role log, báo lượt mới (aria-live polite, chỉ phần thêm vào). */
function AssistantConversation({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      data-slot="assistant-conversation"
      className={cn("flex w-full flex-col gap-4xl", className)}
      {...props}
    />
  )
}

type AssistantMessageProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** user: lời nhắc (bong bóng canh phải) · assistant: câu trả lời (chữ trần). Figma role. */
  from: AssistantMessageFrom
  /**
   * default · pending (user: đang gửi; assistant: đang nghĩ, chưa có chữ) · streaming (assistant: chữ đang chạy tới, chưa hiện
   * hàng hành động) · error (chữ lỗi và nút Retry).
   */
  status?: AssistantMessageStatus
  /** Nội dung: chữ và phần tuỳ ý (Code block, danh sách, ảnh). Figma message, slot content. */
  children?: React.ReactNode
  /** Hàng hành động (AssistantMessageActions). Chỉ hiện ở default. */
  actions?: React.ReactNode
  /** Chuyển phiên bản trả lời (AssistantMessageBranch), đứng trước hàng hành động. */
  branch?: React.ReactNode
  sendingText?: string
  thinkingText?: string
  errorText?: string
  /** Có thì hiện nút Retry khi error. */
  onRetry?: () => void
  retryLabel?: string
  /** Tên ẩn của lượt. Mặc định "You said", "Assistant said". */
  label?: string
}

function AssistantMessage({
  from,
  status = "default",
  children,
  actions,
  branch,
  sendingText,
  thinkingText,
  errorText,
  onRetry,
  retryLabel,
  label,
  className,
  ...props
}: AssistantMessageProps) {
  const labels = useLabels("assistant-message", LABELS)
  const user = from === "user"
  const thinking = !user && status === "pending"
  // Trình đọc màn hình chờ hết câu, không đọc từng chữ.
  const busy = thinking || status === "streaming"
  const toolbar = status === "default" && (!!branch || !!actions)
  return (
    <article
      data-slot="assistant-message"
      data-from={from}
      data-status={status}
      aria-label={label ?? (user ? labels.you : labels.assistant)}
      aria-busy={busy || undefined}
      className={cn("flex w-full flex-col gap-md", user ? "items-end" : "items-start", className)}
      {...props}
    >
      {thinking ? (
        <div className="flex items-center gap-md text-md text-tertiary">
          <Sparkle2Icon aria-hidden className="size-5 shrink-0 text-fg-brand-secondary" />
          {thinkingText ?? labels.thinking}
        </div>
      ) : (
        <div
          data-slot="assistant-message-body"
          className={cn(
            // Vài đoạn văn không qua Typeset: cách nhau 16 (gap 8 cộng 8), bằng cỡ chữ.
            "flex min-w-0 flex-col gap-md text-md text-primary [&>:is(p,ul,ol)+:is(p,ul,ol)]:mt-md",
            user ? "max-w-[min(100%,560px)] rounded-4xl bg-secondary forced-edge px-2xl py-xl break-words whitespace-pre-wrap" : "w-full"
          )}
        >
          {/* Mỗi đoạn người dùng gõ đọc theo ngôn ngữ của đoạn đó. */}
          <InlineText dir="auto" className="min-w-0 [unicode-bidi:plaintext]">
            {children}
          </InlineText>
        </div>
      )}
      {user && status === "pending" ? <p className="text-xs text-tertiary">{sendingText ?? labels.sending}</p> : null}
      {status === "error" ? (
        // Lời báo dài: chữ xuống dòng cạnh nút, hẹp quá thì nút xuống hàng dưới; icon luôn ở dòng chữ đầu.
        <div role="alert" className={cn("flex max-w-full flex-wrap items-center gap-y-xs", user ? "gap-x-xs text-xs" : "gap-x-md text-sm")}>
          <span className={cn("flex max-w-max min-w-0 flex-[1_1_10rem] text-error-primary", user ? "gap-xs" : "gap-md")}>
            <CircleWarningIcon aria-hidden className={cn("h-lh shrink-0 text-fg-error-secondary", user ? "w-4" : "w-5")} />
            <span className="min-w-0">{errorText ?? labels.error}</span>
          </span>
          {onRetry ? (
            <Button size="2xs" hierarchy="secondary" onClick={onRetry}>
              {retryLabel ?? labels.retry}
            </Button>
          ) : null}
        </div>
      ) : null}
      {toolbar ? (
        <div data-slot="assistant-message-toolbar" className="flex items-center gap-xs">
          {branch}
          {actions}
        </div>
      ) : null}
    </article>
  )
}

/** Hàng hành động: role toolbar (Tab vào một lần, ← → đi giữa các nút), các nút cách 2. Figma slot actions. */
function AssistantMessageActions({ className, onKeyDown, ...props }: React.ComponentProps<"div">) {
  const labels = useLabels("assistant-message", LABELS)
  return (
    <div
      role="toolbar"
      aria-label={props["aria-labelledby"] ? undefined : (props["aria-label"] ?? labels.actions)}
      data-slot="assistant-message-actions"
      onKeyDown={(event) => {
        onKeyDown?.(event)
        toolbarKeys(event)
      }}
      // Toggle xs có icon 16, Button utility xs có icon 20: cùng một hàng thì cùng cỡ 20.
      className={cn("flex items-center gap-xxs [&_[data-slot=toggle]_svg]:size-5", className)}
      {...props}
    />
  )
}

/** Nút hành động: Button utility xs tertiary (Copy, Edit, Regenerate, More). Thích, không thích: Toggle size xs icon. */
function AssistantMessageAction({ size = "xs", hierarchy = "tertiary", ...props }: ButtonUtilityProps) {
  return <ButtonUtility size={size} hierarchy={hierarchy} {...props} />
}

type AssistantMessageBranchProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Phiên bản đang xem, đếm từ 1. */
  current: number
  count: number
  onPrevious?: () => void
  onNext?: () => void
  previousLabel?: string
  nextLabel?: string
  /** Chữ đọc cho số thứ tự. Mặc định "Response {current} of {count}". */
  formatLabel?: (current: number, count: number) => string
}

/** Chuyển giữa các phiên bản trả lời (Figma .Message branch): nút trước, "1/3", nút sau. */
function AssistantMessageBranch({
  current,
  count,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  formatLabel,
  className,
  ...props
}: AssistantMessageBranchProps) {
  const labels = useLabels("assistant-message", LABELS)
  const locale = useLocale()
  return (
    <div
      role="group"
      aria-label={props["aria-label"] ?? labels.versions}
      data-slot="assistant-message-branch"
      className={cn("flex items-center gap-xxs", className)}
      {...props}
    >
      <ButtonUtility size="xs" hierarchy="tertiary" icon={<ChevronLeftIcon className="rtl:-scale-x-100" />} accessibleLabel={previousLabel ?? labels.previous} disabled={current <= 1} onClick={onPrevious} />
      <span className="text-sm text-tertiary tabular-nums">
        <span aria-hidden suppressHydrationWarning>
          {withLocaleDigits(`${current}/${count}`, locale)}
        </span>
        <span className="sr-only" aria-live="polite">
          {(formatLabel ?? labels.version)(current, count)}
        </span>
      </span>
      <ButtonUtility size="xs" hierarchy="tertiary" icon={<ChevronRightIcon className="rtl:-scale-x-100" />} accessibleLabel={nextLabel ?? labels.next} disabled={current >= count} onClick={onNext} />
    </div>
  )
}

export { AssistantConversation, AssistantMessage, AssistantMessageAction, AssistantMessageActions, AssistantMessageBranch }
export type { AssistantMessageBranchProps, AssistantMessageFrom, AssistantMessageProps, AssistantMessageStatus }
