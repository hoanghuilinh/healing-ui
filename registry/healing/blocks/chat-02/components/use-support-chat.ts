"use client"

import * as React from "react"

// Hội thoại của khung hỗ trợ. Câu trả lời ở đây là mẫu: thay reply() bằng lời gọi tới máy chủ hoặc trợ lý AI của bạn.

export type SupportMessage = {
  id: number
  from: "support" | "visitor"
  text: string
}

const WELCOME: SupportMessage = {
  id: 0,
  from: "support",
  text: "Hi there! Ask us anything about your orders, billing or account.",
}

const ANSWERS = {
  "Where is my order?":
    "Your latest order left our warehouse this morning. It should arrive on Thursday.",
  "Can I change my plan?":
    "Yes. Open Settings, then Billing, and pick a new plan. It starts with your next invoice.",
  "I'd like to talk to a person":
    "Sure, I'm passing this chat to a teammate. You'll hear back in about 5 minutes.",
}

/** Câu hỏi hay gặp, hiện cho tới khi khách gửi tin đầu tiên. */
export const SUGGESTIONS = Object.keys(ANSWERS)

const FALLBACK =
  "Thanks for the details. Someone from our team will reply here shortly."

function reply(text: string) {
  return ANSWERS[text as keyof typeof ANSWERS] ?? FALLBACK
}

const TYPING_MS = 1200

/** Khung đang đóng mà có trả lời thì tăng số tin mới; mở khung là xem hết. */
export function useSupportChat(defaultOpen: boolean) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [messages, setMessages] = React.useState([WELCOME])
  const [unread, setUnread] = React.useState(0)
  // Số câu trả lời đang chờ: khách có thể gửi liền mấy tin.
  const [pending, setPending] = React.useState(0)
  const openRef = React.useRef(defaultOpen)
  const timers = React.useRef(new Set<number>())

  React.useEffect(() => {
    const running = timers.current
    return () => running.forEach((id) => window.clearTimeout(id))
  }, [])

  const add = (from: SupportMessage["from"], text: string) =>
    setMessages((all) => [...all, { id: all.length, from, text }])

  return {
    open,
    messages,
    unread,
    typing: pending > 0,
    setOpen: (next: boolean) => {
      openRef.current = next
      setOpen(next)
      if (next) setUnread(0)
    },
    send: (text: string) => {
      add("visitor", text)
      setPending((n) => n + 1)
      const id = window.setTimeout(() => {
        timers.current.delete(id)
        setPending((n) => n - 1)
        add("support", reply(text))
        if (!openRef.current) setUnread((n) => n + 1)
      }, TYPING_MS)
      timers.current.add(id)
    },
  }
}
