"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { AvatarGroup, AvatarGroupCount } from "@/registry/healing/ui/avatar-group"
import { Bubble, BubbleGroup } from "@/registry/healing/ui/bubble"

import spec from "../../../../../scripts/review/message-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/message-group.json.
// Khung rộng 560 như Figma; ảnh avatar mẫu khác ảnh trong Figma.
const SEEN = ["avatar-1", "avatar-2", "avatar-3"]

function Status() {
  return (
    <>
      <span>Seen</span>
      <AvatarGroup variant="compact" size="sm" aria-label="Người đã xem">
        {SEEN.map((a) => (
          <Avatar key={a}>
            <AvatarImage src={`/examples/${a}.svg`} alt="" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount label="và 4 người khác">+4</AvatarGroupCount>
      </AvatarGroup>
    </>
  )
}

export default function MessageGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          <div className="flex w-140 flex-col">
            <BubbleGroup
              sent={r.id === "sent"}
              name={r.id === "received" ? "Name" : undefined}
              aria-label={r.id === "sent" ? "Tin của bạn" : undefined}
              avatar={
                <Avatar size="xs">
                  <AvatarImage src="/examples/avatar-1.svg" alt="" />
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
              }
              status={<Status />}
            >
              <Bubble>Message text goes here.</Bubble>
              <Bubble>Message text goes here.</Bubble>
              <Bubble>Message text goes here.</Bubble>
            </BubbleGroup>
          </div>
        </div>
      ))}
    </div>
  )
}
