import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Dot } from "@/registry/healing/ui/dot"

// Dòng hoạt động dùng chung cho activity-feed-01 đến 03 (Figma Activity feed 1254:128631, .Feed item base 1254:127644): ai làm gì, lúc
// nào, kèm tệp, tin nhắn hoặc nhãn. Mốc sự kiện không cần người thì dùng Timeline.

export type ActivityItem = {
  name: string
  /** Giờ hiện cho người đọc và giờ máy đọc (ISO). */
  time: string
  dateTime: string
  description: React.ReactNode
  /** Mới, chưa xem: chấm xanh ở góc và chữ ẩn Unread. */
  unread?: boolean
  /** Nội dung kèm dưới mô tả: Attachments, Bubble, Badge (Figma slot content). */
  content?: React.ReactNode
}

type ActivityFeedProps = Omit<React.ComponentProps<"ol">, "children"> & {
  items: readonly ActivityItem[]
  /** line: kẻ ngang giữa các mục · connector: chấm nối dọc dưới ảnh · none: chỉ khoảng cách. */
  separator?: "line" | "connector" | "none"
  /** sm: ảnh 32 · md: ảnh 40. */
  size?: "sm" | "md"
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

export function ActivityFeed({
  items,
  separator = "line",
  size = "md",
  className,
  ...props
}: ActivityFeedProps) {
  const connector = separator === "connector"
  return (
    <ol
      data-separator={separator}
      // Ba kiểu cùng nhịp: hai mục cách nhau 32.
      className={cn(
        "flex flex-col",
        separator === "none" && "gap-5xl",
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <li
          key={`${item.name} ${item.dateTime}`}
          className={cn(
            "group/item print:break-inside-avoid",
            separator === "line" &&
              "border-secondary not-first:-mt-px not-first:border-t not-first:pt-2xl not-last:pb-2xl"
          )}
        >
          <div className="relative flex gap-xl">
            <div aria-hidden className="flex flex-col items-center gap-sm">
              <Avatar size={size === "sm" ? "md" : "lg"}>
                <AvatarFallback>{initials(item.name)}</AvatarFallback>
              </Avatar>
              {connector ? (
                <span className="mb-sm w-0.5 flex-1 bg-[radial-gradient(circle,var(--color-border-primary)_1px,transparent_1.25px)] bg-size-[2px_6px] group-last/item:hidden" />
              ) : null}
            </div>
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col gap-xl",
                connector && "pb-5xl group-last/item:pb-0"
              )}
            >
              <div className="text-sm">
                <p className="flex flex-wrap items-center gap-x-md pe-2xl">
                  <span className="font-medium text-secondary">
                    {item.name}
                  </span>
                  <time
                    dateTime={item.dateTime}
                    className="text-xs text-tertiary"
                  >
                    {item.time}
                  </time>
                  {item.unread ? <span className="sr-only">Unread</span> : null}
                </p>
                <p className="text-tertiary">{item.description}</p>
              </div>
              {item.content ? (
                <div className="flex flex-wrap gap-md">{item.content}</div>
              ) : null}
            </div>
            {item.unread ? (
              <Dot
                size="md"
                className="absolute end-px top-px text-fg-success-secondary"
              />
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Người, dự án được nhắc trong câu mô tả. */
export function ActivityLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "rounded-xs box-decoration-clone font-medium text-brand-secondary outline-none hover:text-brand-secondary-hover hover:underline focus-visible:shadow-focus-ring",
        className
      )}
      {...props}
    />
  )
}
