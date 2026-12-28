import * as React from "react"
import PhoneIcon from "@healing-icons/react/outline/phone"
import PhoneSlashIcon from "@healing-icons/react/outline/phone-slash"
import PhoneVolumeIcon from "@healing-icons/react/outline/phone-volume"

import type { Preview } from "@/registry/healing/blocks/chat-01/components/conversations"
import { OWN_NAME } from "@/registry/healing/lib/inline-text"
import { OneLine } from "@/registry/healing/lib/one-line"
import { cn } from "@/registry/healing/lib/utils"
import { CountBadge } from "@/registry/healing/ui/count-badge"

// Một dòng trong danh sách trò chuyện (Figma Conversation item 18390:4738): ảnh 32, tên, giờ, dòng xem trước, số tin chưa đọc.
// Cả dòng là một liên kết, tên đọc gộp đủ ý ("Mai Tran, 2 unread messages, Are we still on for 3 PM?, 10:42").

const KIND: Record<
  Preview["kind"],
  { icon?: React.ReactNode; className: string }
> = {
  text: { className: "text-tertiary" },
  call: {
    icon: <PhoneIcon className="text-fg-quaternary" />,
    className: "text-tertiary",
  },
  "missed-call": {
    icon: <PhoneSlashIcon className="text-fg-error-primary" />,
    className: "text-error-primary",
  },
  "ongoing-call": {
    icon: <PhoneVolumeIcon className="text-fg-success-primary" />,
    className: "text-success-primary",
  },
}

type ConversationItemProps = Omit<React.ComponentProps<"a">, "children"> & {
  /** Avatar md (32), kèm AvatarBadge khi cần. */
  avatar: React.ReactNode
  name: string
  preview: Preview
  unread?: number
  selected?: boolean
}

export function ConversationItem({
  avatar,
  name,
  preview,
  unread = 0,
  selected = false,
  className,
  ...props
}: ConversationItemProps) {
  const { icon, className: tone } = KIND[preview.kind]
  const label = [
    name,
    unread > 0 && `${unread} unread message${unread === 1 ? "" : "s"}`,
    preview.text,
    preview.time,
  ]
  return (
    <a
      data-slot="conversation-item"
      aria-current={selected ? "page" : undefined}
      className={cn(
        "flex min-h-16 items-center gap-xl rounded-xl px-xl py-md transition-colors duration-100 outline-none motion-reduce:transition-none",
        // Nổi lên khi focus để nền của dòng kế dưới không che cạnh dưới của viền.
        "hover:bg-primary-hover focus-visible:relative focus-visible:z-10 focus-visible:shadow-focus-ring",
        // Trên điện thoại danh sách và hội thoại không hiện cùng lúc nên không tô dòng đang mở.
        selected && "tablet:forced-highlight tablet:bg-active",
        className
      )}
      {...props}
    >
      <span className="sr-only">{label.filter(Boolean).join(", ")}</span>
      <span aria-hidden className="flex shrink-0">
        {avatar}
      </span>
      <span aria-hidden className="flex min-w-0 flex-1 flex-col gap-xxs">
        <span className="flex items-center gap-md">
          <OneLine
            dir="auto"
            className={cn(
              OWN_NAME,
              "min-w-0 flex-1 text-md text-primary",
              unread > 0 ? "font-semibold" : "font-medium"
            )}
          >
            {name}
          </OneLine>
          <span
            className={cn(
              "shrink-0 text-xs",
              unread > 0 ? "font-semibold text-primary" : "text-tertiary"
            )}
          >
            {preview.time}
          </span>
        </span>
        <span className="flex items-center gap-md">
          <span
            className={cn(
              "flex min-w-0 flex-1 items-center gap-xs text-sm [&_svg]:size-4 [&_svg]:shrink-0",
              tone,
              unread > 0 && "font-medium",
              unread > 0 && preview.kind === "text" && "text-primary"
            )}
          >
            {icon}
            <OneLine dir="auto" className="truncate">
              {preview.text}
            </OneLine>
          </span>
          {unread > 0 ? <CountBadge count={unread} /> : null}
        </span>
      </span>
    </a>
  )
}
