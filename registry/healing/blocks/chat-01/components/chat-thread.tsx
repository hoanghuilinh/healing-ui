"use client"

import * as React from "react"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import EnvelopeNotificationIcon from "@healing-icons/react/outline/envelope-notification"
import HeartIcon from "@healing-icons/react/outline/heart"
import PhoneIcon from "@healing-icons/react/outline/phone"
import VideoIcon from "@healing-icons/react/outline/video"

import type {
  ChatMessage,
  Conversation,
} from "@/registry/healing/blocks/chat-01/components/conversations"
import { firstName } from "@/registry/healing/blocks/chat-01/components/names"
import {
  MediaViewer,
  type MediaSelection,
} from "@/registry/healing/blocks/chat-01/components/media-viewer"
import { MessageCall } from "@/registry/healing/blocks/chat-01/components/message-call"
import { MessageMediaGrid } from "@/registry/healing/blocks/chat-01/components/message-media-grid"
import { PersonAvatar } from "@/registry/healing/blocks/chat-01/components/person-avatar"
import { Sticker } from "@/registry/healing/blocks/chat-01/components/stickers"
import { OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import {
  Bubble,
  BubbleGroup,
  BubbleReaction,
  BubbleReactions,
} from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Marker, MarkerContent } from "@/registry/healing/ui/marker"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from "@/registry/healing/ui/message-scroller"

// Cột phải của hộp thư: người đang trò chuyện, các nút gọi, tin nhắn gom theo ngày và theo người gửi.

type Call = "audio" | "video"

type Group = {
  id: string
  day: string
  from?: string
  messages: ChatMessage[]
}

/** Tin liên tiếp của cùng một người trong cùng ngày thành một chuỗi bong bóng. */
function groupMessages(messages: readonly ChatMessage[]) {
  const groups: Group[] = []
  for (const message of messages) {
    const last = groups.at(-1)
    if (last && last.from === message.from && last.day === message.day) {
      last.messages.push(message)
    } else {
      const { id, day, from } = message
      groups.push({ id, day, from, messages: [message] })
    }
  }
  return groups
}

/** "Lana, Demi and you". */
const listOf = (names: string[]) => new Intl.ListFormat("en-GB").format(names)

type ThreadHeaderProps = {
  /** Nhận focus khi hội thoại thay danh sách trên điện thoại. */
  headingRef?: React.Ref<HTMLHeadingElement>
  conversation: Conversation
  onBack: () => void
  onCall: (media: Call) => void
  onMarkUnread: () => void
}

export function ThreadHeader({
  headingRef,
  conversation: { name, members, online, unread },
  onBack,
  onCall,
  onMarkUnread,
}: ThreadHeaderProps) {
  return (
    <header className="flex items-center gap-xl border-b border-secondary px-2xl py-xl tablet:px-3xl">
      <IconButton
        size="sm"
        hierarchy="tertiary"
        icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
        accessibleLabel="Back to messages"
        onClick={onBack}
        className="-mx-md tablet:hidden"
      />
      <PersonAvatar
        name={name}
        group={Boolean(members)}
        online={online}
        size="lg"
      />
      <div className="min-w-0 flex-1">
        <h3
          ref={headingRef}
          tabIndex={-1}
          dir="auto"
          className={cn(
            OWN_NAME,
            "rounded-xs text-md font-semibold text-primary outline-none"
          )}
          onPointerEnter={titleWhenCut}
        >
          {name}
        </h3>
        <p
          className="truncate text-sm text-tertiary"
          onPointerEnter={titleWhenCut}
        >
          {members
            ? listOf([...members.map(firstName), "you"])
            : online
              ? "Online"
              : "Offline"}
        </p>
      </div>
      <div className="flex gap-xxs">
        <IconButton
          size="sm"
          hierarchy="tertiary"
          icon={<PhoneIcon />}
          accessibleLabel="Start an audio call"
          onClick={() => onCall("audio")}
        />
        <IconButton
          size="sm"
          hierarchy="tertiary"
          icon={<VideoIcon />}
          accessibleLabel="Start a video call"
          onClick={() => onCall("video")}
        />
        <IconButton
          size="sm"
          hierarchy="tertiary"
          icon={<EnvelopeNotificationIcon />}
          accessibleLabel="Mark as unread"
          onClick={onMarkUnread}
        />
      </div>
      <span role="status" className="sr-only">
        {unread > 0 ? "Marked as unread" : ""}
      </span>
    </header>
  )
}

