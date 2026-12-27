"use client"

import FileImageIcon from "@healing-icons/react/outline/file-image"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import {
  Message,
  MessageAudio,
  MessageFile,
  MessageImage,
  MessageLink,
  MessageLinkCard,
  MessageLinkPreview,
  MessageVideo,
  type MessageType,
} from "@/registry/healing/ui/message"
import { VideoPlayer } from "@/registry/healing/ui/video-player"

import spec from "../../../../../scripts/review/message-media.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/message-media.json (showReactions tắt).
// Ảnh, icon tệp mẫu khác Figma; so khung, đệm, chữ.
type V = { type: string; sent: string }

const face = (
  <Avatar size="md">
    <AvatarImage src="/examples/avatar-1.svg" alt="" />
    <AvatarFallback>N</AvatarFallback>
  </Avatar>
)

function Body({ type }: { type: string }) {
  switch (type) {
    case "file":
      return <MessageFile icon={<FileImageIcon />} fileName="Title" fileSize="0 KB" />
    case "audio":
      return <MessageAudio duration="00:28" />
    case "image":
      return (
        <MessageImage fileName="File name.pdf" fileSize="0 KB">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/examples/landscape.svg" alt="" />
        </MessageImage>
      )
    case "video":
      return (
        <MessageVideo>
          <VideoPlayer size="sm" label="Video" poster="/examples/landscape.svg" />
        </MessageVideo>
      )
    case "link-minimal":
      return (
        <>
          <MessageLinkCard title="Title" description="Message text goes here." />
          <MessageLink href="#">https://example.com</MessageLink>
        </>
      )
    default:
      return (
        <>
          <MessageLinkPreview>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/examples/landscape.svg" alt="" />
          </MessageLinkPreview>
          <MessageLink href="#">https://example.com</MessageLink>
        </>
      )
  }
}

export default function MessageMediaReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-4xl bg-primary p-xl">
          {(r.variants as V[]).map((v, i) => {
            const sent = v.sent === "true"
            return (
              <div key={i} className="w-90">
                <Message sent={sent} type={v.type as MessageType} name="Name" time="Time" status={sent ? "read" : undefined} avatar={face}>
                  <Body type={v.type} />
                </Message>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
