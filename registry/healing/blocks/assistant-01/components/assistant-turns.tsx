"use client"

import * as React from "react"
import ArrowRotateAnticlockwiseIcon from "@healing-icons/react/outline/arrow-rotate-anticlockwise"
import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"
import ThumbsDownIcon from "@healing-icons/react/outline/thumbs-down"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import type { Turn } from "@/registry/healing/blocks/assistant-01/components/use-assistant"
import { cn } from "@/registry/healing/lib/utils"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import {
  AssistantMessage,
  AssistantMessageAction,
  AssistantMessageActions,
} from "@/registry/healing/ui/assistant-message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from "@/registry/healing/ui/message-scroller"
import { Toggle } from "@/registry/healing/ui/toggle"

// Các lượt hỏi đáp: câu hỏi vừa gửi neo lên đầu khung, câu trả lời chạy chữ bên dưới. Đặt trong MessageScrollerProvider.

type AssistantTurnsProps = {
  turns: readonly Turn[]
  onRetry: () => void
  /** center: cột chữ rộng tối đa 720 giữa khung · left: đầy khung, cho bảng bên cạnh trang. */
  align?: "center" | "left"
}

const STATUS = {
  pending: "pending",
  streaming: "streaming",
  done: "default",
  stopped: "default",
  error: "error",
} as const

export function AssistantTurns({
  turns,
  onRetry,
  align = "center",
}: AssistantTurnsProps) {
  const column =
    align === "center" ? "mx-auto w-full max-w-180 px-2xl" : "px-3xl"
  const lastAnswer = React.useRef<HTMLElement>(null)

  // Câu gợi ý vừa bấm đã biến mất mà chưa chỗ nào nhận focus (màn cảm ứng) thì đưa về câu trả lời.
  React.useEffect(() => {
    if (document.activeElement === document.body)
      lastAnswer.current?.focus({ preventScroll: true })
  }, [turns.length])

  function retry() {
    onRetry()
    // Nút vừa bấm biến mất, giữ focus ở lượt đang trả lời lại.
    lastAnswer.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <MessageScroller className="min-h-0 flex-1">
        <MessageScrollerViewport
          aria-label="Conversation with the assistant"
          // Chừa chỗ thanh cuộn ở cả hai bên để cột chữ thẳng hàng với ô lời nhắc.
          className={cn(
            align === "center" && "[scrollbar-gutter:stable_both-edges]"
          )}
        >
          <MessageScrollerContent className="gap-4xl py-3xl">
            {turns.map((turn, i) => {
              const last = i === turns.length - 1
              return (
                <AssistantTurn
                  key={turn.id}
                  turn={turn}
                  column={column}
                  answerRef={last ? lastAnswer : undefined}
                  onRetry={last ? retry : undefined}
                />
              )
            })}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
      {/* Chữ chạy từng từ không được đọc lên; xong thì báo một câu. */}
      <p role="status" className="sr-only">
        {turns.at(-1)?.answer.status === "done" ? "Answer ready" : ""}
      </p>
    </>
  )
}

type AssistantTurnProps = {
  turn: Turn
  column: string
  /** Chỉ câu trả lời cuối có: nơi nhận focus, và hàm trả lời lại. */
  answerRef?: React.Ref<HTMLElement>
  onRetry?: () => void
}

/** Câu hỏi và câu trả lời của một lượt. memo: chữ đang chạy chỉ vẽ lại lượt của nó, hội thoại dài mấy cũng nhẹ như nhau. */
const AssistantTurn = React.memo(function AssistantTurn({
  turn: { id, prompt, files, answer },
  column,
  answerRef,
  onRetry,
}: AssistantTurnProps) {
  return (
    <>
      <MessageScrollerItem
        messageId={`prompt-${id}`}
        scrollAnchor
        className={column}
      >
        <AssistantMessage from="user">
          {files.length > 0 ? (
            <Attachments>
              {files.map((file) => (
                <Attachment
                  key={file.url}
                  type={file.kind === "image" ? "image" : "file"}
                  name={file.name}
                  size={file.size}
                  src={file.url}
                  href={file.url}
                  target="_blank"
                />
              ))}
            </Attachments>
          ) : null}
          {prompt}
        </AssistantMessage>
      </MessageScrollerItem>
      <MessageScrollerItem messageId={`answer-${id}`} className={column}>
        <AssistantMessage
          ref={answerRef}
          tabIndex={-1}
          from="assistant"
          status={STATUS[answer.status]}
          onRetry={onRetry}
          actions={<AnswerActions text={answer.text} onRetry={onRetry} />}
          className="outline-none"
        >
          {answer.text ? (
            <p dir="auto" className="whitespace-pre-line">
              {answer.text}
            </p>
          ) : null}
          {answer.status === "stopped" ? (
            <p className="text-sm text-tertiary">You stopped this answer.</p>
          ) : null}
        </AssistantMessage>
      </MessageScrollerItem>
    </>
  )
})

/** Sao chép, đánh giá, trả lời lại. Gửi đánh giá về máy chủ của bạn trong onClick. */
function AnswerActions({
  text,
  onRetry,
}: {
  text: string
  onRetry?: () => void
}) {
  const [copied, setCopied] = React.useState(false)
  const [rating, setRating] = React.useState<"up" | "down">()

  React.useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  return (
    <AssistantMessageActions className="-ms-sm">
      {text ? (
        <>
          <AssistantMessageAction
            icon={copied ? <CheckIcon /> : <CopyIcon />}
            accessibleLabel="Copy answer"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text)
                setCopied(true)
              } catch {
                setCopied(false)
              }
            }}
          />
          <Toggle
            size="xs"
            icon={<ThumbsUpIcon />}
            accessibleLabel="Good answer"
            pressed={rating === "up"}
            onPressedChange={(on) => setRating(on ? "up" : undefined)}
          />
          <Toggle
            size="xs"
            icon={<ThumbsDownIcon />}
            accessibleLabel="Bad answer"
            pressed={rating === "down"}
            onPressedChange={(on) => setRating(on ? "down" : undefined)}
          />
        </>
      ) : null}
      {onRetry ? (
        <AssistantMessageAction
          icon={<ArrowRotateAnticlockwiseIcon />}
          accessibleLabel="Try again"
          onClick={onRetry}
        />
      ) : null}
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </AssistantMessageActions>
  )
}
