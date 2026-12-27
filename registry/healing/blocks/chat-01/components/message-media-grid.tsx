import ImageIcon from "@healing-icons/react/outline/image"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"

import type { MediaItem } from "@/registry/healing/blocks/chat-01/components/conversations"
import { cn } from "@/registry/healing/lib/utils"

// Ảnh, video gửi trong một tin (Figma Message media grid 18388:4099): 1, 2, 3 hoặc 4 ô rộng 240, từ ảnh thứ năm gộp vào ô "+N".
// Đặt trong Bubble type="media" để góc cắt theo bong bóng.

/** Một ảnh hoặc video lấp đầy ô chứa. */
export function MediaThumbnail({
  item,
  className,
}: {
  item: MediaItem
  className?: string
}) {
  const fill = cn("size-full object-cover", className)
  if (!item.src) {
    return (
      <span
        role="img"
        aria-label={item.alt}
        className="flex size-full items-center justify-center bg-tertiary text-fg-quaternary [&_svg]:size-5"
      >
        <ImageIcon aria-hidden />
      </span>
    )
  }
  if (item.kind === "video") {
    return (
      <video
        src={item.src}
        aria-label={item.alt}
        preload="metadata"
        muted
        playsInline
        className={fill}
      />
    )
  }
  // Ảnh người dùng vừa chọn là blob URL, không qua next/image.
  return (
    <picture className="contents">
      <img src={item.src} alt={item.alt} className={fill} />
    </picture>
  )
}

const FRAME: Record<number, string> = {
  1: "h-45 grid-cols-1",
  2: "h-40 grid-cols-2",
  3: "h-50 grid-cols-2 grid-rows-2 *:first:row-span-2",
  4: "aspect-square grid-cols-2 grid-rows-2",
}

// Ô nằm ở góc bo theo góc bong bóng, để vòng focus của ô đó không bị cắt mất một mẩu.
const CORNERS: Record<number, string[]> = {
  1: ["rounded-[inherit]"],
  2: ["rounded-s-[inherit]", "rounded-e-[inherit]"],
  3: ["rounded-s-[inherit]", "rounded-se-[inherit]", "rounded-ee-[inherit]"],
  4: [
    "rounded-ss-[inherit]",
    "rounded-se-[inherit]",
    "rounded-es-[inherit]",
    "rounded-ee-[inherit]",
  ],
}

type MessageMediaGridProps = {
  items: readonly MediaItem[]
  /** Bấm một ô: mở trình xem ở ảnh đó. */
  onOpen: (index: number) => void
}

export function MessageMediaGrid({ items, onOpen }: MessageMediaGridProps) {
  const shown = items.slice(0, 4)
  const hidden = items.length - shown.length
  const photos = items.every((item) => item.kind !== "video")
  const unit = photos ? "photo" : "item"
  return (
    <div
      data-slot="message-media-grid"
      role="group"
      aria-label={`${items.length} ${unit}${items.length === 1 ? "" : "s"}`}
      className={cn(
        "grid w-60 max-w-full gap-xxs rounded-[inherit]",
        FRAME[shown.length]
      )}
    >
      {shown.map((item, index) => {
        const more = hidden > 0 && index === shown.length - 1
        return (
          <button
            key={index}
            type="button"
            aria-haspopup="dialog"
            aria-label={
              more
                ? `Show ${hidden} more ${unit}${hidden === 1 ? "" : "s"}`
                : item.kind === "video"
                  ? `Play video: ${item.alt}`
                  : undefined
            }
            onClick={() => onOpen(index)}
            className={cn(
              "relative min-h-0 min-w-0 cursor-pointer overflow-hidden forced-edge outline-none",
              // Bong bóng cắt góc nên vòng focus vẽ bên trong ô; vòng hai màu (brand rồi nền) để ảnh nào cũng thấy.
              "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:shadow-[inset_0_0_0_4px_var(--color-bg-primary)] focus-visible:after:inset-ring-2 focus-visible:after:inset-ring-(--color-focus-ring) forced-colors:focus-visible:after:border-4",
              CORNERS[shown.length]?.[index],
              more && "[&_svg]:hidden"
            )}
          >
            <MediaThumbnail item={item} />
            {item.kind === "video" && !more ? (
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-overlay-control text-fg-white [&_svg]:size-4"
              >
                <MediaPlayIcon />
              </span>
            ) : null}
            {more ? (
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-overlay-control text-xl font-semibold text-white"
              >
                +{hidden}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
