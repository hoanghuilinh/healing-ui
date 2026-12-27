"use client"

import * as React from "react"

import {
  CONVERSATIONS,
  type ChatMessage,
  type Conversation,
  type MessageContent,
} from "@/registry/healing/blocks/chat-01/components/conversations"
import {
  EMPTY_DRAFT,
  type Draft,
} from "@/registry/healing/blocks/chat-01/components/picked-files"

// Trạng thái của hộp thư: mở, gửi, đánh dấu chưa đọc, tin nháp của từng cuộc trò chuyện. Nối máy chủ thì thay các hàm ở đây.

const now = () =>
  new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  })

/** Ảnh, video chọn cùng lúc gửi thành một lưới; tệp khác mỗi tệp một thẻ; chữ gửi sau cùng. */
function contentsOf({ text, files }: Draft): MessageContent[] {
  const media = files.filter((file) => file.kind !== "file")
  return [
    ...(media.length > 0
      ? [
          {
            type: "media" as const,
            items: media.map((file) => ({
              alt: file.name,
              kind: file.kind === "video" ? ("video" as const) : undefined,
              src: file.url,
            })),
          },
        ]
      : []),
    ...files
      .filter((file) => file.kind === "file")
      .map(({ name, size, url }) => ({
        type: "file" as const,
        name,
        size,
        href: url,
      })),
    ...(text.trim() ? [{ type: "text" as const, text: text.trim() }] : []),
  ]
}

export function useInbox(initialId: string) {
  const [conversations, setConversations] =
    React.useState<readonly Conversation[]>(CONVERSATIONS)
  const [selectedId, setSelectedId] = React.useState(initialId)
  // Tin nháp nằm trong ô soạn, ở đây chỉ cất để mở lại: gõ một phím không vẽ lại danh sách và cả hội thoại.
  const drafts = React.useRef<Record<string, Draft>>({})

  const selected = conversations.find((c) => c.id === selectedId)!
  const patch = (id: string, change: (c: Conversation) => Conversation) =>
    setConversations((all) => all.map((c) => (c.id === id ? change(c) : c)))

  /** Thêm tin của mình; cuộc trò chuyện vừa có tin mới lên đầu danh sách. */
  function add(contents: MessageContent[]) {
    if (contents.length === 0) return
    const time = now()
    setConversations((all) => {
      const target = all.find((c) => c.id === selectedId)!
      const messages = contents.map((content, i): ChatMessage => ({
        id: `${selectedId}-${target.messages.length + i}`,
        day: "Today",
        time,
        ...content,
      }))
      return [
        {
          ...target,
          read: false,
          messages: [...target.messages, ...messages],
        },
        ...all.filter((c) => c !== target),
      ]
    })
  }

  return {
    conversations,
    selected,
    getDraft: () => drafts.current[selectedId] ?? EMPTY_DRAFT,
    keepDraft(draft: Draft) {
      drafts.current[selectedId] = draft
    },
    open(id: string) {
      setSelectedId(id)
      patch(id, (c) => ({ ...c, unread: 0 }))
    },
    /** Mở cuộc trò chuyện mới, chưa có tin nào. */
    start(name: string) {
      setConversations((all) => [
        { id: name, name, unread: 0, messages: [] },
        ...all,
      ])
      setSelectedId(name)
    },
    send: (draft: Draft) => add(contentsOf(draft)),
    /** Gửi ngay một tin không qua ô soạn: nhãn dán, cuộc gọi. */
    add: (content: MessageContent) => add([content]),
    toggleLove: (messageId: string) =>
      patch(selectedId, (c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.id === messageId ? { ...m, loved: !m.loved } : m
        ),
      })),
    markUnread: () => patch(selectedId, (c) => ({ ...c, unread: 1 })),
  }
}
