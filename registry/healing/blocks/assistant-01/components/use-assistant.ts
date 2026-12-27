"use client"

import * as React from "react"

import { streamAnswer } from "@/registry/healing/blocks/assistant-01/components/stream-answer"
import type {
  Draft,
  PickedFile,
} from "@/registry/healing/blocks/chat-01/components/picked-files"

// Trạng thái một cuộc hội thoại với trợ lý AI: các lượt, câu đang trả lời, dừng, trả lời lại, bắt đầu cuộc mới.

export type Answer = {
  text: string
  /** pending: chưa có chữ · streaming: đang chạy chữ · stopped: người dùng bấm dừng. */
  status: "pending" | "streaming" | "done" | "stopped" | "error"
}

export type Turn = {
  id: number
  prompt: string
  files: readonly PickedFile[]
  answer: Answer
}

type StreamAnswer = (
  prompt: string,
  signal: AbortSignal
) => AsyncIterable<string>

export function useAssistant(stream: StreamAnswer = streamAnswer) {
  const [turns, setTurns] = React.useState<readonly Turn[]>([])
  const running = React.useRef<AbortController>(undefined)

  React.useEffect(() => () => running.current?.abort(), [])

  const setAnswer = (id: number, answer: Partial<Answer>) =>
    setTurns((all) =>
      all.map((turn) =>
        turn.id === id
          ? { ...turn, answer: { ...turn.answer, ...answer } }
          : turn
      )
    )

  async function run(id: number, prompt: string) {
    running.current?.abort()
    const controller = new AbortController()
    running.current = controller
    try {
      let text = ""
      for await (const chunk of stream(prompt, controller.signal)) {
        text += chunk
        setAnswer(id, { text, status: "streaming" })
      }
      setAnswer(id, { status: "done" })
    } catch {
      setAnswer(id, {
        status: controller.signal.aborted ? "stopped" : "error",
      })
    }
  }

  return {
    turns,
    busy: ["pending", "streaming"].includes(turns.at(-1)?.answer.status ?? ""),
    ask: ({ text, files }: Draft) => {
      const id = turns.length
      const answer: Answer = { text: "", status: "pending" }
      setTurns((all) => [...all, { id, prompt: text, files, answer }])
      void run(id, text)
    },
    /** Trả lời lại câu cuối, sau lỗi hoặc khi chưa ưng. */
    retry: () => {
      const last = turns.at(-1)
      if (!last) return
      setAnswer(last.id, { text: "", status: "pending" })
      void run(last.id, last.prompt)
    },
    stop: () => running.current?.abort(),
    reset: () => {
      running.current?.abort()
      for (const { files } of turns)
        for (const { url } of files) URL.revokeObjectURL(url)
      setTurns([])
    },
  }
}
