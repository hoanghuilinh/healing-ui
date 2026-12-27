"use client"

import * as React from "react"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsIcon from "@healing-icons/react/outline/dots"
import PenIcon from "@healing-icons/react/outline/pen"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import ThumbsDownIcon from "@healing-icons/react/outline/thumbs-down"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import {
  AssistantConversation,
  AssistantMessage,
  AssistantMessageAction,
  AssistantMessageActions,
  AssistantMessageBranch,
} from "@/registry/healing/ui/assistant-message"
import { Toggle } from "@/registry/healing/ui/toggle"

const VERSIONS = [
  "Healing UI là thư viện component dựng từ design system Figma của Linh.",
  "Healing UI gồm component React, token và trang tài liệu, phát hành qua shadcn registry.",
  "Đó là bộ component dùng chung cho dev và designer, một nguồn cho style, tên và API.",
]

export function UserActions() {
  return (
    <AssistantMessageActions>
      <AssistantMessageAction icon={<CopyIcon />} accessibleLabel="Copy" />
      <AssistantMessageAction icon={<PenIcon />} accessibleLabel="Edit" />
    </AssistantMessageActions>
  )
}

export function AssistantActions({ onRegenerate }: { onRegenerate?: () => void }) {
  const [vote, setVote] = React.useState<"good" | "bad" | null>(null)
  return (
    <AssistantMessageActions>
      <Toggle size="xs" icon={<ThumbsUpIcon />} accessibleLabel="Good response" pressed={vote === "good"} onPressedChange={(p) => setVote(p ? "good" : null)} />
      <Toggle size="xs" icon={<ThumbsDownIcon />} accessibleLabel="Bad response" pressed={vote === "bad"} onPressedChange={(p) => setVote(p ? "bad" : null)} />
      <AssistantMessageAction icon={<RefreshIcon />} accessibleLabel="Regenerate" onClick={onRegenerate} />
      <AssistantMessageAction icon={<CopyIcon />} accessibleLabel="Copy" />
      <AssistantMessageAction icon={<DotsIcon />} accessibleLabel="More" />
    </AssistantMessageActions>
  )
}

/** Hội thoại: tạo lại câu trả lời thêm phiên bản (1/3), lỗi có nút Retry. */
export function ConversationDemo() {
  const [count, setCount] = React.useState(1)
  const [current, setCurrent] = React.useState(1)
  const [thinking, setThinking] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const regenerate = () => {
    if (count >= VERSIONS.length) return
    setThinking(true)
    timer.current = setTimeout(() => {
      setThinking(false)
      setCount((c) => c + 1)
      setCurrent(count + 1)
    }, 1200)
  }
  return (
    <AssistantConversation className="max-w-(--width-3xl)">
      <AssistantMessage from="user" actions={<UserActions />}>
        Healing UI là gì?
      </AssistantMessage>
      {thinking ? (
        <AssistantMessage from="assistant" status="pending" />
      ) : (
        <AssistantMessage
          from="assistant"
          branch={count > 1 ? <AssistantMessageBranch current={current} count={count} onPrevious={() => setCurrent((c) => c - 1)} onNext={() => setCurrent((c) => c + 1)} /> : undefined}
          actions={<AssistantActions onRegenerate={regenerate} />}
        >
          <p>{VERSIONS[current - 1]}</p>
        </AssistantMessage>
      )}
    </AssistantConversation>
  )
}

/** Trạng thái: đang gửi, đang nghĩ, lỗi. */
export function StatesDemo() {
  return (
    <div className="flex w-full max-w-(--width-3xl) flex-col gap-4xl">
      <AssistantMessage from="user" status="pending">
        Message text goes here.
      </AssistantMessage>
      <AssistantMessage from="user" status="error" onRetry={() => {}}>
        Message text goes here.
      </AssistantMessage>
      <AssistantMessage from="assistant" status="pending" />
      <AssistantMessage from="assistant" status="error" onRetry={() => {}}>
        <p>Message text goes here.</p>
      </AssistantMessage>
    </div>
  )
}
