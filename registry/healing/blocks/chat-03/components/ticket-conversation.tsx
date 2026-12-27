"use client"

import * as React from "react"
import ArrowTurnLeftIcon from "@healing-icons/react/outline/arrow-turn-left"
import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { firstName } from "@/registry/healing/blocks/chat-01/components/names"
import { PersonAvatar } from "@/registry/healing/blocks/chat-01/components/person-avatar"
import {
  MESSAGES,
  TICKET,
  type TicketMessage,
} from "@/registry/healing/blocks/chat-03/components/ticket"
import { TicketReply } from "@/registry/healing/blocks/chat-03/components/ticket-reply"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { Badge } from "@/registry/healing/ui/badge"
import { BubbleReaction, BubbleReactions } from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageReply,
} from "@/registry/healing/ui/message"

// Một yêu cầu hỗ trợ: tin dạng dòng, thao tác trên từng tin (thả tim, trả lời, sao chép), ô trả lời ở cuối, nút đánh dấu đã xong.

const now = () =>
  `Today ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`

export function TicketConversation() {
  const [messages, setMessages] = React.useState(MESSAGES)
  const [solved, setSolved] = React.useState(false)
  const [quote, setQuote] = React.useState<TicketMessage>()
  const [copied, setCopied] = React.useState<string>()
  const replyRef = React.useRef<HTMLTextAreaElement>(null)
  const titleId = React.useId()

  React.useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(undefined), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const toggleLike = (id: string) =>
    setMessages((all) =>
      all.map((m) => (m.id === id ? { ...m, liked: !m.liked } : m))
    )

  return (
    <section
      aria-labelledby={titleId}
      className="mx-auto flex w-full max-w-190 flex-col gap-4xl px-2xl py-5xl tablet:px-4xl"
    >
      <header className="flex flex-wrap items-center gap-xl">
        <div className="flex min-w-60 flex-1 flex-col gap-xxs">
          <h2 id={titleId} className="text-xl font-semibold text-primary">
            {TICKET.subject}
          </h2>
          <p className="flex flex-wrap items-center gap-x-md gap-y-xs text-sm text-tertiary">
            {TICKET.number} from {TICKET.customer}
            <span role="status" className="flex">
              <Badge size="sm" dot color={solved ? "success" : "warning"}>
                {solved ? "Solved" : "Open"}
              </Badge>
            </span>
          </p>
        </div>
        <Button
          size="sm"
          hierarchy="secondary"
          iconLeading={solved ? undefined : <CheckIcon />}
          onClick={() => setSolved((v) => !v)}
        >
          {solved ? "Reopen" : "Mark as solved"}
        </Button>
      </header>
      <div
        role="log"
        aria-label="Conversation"
        className="flex flex-col gap-3xl"
      >
        {messages.map((message) => {
          const { id, from, sent, read, time, text, files, liked } = message
          return (
            <Message
              key={id}
              sent={sent}
              name={from}
              time={time}
              status={sent ? (read ? "read" : "unread") : undefined}
              avatar={sent ? undefined : <PersonAvatar name={from} />}
              className={sent ? "ps-11" : undefined}
              reactions={
                liked ? (
                  <BubbleReactions>
                    <BubbleReaction
                      accessibleLabel="Thumbs up"
                      selected
                      count={1}
                      onClick={() => toggleLike(id)}
                    >
                      <ThumbsUpIcon />
                    </BubbleReaction>
                  </BubbleReactions>
                ) : undefined
              }
              actions={
                <MessageActions aria-label={`Actions for message from ${from}`}>
                  <MessageAction
                    icon={<ThumbsUpIcon />}
                    accessibleLabel="Thumbs up"
                    aria-pressed={Boolean(liked)}
                    onClick={() => toggleLike(id)}
                  />
                  <MessageAction
                    icon={<ArrowTurnLeftIcon className="rtl:-scale-x-100" />}
                    accessibleLabel="Reply"
                    onClick={() => {
                      setQuote(message)
                      replyRef.current?.focus()
                    }}
                  />
                  <MessageAction
                    icon={copied === id ? <CheckIcon /> : <CopyIcon />}
                    accessibleLabel="Copy text"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(text)
                        setCopied(id)
                      } catch {
                        setCopied(undefined)
                      }
                    }}
                  />
                </MessageActions>
              }
            >
              {message.quote ? (
                <MessageReply>{message.quote}</MessageReply>
              ) : null}
              {text}
              {files?.length ? (
                <Attachments>
                  {files.map((file) => (
                    <Attachment key={file.name} {...file} />
                  ))}
                </Attachments>
              ) : null}
            </Message>
          )
        })}
      </div>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
      <TicketReply
        ref={replyRef}
        to={firstName(TICKET.customer)}
        quote={quote}
        onCancelQuote={() => setQuote(undefined)}
        onSend={({ from, text, files }) => {
          setMessages((all) => [
            ...all,
            {
              id: String(all.length + 1),
              from,
              sent: true,
              time: now(),
              text,
              quote: quote?.text,
              files: files.map(({ name, size, url }) => ({
                name,
                size,
                href: url,
              })),
            },
          ])
          setQuote(undefined)
        }}
      />
    </section>
  )
}
