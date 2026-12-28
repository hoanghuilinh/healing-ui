"use client"

import * as React from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import MsgSmileIcon from "@healing-icons/react/outline/msg-smile"
import PaperPlaneIcon from "@healing-icons/react/outline/paper-plane"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import {
  SUGGESTIONS,
  useSupportChat,
  type SupportMessage,
} from "@/registry/healing/blocks/chat-02/components/use-support-chat"
import { matchesMedia } from "@/registry/healing/lib/media-query"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Bubble, BubbleGroup } from "@/registry/healing/ui/bubble"
import { SuggestionChip } from "@/registry/healing/ui/chip"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { Fab } from "@/registry/healing/ui/fab"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/healing/ui/message-scroller"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Khung hỗ trợ khách: nút nổi góc dưới phải mở khung chat. Khung không chặn trang và không tự đóng khi bấm ra ngoài,
// khách vừa hỏi vừa xem tiếp được. Đặt một lần ở layout gốc.

const TEAM = ["LS", "DW", "NC"]

type Group = Pick<SupportMessage, "id" | "from"> & { texts: string[] }

/** Tin liên tiếp của cùng một bên thành một chuỗi bong bóng. */
function groupMessages(messages: readonly SupportMessage[]) {
  const groups: Group[] = []
  for (const { id, from, text } of messages) {
    const last = groups.at(-1)
    if (last?.from === from) last.texts.push(text)
    else groups.push({ id, from, texts: [text] })
  }
  return groups
}

/** Các tin đã có. memo: gõ trong ô soạn không vẽ lại cả hội thoại. */
const SupportMessages = React.memo(function SupportMessages({
  messages,
}: {
  messages: readonly SupportMessage[]
}) {
  return groupMessages(messages).map(({ id, from, texts }) => (
    <MessageScrollerItem key={id}>
      <BubbleGroup
        sent={from === "visitor"}
        aria-label={from === "visitor" ? "You" : "Support"}
      >
        {texts.map((item, i) => (
          <Bubble key={i}>{item}</Bubble>
        ))}
      </BubbleGroup>
    </MessageScrollerItem>
  ))
})

export function SupportWidget({
  defaultOpen = false,
}: {
  /** Mở sẵn khi vào trang, không lấy focus. */
  defaultOpen?: boolean
}) {
  const { open, setOpen, messages, unread, typing, send } =
    useSupportChat(defaultOpen)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [text, setText] = React.useState("")

  /** Câu gợi ý biến mất sau khi bấm: focus về ô soạn; màn cảm ứng thì về hội thoại để bàn phím không bật lên che. */
  function askSuggestion(question: string) {
    send(question)
    if (matchesMedia("(hover: hover)")) inputRef.current?.focus()
    else viewportRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="fixed end-2xl bottom-2xl z-40 tablet:end-4xl tablet:bottom-4xl print:hidden">
      <Popover
        open={open}
        onOpenChange={(next, details) => {
          if (
            details.reason === "outside-press" ||
            details.reason === "focus-out"
          ) {
            details.cancel()
            return
          }
          setOpen(next)
        }}
      >
        <PopoverTrigger
          render={
            <Fab
              size="md"
              icon={open ? <ChevronDownIcon /> : <MsgSmileIcon />}
              aria-label={
                unread > 0
                  ? `Support chat, ${unread} new message${unread === 1 ? "" : "s"}`
                  : "Support chat"
              }
            />
          }
        />
        <PopoverContent
          side="top"
          align="end"
          sideOffset={12}
          positionMethod="fixed"
          // Bấm bằng chuột, bàn phím thì vào thẳng ô soạn; chạm thì không, để bàn phím ảo khỏi bật lên che khung.
          initialFocus={(type) =>
            type === "touch" ? true : type ? inputRef.current : false
          }
          className="h-[min(36rem,var(--available-height))] w-[calc(100vw-2rem)] gap-0 rounded-2xl p-0 tablet:w-96"
        >
          <header className="flex items-center gap-xl border-b border-secondary p-2xl">
            <AvatarGroup
              size="sm"
              aria-label="Support team"
              className="shrink-0"
            >
              {TEAM.map((name) => (
                <Avatar key={name}>
                  <AvatarFallback>{name}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            <div className="min-w-0 flex-1">
              <PopoverTitle>Support</PopoverTitle>
              <PopoverDescription>Replies in a few minutes</PopoverDescription>
            </div>
            <PopoverClose
              render={
                <IconButton
                  size="sm"
                  hierarchy="tertiary"
                  icon={<XmarkIcon />}
                  accessibleLabel="Close support chat"
                  className="-me-xs"
                />
              }
            />
          </header>
          <MessageScrollerProvider>
            <MessageScroller className="min-h-0 flex-1">
              <MessageScrollerViewport
                ref={viewportRef}
                aria-label="Conversation with support"
              >
                <MessageScrollerContent className="gap-2xl p-2xl">
                  <SupportMessages messages={messages} />
                  {typing ? (
                    <MessageScrollerItem>
                      <Bubble type="typing" />
                    </MessageScrollerItem>
                  ) : null}
                  {messages.length === 1 ? (
                    <div
                      role="group"
                      aria-label="Suggested questions"
                      className="flex flex-col items-end gap-md"
                    >
                      {SUGGESTIONS.map((question) => (
                        <SuggestionChip
                          key={question}
                          size="sm"
                          type="white"
                          onClick={() => askSuggestion(question)}
                        >
                          {question}
                        </SuggestionChip>
                      ))}
                    </div>
                  ) : null}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
          <form
            className="flex gap-md p-2xl pt-md"
            onSubmit={(event) => {
              event.preventDefault()
              if (!text.trim()) return
              send(text.trim())
              setText("")
              // Ô trống thì nút gửi khoá lại, focus ở nút sẽ mất.
              inputRef.current?.focus()
            }}
          >
            <Input
              ref={inputRef}
              size="lg"
              aria-label="Message support"
              placeholder="Reply…"
              autoComplete="off"
              value={text}
              onValueChange={setText}
            />
            <IconButton
              type="submit"
              size="lg"
              hierarchy="secondary"
              icon={<PaperPlaneIcon className="rtl:-scale-x-100" />}
              accessibleLabel="Send message"
              disabled={!text.trim()}
            />
          </form>
        </PopoverContent>
      </Popover>
      {unread > 0 ? (
        <CountBadge
          aria-hidden
          count={unread}
          ring
          className="pointer-events-none absolute -end-xs -top-xs"
        />
      ) : null}
      <span role="status" className="sr-only">
        {unread > 0 ? "New message from support" : ""}
      </span>
    </div>
  )
}
