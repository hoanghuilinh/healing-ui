"use client"

import * as React from "react"
import MsgPlusIcon from "@healing-icons/react/outline/msg-plus"

import { ConversationItem } from "@/registry/healing/blocks/chat-01/components/conversation-item"
import {
  CONTACTS,
  previewOf,
  type Conversation,
} from "@/registry/healing/blocks/chat-01/components/conversations"
import { PersonAvatar } from "@/registry/healing/blocks/chat-01/components/person-avatar"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuTrigger,
} from "@/registry/healing/ui/menu"

// Cột trái của hộp thư: tìm, lọc tin chưa đọc, danh sách trò chuyện, nút mở cuộc trò chuyện mới.

type Filter = "all" | "unread"

type ConversationListProps = {
  ref?: React.Ref<HTMLDivElement>
  conversations: readonly Conversation[]
  selectedId: string
  onOpen: (id: string) => void
  /** Mở cuộc trò chuyện mới với một người trong danh bạ. */
  onStart: (name: string) => void
  /** Nơi nhận focus sau onStart: ô soạn tin. */
  getComposer: () => HTMLElement | null
  className?: string
}

export function ConversationList({
  ref,
  conversations,
  selectedId,
  onOpen,
  onStart,
  getComposer,
  className,
}: ConversationListProps) {
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState<Filter>("all")
  // Mở một dòng chưa đọc là dòng đó thành đã đọc: giữ nó lại trong bộ lọc Unread, không để biến mất dưới tay người bấm.
  const [justOpened, setJustOpened] = React.useState<string | null>(null)
  const [started, setStarted] = React.useState(false)
  const searchRef = React.useRef<HTMLInputElement>(null)

  const text = query.trim().toLowerCase()
  const unread = conversations.filter((c) => c.unread > 0).length
  const shown = conversations
    .map((c) => ({ ...c, preview: previewOf(c) }))
    .filter(
      (c) =>
        (filter === "all" || c.unread > 0 || c.id === justOpened) &&
        `${c.name} ${c.preview.text}`.toLowerCase().includes(text)
    )
  const contacts = CONTACTS.filter(
    (name) => !conversations.some((c) => c.name === name)
  )

  return (
    <div ref={ref} className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex flex-col gap-xl px-2xl pt-2xl pb-md">
        <div className="flex items-center justify-between gap-md">
          <h2 className="text-lg font-semibold text-primary">Messages</h2>
          <Menu
            onOpenChange={(open) => {
              if (open) setStarted(false)
            }}
          >
            <MenuTrigger
              disabled={contacts.length === 0}
              render={
                <IconButton
                  size="sm"
                  hierarchy="tertiary"
                  icon={<MsgPlusIcon />}
                  accessibleLabel="New message"
                />
              }
            />
            <MenuContent
              align="end"
              finalFocus={() =>
                focusIsFree() && (started ? getComposer() : true)
              }
            >
              <MenuGroup>
                <MenuLabel>New message to</MenuLabel>
                {contacts.map((name) => (
                  <MenuItem
                    key={name}
                    onClick={() => {
                      setStarted(true)
                      onStart(name)
                    }}
                  >
                    <PersonAvatar name={name} size="xs" />
                    {name}
                  </MenuItem>
                ))}
              </MenuGroup>
            </MenuContent>
          </Menu>
        </div>
        <SearchField
          ref={searchRef}
          value={query}
          onValueChange={setQuery}
          placeholder="Search messages"
        />
        <ChipGroup
          aria-label="Show"
          size="xs"
          value={[filter]}
          onValueChange={([value]) => {
            // Bấm lại chip đang chọn thì về All.
            setFilter((value as Filter) ?? "all")
            setJustOpened(null)
          }}
        >
          <Chip value="all">All</Chip>
          <Chip value="unread" count={unread > 0 ? unread : undefined}>
            Unread
          </Chip>
        </ChipGroup>
      </div>
      <p role="status" className="sr-only">
        {text
          ? `${shown.length} conversation${shown.length === 1 ? "" : "s"} found`
          : ""}
      </p>
      <nav
        aria-label="Conversations"
        className="min-h-0 flex-1 overflow-y-auto px-md py-md"
      >
        {shown.length > 0 ? (
          <ul className="flex flex-col gap-xxs">
            {shown.map(({ id, name, members, online, unread, preview }) => (
              <li key={id}>
                <ConversationItem
                  // Đổi thành đường dẫn thật (/messages/mai-tran) để mở tab mới và nút Back của trình duyệt dùng được.
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    setJustOpened(id)
                    onOpen(id)
                  }}
                  avatar={
                    <PersonAvatar
                      name={name}
                      group={Boolean(members)}
                      online={online}
                    />
                  }
                  name={name}
                  preview={preview}
                  unread={unread}
                  selected={id === selectedId}
                />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState size="xs" className="py-5xl">
            <EmptyStateHeader>
              <EmptyStateTitle>
                {text ? "No conversations found" : "You're all caught up"}
              </EmptyStateTitle>
              <EmptyStateDescription>
                {text
                  ? `Nothing matches “${query.trim()}”.`
                  : "New messages will show up here."}
              </EmptyStateDescription>
            </EmptyStateHeader>
            <EmptyStateContent>
              <Button
                size="xs"
                hierarchy="secondary"
                onClick={() => {
                  setQuery("")
                  setFilter("all")
                  // Nút này sắp biến mất.
                  searchRef.current?.focus()
                }}
              >
                Show all messages
              </Button>
            </EmptyStateContent>
          </EmptyState>
        )}
      </nav>
    </div>
  )
}
