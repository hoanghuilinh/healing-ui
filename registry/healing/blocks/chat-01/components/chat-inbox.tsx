"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import {
  OngoingCall,
  ThreadHeader,
  ThreadMessages,
} from "@/registry/healing/blocks/chat-01/components/chat-thread"
import { ConversationList } from "@/registry/healing/blocks/chat-01/components/conversation-list"
import { firstName } from "@/registry/healing/blocks/chat-01/components/names"
import { MessageComposer } from "@/registry/healing/blocks/chat-01/components/message-composer"
import {
  EMPTY_DRAFT,
  type Draft,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { useInbox } from "@/registry/healing/blocks/chat-01/components/use-inbox"
import { cn } from "@/registry/healing/lib/utils"
import {
  MessageScrollerProvider,
  useMessageScroller,
} from "@/registry/healing/ui/message-scroller"

// Hộp thư hai cột. Dưới 768 chỉ đủ chỗ cho một cột: danh sách trước, bấm một dòng thì hội thoại thay chỗ, nút Back quay lại.

export function ChatInbox() {
  const inbox = useInbox("phoenix-baker")
  const { selected } = inbox
  const [screen, setScreen] = React.useState<"list" | "thread">("list")
  const listRef = React.useRef<HTMLDivElement>(null)
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const composerRef = React.useRef<HTMLTextAreaElement>(null)

  /** Danh sách vừa bị ẩn (điện thoại) thì focus sang tên người trong hội thoại; màn rộng giữ focus ở dòng vừa bấm. */
  function showThread(change: () => void) {
    flushSync(() => {
      change()
      setScreen("thread")
    })
    if (!listRef.current?.offsetParent) headingRef.current?.focus()
  }

  function showList() {
    flushSync(() => setScreen("list"))
    listRef.current?.querySelector<HTMLElement>("[aria-current]")?.focus()
  }

  return (
    // In ra giấy: hết cả hội thoại đang mở, không có danh sách và ô soạn.
    <div className="flex h-dvh min-h-120 bg-primary print:block print:h-auto">
      <ConversationList
        ref={listRef}
        conversations={inbox.conversations}
        selectedId={selected.id}
        onOpen={(id) => showThread(() => inbox.open(id))}
        onStart={(name) => showThread(() => inbox.start(name))}
        getComposer={() => composerRef.current}
        className={cn(
          "w-full border-secondary tablet:w-80 tablet:shrink-0 tablet:border-e desktop:w-90 print:hidden",
          screen === "thread" && "max-tablet:hidden"
        )}
      />
      <MessageScrollerProvider key={selected.id}>
        <section
          aria-label={selected.name}
          className={cn(
            "flex min-w-0 flex-1 flex-col print:flex",
            screen === "list" && "max-tablet:hidden"
          )}
        >
          <ThreadHeader
            headingRef={headingRef}
            conversation={selected}
            onBack={showList}
            onCall={(media) => inbox.add({ type: "call", media })}
            onMarkUnread={() => {
              inbox.markUnread()
              if (!listRef.current?.offsetParent) showList()
            }}
          />
          {selected.ongoingCall ? (
            <OngoingCall media={selected.ongoingCall} />
          ) : null}
          <ThreadMessages
            conversation={selected}
            onCall={(media) => inbox.add({ type: "call", media })}
            onToggleLove={inbox.toggleLove}
            className="min-h-0 flex-1"
          />
          <Composer
            inputRef={composerRef}
            to={selected.members ? selected.name : firstName(selected.name)}
            inbox={inbox}
          />
        </section>
      </MessageScrollerProvider>
    </div>
  )
}

/** Giữ tin nháp của cuộc trò chuyện đang mở. Gửi xong thì cuộn về tin mới nhất, kể cả khi người đọc đang xem tin cũ. */
function Composer({
  inputRef,
  to,
  inbox,
}: {
  inputRef: React.Ref<HTMLTextAreaElement>
  to: string
  inbox: ReturnType<typeof useInbox>
}) {
  const { scrollToEnd } = useMessageScroller()
  const [draft, setDraft] = React.useState(inbox.getDraft)
  const change = (next: Draft) => {
    setDraft(next)
    inbox.keepDraft(next)
  }
  const send = (run: () => void) => {
    flushSync(run)
    scrollToEnd()
  }
  return (
    <div className="px-2xl pb-2xl tablet:px-3xl tablet:pb-3xl print:hidden">
      <MessageComposer
        ref={inputRef}
        to={to}
        draft={draft}
        onDraftChange={change}
        onSend={() =>
          send(() => {
            inbox.send(draft)
            change(EMPTY_DRAFT)
          })
        }
        onSticker={(sticker) =>
          send(() => inbox.add({ type: "sticker", sticker }))
        }
      />
    </div>
  )
}
