import PhoneCallIncomingIcon from "@healing-icons/react/outline/phone-call-incoming"
import PhoneCallOutgoingIcon from "@healing-icons/react/outline/phone-call-outgoing"
import PhoneSlashIcon from "@healing-icons/react/outline/phone-slash"
import VideoIcon from "@healing-icons/react/outline/video"
import VideoOffIcon from "@healing-icons/react/outline/video-off"

import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { cn } from "@/registry/healing/lib/utils"

// Cuộc gọi đã kết thúc trong hội thoại (Figma Message call 18388:4079): gọi tới, gọi đi, nhỡ. Đặt trong BubbleGroup như một tin.

type MessageCallProps = {
  /** Người ở đầu bên kia, chỉ có trong tên đọc: "Missed audio call from Mai Tran, 10:42". */
  name: string
  media?: "audio" | "video"
  direction?: "incoming" | "outgoing"
  /** Thời lượng, ví dụ "12 min". Không có là không ai nghe máy. */
  duration?: string
  /** Giờ gọi, hiện khi gọi tới bị nhỡ. */
  time: string
  onCall: () => void
}

export function MessageCall({
  name,
  media = "audio",
  direction = "incoming",
  duration,
  time,
  onCall,
}: MessageCallProps) {
  const incoming = direction === "incoming"
  const missed = incoming && !duration
  const title = missed
    ? `Missed ${media} call`
    : media === "audio"
      ? "Audio call"
      : "Video call"
  const detail = duration ?? (incoming ? time : "No answer")
  const Icon = duration
    ? media === "video"
      ? VideoIcon
      : incoming
        ? PhoneCallIncomingIcon
        : PhoneCallOutgoingIcon
    : media === "video"
      ? VideoOffIcon
      : PhoneSlashIcon
  return (
    <div
      data-slot="message-call"
      role="group"
      aria-label={`${title} ${incoming ? "from" : "to"} ${name}, ${detail}`}
      className="flex w-60 max-w-full flex-col gap-md rounded-2xl bg-secondary p-md forced-edge"
    >
      <div className="flex items-center gap-xl p-xs">
        <FeaturedIcon
          size="sm"
          type={missed ? "solid" : "soft"}
          color={missed ? "error" : "gray"}
        >
          <Icon />
        </FeaturedIcon>
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold text-primary">{title}</span>
          <span
            className={cn(
              "text-xs",
              missed ? "text-error-primary" : "text-tertiary"
            )}
          >
            {detail}
          </span>
        </div>
      </div>
      <Button
        size="xs"
        hierarchy="secondary"
        className="w-full rounded-md"
        onClick={onCall}
      >
        {incoming ? "Call back" : "Call again"}
        <span className="sr-only"> {name}</span>
      </Button>
    </div>
  )
}
