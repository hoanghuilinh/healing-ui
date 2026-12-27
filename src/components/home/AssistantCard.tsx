"use client"

import * as React from "react"

import {
  AssistantConversation,
  AssistantMessage,
} from "@/registry/healing/ui/assistant-message"
import { Card, CardContent } from "@/registry/healing/ui/card"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/healing/ui/prompt-input"

// Câu trả lời soạn sẵn, không gọi máy chủ nào: nói rõ điều đó ngay trong câu.
const REPLY =
  "Đây là câu trả lời mẫu, chạy ngay trong trang để bạn xem lúc chữ đang hiện ra. Trong ứng dụng của bạn, onSubmit nhận câu hỏi, còn status của nút gửi báo câu trả lời đang chạy.".split(
    " "
  )

type Turn = { question: string; shown: number; stopped: boolean }

/** Khung hỏi đáp với trợ lý AI: gõ câu hỏi thì câu trả lời mẫu chạy ra từng chữ, bấm Dừng được. */
export function AssistantCard({ className }: { className?: string }) {
  const [turn, setTurn] = React.useState<Turn>()
  const streaming = !!turn && !turn.stopped && turn.shown < REPLY.length

  React.useEffect(() => {
    if (!streaming) return
    const timer = setInterval(
      () => setTurn((now) => now && { ...now, shown: now.shown + 1 }),
      50
    )
    return () => clearInterval(timer)
  }, [streaming])

  return (
    <Card className={className}>
      <CardContent className="flex-1 gap-3xl">
        <AssistantConversation
          aria-label="Hỏi đáp mẫu"
          className="min-h-56 gap-2xl"
        >
          {turn ? (
            <React.Fragment key={turn.question}>
              <AssistantMessage from="user">{turn.question}</AssistantMessage>
              <AssistantMessage
                from="assistant"
                status={
                  turn.shown === 0
                    ? "pending"
                    : streaming
                      ? "streaming"
                      : "default"
                }
              >
                {turn.shown > 0 && REPLY.slice(0, turn.shown).join(" ")}
              </AssistantMessage>
            </React.Fragment>
          ) : (
            <>
              <AssistantMessage from="user">
                Đổi màu thương hiệu cho cả ứng dụng thế nào?
              </AssistantMessage>
              <AssistantMessage from="assistant">
                <p>
                  Đặt{" "}
                  <code className="rounded-sm bg-tertiary px-xs font-mono text-sm">
                    data-brand=&quot;violet&quot;
                  </code>{" "}
                  lên thẻ html. Nút, ô nhập, biểu đồ đều đổi theo, ở cả giao
                  diện sáng và tối.
                </p>
              </AssistantMessage>
            </>
          )}
        </AssistantConversation>
        <PromptInput
          className="mt-auto"
          onSubmit={(question) =>
            setTurn({ question, shown: 0, stopped: false })
          }
        >
          <PromptInputTextarea rows={1} placeholder="Thử hỏi một câu…" />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit
              status={streaming ? "streaming" : "ready"}
              onStop={() => setTurn((now) => now && { ...now, stopped: true })}
            />
          </PromptInputFooter>
        </PromptInput>
      </CardContent>
    </Card>
  )
}