/** Cuộc gọi đang diễn ra: thanh trên đầu hội thoại, bấm để vào hoặc rời. */
export function OngoingCall({ media }: { media: Call }) {
  const [joined, setJoined] = React.useState(false)
  const Icon = media === "audio" ? PhoneIcon : VideoIcon
  return (
    <div className="flex items-center gap-md border-b border-secondary bg-success-primary px-2xl py-md text-sm font-medium text-success-primary tablet:px-3xl">
      <Icon aria-hidden className="size-5 shrink-0" />
      <p role="status" className="min-w-0 flex-1">
        {joined ? `You're in the ${media} call` : `Ongoing ${media} call`}
      </p>
      <Button
        size="xs"
        hierarchy="secondary"
        onClick={() => setJoined((v) => !v)}
      >
        {joined ? "Leave call" : "Join call"}
      </Button>
    </div>
  )
}

type ThreadMessagesProps = {
  conversation: Conversation
  onCall: (media: Call) => void
  onToggleLove: (messageId: string) => void
  className?: string
}

export function ThreadMessages({
  conversation,
  onCall,
  onToggleLove,
  className,
}: ThreadMessagesProps) {
  const [viewerOpen, setViewerOpen] = React.useState(false)
  const [selection, setSelection] = React.useState<MediaSelection | null>(null)
  const { name, members, messages, read } = conversation
  const groups = groupMessages(messages)

  /** Mỗi tin là một bong bóng; BubbleGroup tự đặt góc bo theo vị trí trong chuỗi. */
  function renderMessage(message: ChatMessage) {
    const { id, from } = message
    switch (message.type) {
      case "text":
        return (
          <Bubble
            key={id}
            reactions={
              message.loved === undefined ? undefined : (
                <BubbleReactions>
                  <BubbleReaction
                    accessibleLabel="Love"
                    selected={message.loved}
                    count={message.loved ? 1 : undefined}
                    onClick={() => onToggleLove(id)}
                  >
                    <HeartIcon />
                  </BubbleReaction>
                </BubbleReactions>
              )
            }
          >
            {message.text}
          </Bubble>
        )
      case "media":
        return (
          <Bubble key={id} type="media">
            <MessageMediaGrid
              items={message.items}
              onOpen={(index) => {
                setSelection({
                  title: `Shared by ${from ?? "you"}`,
                  items: message.items,
                  index,
                })
                setViewerOpen(true)
              }}
            />
          </Bubble>
        )
      case "file":
        return (
          <Attachments key={id} aria-label="Shared file">
            <Attachment
              name={message.name}
              size={message.size}
              href={message.href}
              download={message.href ? message.name : undefined}
            />
          </Attachments>
        )
      case "sticker":
        return <Sticker key={id} name={message.sticker} />
      case "call":
        return (
          <MessageCall
            key={id}
            name={from ?? name}
            media={message.media}
            direction={from ? "incoming" : "outgoing"}
            duration={message.duration}
            time={message.time}
            onCall={() => onCall(message.media)}
          />
        )
    }
  }

  if (messages.length === 0) {
    return (
      <EmptyState className={cn("justify-center p-3xl", className)}>
        <EmptyStateHeader>
          <EmptyStateMedia>
            <PersonAvatar name={name} size="3xl" />
          </EmptyStateMedia>
          <EmptyStateTitle as="h4">Say hello to {name}</EmptyStateTitle>
          <EmptyStateDescription>
            This is the start of your conversation.
          </EmptyStateDescription>
        </EmptyStateHeader>
      </EmptyState>
    )
  }

  return (
    <MessageScroller className={className}>
      <MessageScrollerViewport aria-label={`Conversation with ${name}`}>
        {/* justify-end: ít tin thì tin nằm sát ô soạn. */}
        <MessageScrollerContent className="justify-end gap-2xl px-2xl py-3xl tablet:px-3xl">
          {groups.map(({ id, day, from, messages: items }, i) => {
            const last = items.at(-1)!
            // Thẻ cuộc gọi nhỡ đã có giờ gọi.
            const missed = last.type === "call" && from && !last.duration
            const seen =
              i === groups.length - 1 && !from
                ? read
                  ? " · Read"
                  : " · Sent"
                : ""
            return (
              <React.Fragment key={id}>
                {day !== groups[i - 1]?.day ? (
                  <MessageScrollerItem>
                    <Marker variant="separator">
                      <MarkerContent>{day}</MarkerContent>
                    </Marker>
                  </MessageScrollerItem>
                ) : null}
                <MessageScrollerItem>
                  <BubbleGroup
                    sent={!from}
                    aria-label={members && from ? undefined : (from ?? "You")}
                    name={members ? from : undefined}
                    avatar={
                      from ? <PersonAvatar name={from} size="xs" /> : undefined
                    }
                    status={missed ? undefined : `${last.time}${seen}`}
                  >
                    {items.map(renderMessage)}
                  </BubbleGroup>
                </MessageScrollerItem>
              </React.Fragment>
            )
          })}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
      <MediaViewer
        open={viewerOpen}
        onOpenChange={setViewerOpen}
        selection={selection}
      />
    </MessageScroller>
  )
}
