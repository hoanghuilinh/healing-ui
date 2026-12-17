"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, CircleWarningIcon } from "@healing-icons/react"
import { Sparkle2Icon } from "@healing-icons/react/fill"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility, type ButtonUtilityProps } from "@/registry/healing/ui/button-utility"

// Figma Assistant message (18368:1931), .Message branch (18367:1781). Bảng ánh xạ: docs/mapping/assistant-message.md.
// Một lượt hội thoại với trợ lý AI: user là bong bóng canh phải, assistant là chữ trần rộng hết cột.

type AssistantMessageFrom = "user" | "assistant"
type AssistantMessageStatus = "default" | "pending" | "error"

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
  /** default · pending (user: đang gửi; assistant: đang nghĩ, chưa có chữ) · error (chữ lỗi và nút Retry). */
  status?: AssistantMessageStatus
  /** Nội dung: chữ và phần tuỳ ý (Code block, danh sách, ảnh). Figma message, slot content. */
  children?: React.ReactNode
  /** Hàng hành động (AssistantMessageActions). Ẩn khi pending, error. */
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
  sendingText = "Sending…",
  thinkingText = "Thinking…",
  errorText = "Something went wrong.",
  onRetry,
  retryLabel = "Retry",
  label,
  className,
  ...props
}: AssistantMessageProps) {
  const user = from === "user"
  const thinking = !user && status === "pending"
  const toolbar = status === "default" && (branch || actions)
  return (
    <article
      data-slot="assistant-message"
      data-from={from}
      data-status={status}
      aria-label={label ?? (user ? "You said" : "Assistant said")}
      aria-busy={thinking || undefined}
      className={cn("flex w-full flex-col gap-md", user ? "items-end" : "items-start", className)}
      {...props}
    >
      {thinking ? (
        <div className="flex items-center gap-md text-md text-tertiary">
          <Sparkle2Icon aria-hidden className="size-5 shrink-0 text-fg-brand-secondary" />
          {thinkingText}
        </div>
      ) : (
        <div
          data-slot="assistant-message-body"
          className={cn(
            "flex min-w-0 flex-col gap-md text-md text-primary",
            user ? "max-w-[min(100%,560px)] rounded-4xl bg-secondary px-2xl py-xl break-words whitespace-pre-wrap" : "w-full"
          )}
        >
          {children}
        </div>
      )}
      {user && status === "pending" ? <p className="text-xs text-tertiary">{sendingText}</p> : null}
      {status === "error" ? (
        <div role="alert" className={cn("flex items-center", user ? "gap-xs" : "gap-md")}>
          <CircleWarningIcon aria-hidden className={cn("shrink-0 text-fg-error-secondary", user ? "size-4" : "size-5")} />
          <span className={cn("text-error-primary", user ? "text-xs" : "text-sm")}>{errorText}</span>
          {onRetry ? (
            <Button size="2xs" hierarchy="secondary" onClick={onRetry}>
              {retryLabel}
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

/** Hàng hành động: role toolbar, các nút cách 2. Figma slot actions. */
function AssistantMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="toolbar"
      aria-label={props["aria-labelledby"] ? undefined : (props["aria-label"] ?? "Message actions")}
      data-slot="assistant-message-actions"
      className={cn("flex items-center gap-xxs", className)}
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
  previousLabel = "Previous response",
  nextLabel = "Next response",
  formatLabel = (c, n) => `Response ${c} of ${n}`,
  className,
  ...props
}: AssistantMessageBranchProps) {
  return (
    <div
      role="group"
      aria-label={props["aria-label"] ?? "Response versions"}
      data-slot="assistant-message-branch"
      className={cn("flex items-center gap-xxs", className)}
      {...props}
    >
      <ButtonUtility size="xs" hierarchy="tertiary" icon={<ChevronLeftIcon />} accessibleLabel={previousLabel} disabled={current <= 1} onClick={onPrevious} />
      <span className="text-sm text-tertiary tabular-nums">
        <span aria-hidden>
          {current}/{count}
        </span>
        <span className="sr-only" aria-live="polite">
          {formatLabel(current, count)}
        </span>
      </span>
      <ButtonUtility size="xs" hierarchy="tertiary" icon={<ChevronRightIcon />} accessibleLabel={nextLabel} disabled={current >= count} onClick={onNext} />
    </div>
  )
}

export { AssistantConversation, AssistantMessage, AssistantMessageAction, AssistantMessageActions, AssistantMessageBranch }
export type { AssistantMessageBranchProps, AssistantMessageFrom, AssistantMessageProps, AssistantMessageStatus }
