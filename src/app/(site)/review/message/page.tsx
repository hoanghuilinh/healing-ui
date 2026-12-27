"use client"

import CopyIcon from "@healing-icons/react/outline/copy"
import FaceSmileIcon from "@healing-icons/react/outline/face-smile"
import RefreshAnticlockwiseIcon from "@healing-icons/react/outline/refresh-anticlockwise"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { BubbleReaction, BubbleReactions } from "@/registry/healing/ui/bubble"
import { Message, MessageAction, MessageActions, MessageReply } from "@/registry/healing/ui/message"

import spec from "../../../../../scripts/review/message.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/message.json.
// Mỗi tin rộng 360 như Figma; hàng actions ép hiện cụm thao tác (opacity 1) và bỏ hàng cảm xúc như biến thể actionsPanel=true.
type V = { type: string; sent: string; actionsPanel: string }

const face = (
  <Avatar size="md">
    <AvatarImage src="/examples/avatar-1.svg" alt="" />
    <AvatarFallback>N</AvatarFallback>
  </Avatar>
)
const reactions = (
  <BubbleReactions>
    <BubbleReaction accessibleLabel="Thích">
      <ThumbsUpIcon />
    </BubbleReaction>
    <BubbleReaction accessibleLabel="Thích" count={2}>
      <FaceSmileIcon />
    </BubbleReaction>
  </BubbleReactions>
)

export default function MessageReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-4xl bg-primary p-xl">
          {(r.variants as V[]).map((v, i) => {
            const sent = v.sent === "true"
            const panel = v.actionsPanel === "true"
            return (
              <div key={i} className="w-90 [&_[data-slot=message-actions-anchor]]:opacity-100">
                <Message
                  sent={sent}
                  name="Name"
                  time="Time"
                  status={sent ? "read" : undefined}
                  avatar={face}
                  typing={v.type === "writing"}
                  reactions={panel ? undefined : reactions}
                  actions={
                    panel ? (
                      <MessageActions aria-label="Thao tác">
                        <MessageAction icon={<SparkleIcon />} accessibleLabel="1" />
                        <MessageAction icon={<CopyIcon />} accessibleLabel="2" />
                        <MessageAction icon={<RefreshAnticlockwiseIcon />} accessibleLabel="3" />
                        <MessageAction icon={<CopyIcon />} accessibleLabel="4" />
                      </MessageActions>
                    ) : undefined
                  }
                >
                  {v.type === "message-reply" ? <MessageReply>Reply text</MessageReply> : null}
                  Message text goes here.
                </Message>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
