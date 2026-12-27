"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { NotificationView, type NotificationIntent } from "@/registry/healing/ui/toast"

import spec from "../../../../../scripts/review/notification.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/notification.json. Chữ mặc định như Figma.
const INTENT: Record<string, NotificationIntent | undefined> = {
  "primary-icon": "brand",
  "gray-icon": "gray",
  "success-icon": "success",
  "warning-icon": "warning",
  "error-icon": "error",
}

export default function NotificationReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const type = r.variants[0].type
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            <NotificationView
              className="w-100"
              intent={INTENT[type]}
              avatar={
                type === "avatar" ? (
                  <Avatar size="lg">
                    <AvatarImage src="/examples/avatar-1.svg" alt="" />
                    <AvatarFallback>N</AvatarFallback>
                  </Avatar>
                ) : undefined
              }
              time={type === "avatar" ? "Time" : undefined}
              progress={type === "progress-indicator" ? 60 : undefined}
              progressText="60% uploaded..."
              title="Title text that can wrap to two lines"
              description="Description text goes here. It can wrap to a second line when needed."
              secondaryAction={type === "error-icon" || type === "warning-icon" ? undefined : { label: "Dismiss" }}
              action={{ label: "View details" }}
              onClose={() => {}}
            />
          </div>
        )
      })}
    </div>
  )
}
