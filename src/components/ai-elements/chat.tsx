"use client"

import * as React from "react"
import { AssistantMessage } from "@/registry/healing/ui/assistant-message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/healing/ui/message-scroller"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  PromptInputAttachButton,
} from "@/registry/healing/ui/prompt-input"

type Turn = { id: string; from: "user" | "assistant"; text: string }

const START: Turn[] = [
  { id: "t1", from: "user", text: "Which plan fits a team of five?" },
  {
    id: "t2",
    from: "assistant",
    text: "Team. It covers up to ten people, and you can add seats later without changing plans.",
  },
]
const REPLY =
  "You can switch at any time. The remaining days on the current plan count toward the new one, so you only pay the difference."

/** memo: chữ đang chạy chỉ vẽ lại câu trả lời cuối, các lượt cũ đứng yên. */
const ChatTurn = React.memo(function ChatTurn({
  turn: { id, from, text },
  streaming,
}: {
  turn: Turn
  streaming: boolean
}) {
  return (
    <MessageScrollerItem messageId={id} scrollAnchor={from === "user"}>
      <AssistantMessage
        from={from}
        status={!text ? "pending" : streaming ? "streaming" : "default"}
      >
        {text ? <p>{text}</p> : undefined}
      </AssistantMessage>
    </MessageScrollerItem>
  )
})

/** Khung chat đủ phần: hội thoại cuộn theo câu trả lời, ô nhập có gửi và dừng. */
export function ChatDemo() {
  const [turns, setTurns] = React.useState(START)
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined)
  React.useEffect(() => () => clearInterval(timer.current), [])

  const stop = () => {
    clearInterval(timer.current)
    setStreaming(false)
  }
  const send = (text: string) => {
    const id = `t${turns.length + 1}`
    const replyId = `t${turns.length + 2}`
    setTurns((all) => [
      ...all,
      { id, from: "user", text },
      { id: replyId, from: "assistant", text: "" },
    ])
    setStreaming(true)
    const words = REPLY.split(" ")
    let count = 0
    timer.current = setInterval(() => {
      count += 1
      setTurns((all) =>
        all.map((turn) =>
          turn.id === replyId
            ? { ...turn, text: words.slice(0, count).join(" ") }
            : turn
        )
      )
      if (count === words.length) stop()
    }, 60)
  }

  return (
    <div className="flex h-120 w-full max-w-(--width-xl) flex-col gap-xl">
      <MessageScrollerProvider>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport aria-label="Conversation about plans">
            <MessageScrollerContent className="gap-4xl py-md">
              {turns.map((turn, i) => (
                <ChatTurn
                  key={turn.id}
                  turn={turn}
                  streaming={streaming && i === turns.length - 1}
                />
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <PromptInput onSubmit={send}>
        <PromptInputTextarea placeholder="Ask about plans" />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton />
          </PromptInputTools>
          <PromptInputSubmit
            status={streaming ? "streaming" : "ready"}
            onStop={stop}
          />
        </PromptInputFooter>
      </PromptInput>
    </div>
  )
}
