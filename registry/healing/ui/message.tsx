"use client"

import * as React from "react"
import CheckDoubleIcon from "@healing-icons/react/outline/check-double"
import CheckIcon from "@healing-icons/react/outline/check"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import LinkIcon from "@healing-icons/react/outline/link"
import MediaPauseIcon from "@healing-icons/react/fill/media-pause"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"

import {
  InlineText,
  OWN_NAME,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { toolbarKeys } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma: Message 1242:996 (type 9 × sent 2 × actionsPanel 2), .Message action panel, .Message action button, .Message status icon.
// Bảng ánh xạ: docs/mapping/message.md. Tin dạng dòng (tên, giờ, khung viền) cho kênh nhóm, hỗ trợ; chat kiểu Messenger dùng Bubble.

type MessageStatus = "unread" | "read" | "failed"
/** Kiểu khung theo Figma type (message-reply là message có MessageReply; writing là typing). */
type MessageType =
  | "message"
  | "file"
  | "audio"
  | "video"
  | "image"
  | "link-minimal"
  | "link-preview"

const LABELS = {
  unread: "Sent",
  read: "Read",
  failed: "Not delivered",
  typing: "Typing",
  playVoice: "Play voice message",
}

const STATUS: Record<MessageStatus, { icon: React.ReactNode; color: string }> =
  {
    unread: { icon: <CheckIcon />, color: "text-fg-quaternary" },
    read: { icon: <CheckDoubleIcon />, color: "text-fg-brand-secondary" },
    failed: { icon: <CircleWarningIcon />, color: "text-fg-error-primary" },
  }

/**
 * Màn cảm ứng không rê chuột được: chạm vào tin thì cụm thao tác hiện; chạm lại, chạm chỗ khác hoặc focus rời tin thì ẩn.
 * Chạm vào link, nút trong tin thì chỉ link, nút đó chạy.
 */
function useTapped() {
  const [tapped, setTapped] = React.useState<Element | null>(null)
  const byTouch = React.useRef(false)
  React.useEffect(() => {
    if (!tapped) return
    const leave = (e: Event) => {
      if (!tapped.contains(e.target as Node)) setTapped(null)
    }
    document.addEventListener("pointerdown", leave, true)
    document.addEventListener("focusin", leave, true)
    return () => {
      document.removeEventListener("pointerdown", leave, true)
      document.removeEventListener("focusin", leave, true)
    }
  }, [tapped])
  return {
    tapped: tapped !== null,
    onPointerDown: (e: React.PointerEvent) => {
      byTouch.current = e.pointerType !== "mouse"
    },
    onClick: (e: React.MouseEvent) => {
      const message = e.currentTarget
      const target = e.target as Element
      if (!byTouch.current || e.defaultPrevented) return
      // Cú bấm trong khung nổi mở từ tin (Menu, Popover) cũng nổi lên tới đây.
      if (!message.contains(target)) return
      if (target.closest("a, button, input, select, textarea, summary, video"))
        return
      setTapped((now) => (now ? null : message))
    },
  }
}

type MessageProps = Omit<React.ComponentProps<"article">, "children"> & {
  /** Tin mình gửi: không avatar, khung nền bg-primary, góc trên phải vuông. */
  sent?: boolean
  /** Tên người gửi: Text sm Medium, text-secondary. Cũng là tên của article. */
  name: React.ReactNode
  /** Giờ gửi: Text xs, text-tertiary. Chuỗi hiển thị; đặt dateTime để máy đọc được. */
  time?: React.ReactNode
  /** Giá trị máy đọc của giờ (thuộc tính dateTime của thẻ time), ví dụ "2026-12-17T09:41". */
  dateTime?: string
  /** Trạng thái gửi cạnh giờ, chỉ tin gửi (Figma showStatusIcon): unread một dấu, read hai dấu brand, failed cảnh báo đỏ. */
  status?: MessageStatus
  /** Avatar md 32 bên trái, chỉ tin nhận. */
  avatar?: React.ReactNode
  /**
   * Kiểu khung (Figma type): message (mặc định, đệm 8 và 12); file, audio (nền bg-primary, đệm 12);
   * video, image (không khung, nội dung tràn); link-minimal, link-preview (đệm 12).
   */
  type?: MessageType
  /** Đang soạn (Figma type writing): khung ba chấm, không có giờ và nội dung. */
  typing?: boolean
  /** Hàng cảm xúc dưới khung (Figma showReactions), ví dụ BubbleReactions. */
  reactions?: React.ReactNode
  /** Cụm thao tác hiện khi rê chuột, focus hoặc chạm vào tin (Figma actionsPanel): MessageActions. */
  actions?: React.ReactNode
  /** Nội dung trong khung: chữ, MessageReply, tệp, ảnh. */
  children?: React.ReactNode
}

/** Một tin dạng dòng: avatar, tên và giờ, khung viền bo 8 (góc phía người gửi vuông), cảm xúc, thao tác khi rê chuột hoặc chạm. */
function Message({
  sent = false,
  name,
  time,
  dateTime,
  status,
  avatar,
  type = "message",
  typing = false,
  reactions,
  actions,
  className,
  children,
  onPointerDown,
  onClick,
  ...props
}: MessageProps) {
  const labels = useLabels("message", LABELS)
  const nameId = React.useId()
  const tap = useTapped()
  const hasActions = actions != null && !typing
  const st = sent && status ? STATUS[status] : null
  return (
    <article
      data-slot="message"
      data-sent={sent || undefined}
      data-type={type}
      data-tapped={(hasActions && tap.tapped) || undefined}
      aria-labelledby={nameId}
      className={cn("group/message flex w-full items-start gap-xl", className)}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        tap.onPointerDown(e)
      }}
      onClick={(e) => {
        onClick?.(e)
        if (hasActions) tap.onClick(e)
      }}
      {...props}
    >
      {!sent && avatar != null ? (
        <span data-slot="message-avatar" className="flex shrink-0">
          {avatar}
        </span>
      ) : null}
      <div
        data-slot="message-content"
        className="flex min-w-0 flex-1 flex-col gap-sm"
      >
        <header
          data-slot="message-header"
          className="flex min-h-5 items-center gap-md"
        >
          <span
            id={nameId}
            dir="auto"
            className={cn(
              OWN_NAME,
              "min-w-0 flex-1 text-sm font-medium text-secondary"
            )}
            onPointerEnter={titleWhenCut}
          >
            {name}
          </span>
          {!typing && (time != null || st) ? (
            <span className="flex shrink-0 items-center gap-xxs text-xs text-tertiary">
              {time != null ? <time dateTime={dateTime}>{time}</time> : null}
              {st ? (
                <span
                  role="img"
                  aria-label={status ? labels[status] : undefined}
                  className={cn("flex [&_svg]:size-4", st.color)}
                >
                  {st.icon}
                </span>
              ) : null}
            </span>
          ) : null}
        </header>
        <div className="relative flex flex-col items-start">
          {typing ? (
            <div
              data-slot="message-body"
              role="status"
              aria-label={labels.typing}
              className="flex items-center gap-xs rounded-md rounded-ss-none bg-secondary p-lg inset-ring inset-ring-(--color-border-secondary)"
            >
              {[
                ["bg-fg-tertiary", "items-end"],
                ["bg-fg-quaternary", "items-start"],
                ["bg-fg-tertiary", "items-end"],
              ].map(([bg, align], i) => (
                <span key={i} aria-hidden className={cn("flex h-2", align)}>
                  <span
                    className={cn(
                      "size-1 rounded-full motion-safe:animate-pulse",
                      bg
                    )}
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                </span>
              ))}
            </div>
          ) : (
            <div
              data-slot="message-body"
              className={cn(
                // Vài đoạn văn trong một tin: cách nhau 16 (gap 6 cộng 10), bằng cỡ chữ.
                "flex w-full flex-col gap-sm text-md wrap-break-word text-primary [&>:is(p,ul,ol)+:is(p,ul,ol)]:mt-lg",
                type !== "video" &&
                  type !== "image" && [
                    "rounded-md inset-ring inset-ring-(--color-border-secondary)",
                    sent ? "rounded-se-none" : "rounded-ss-none",
                    type === "message" ? "px-xl py-md" : "p-xl",
                    type === "file" || type === "audio" || sent
                      ? "bg-primary"
                      : "bg-secondary",
                  ]
              )}
            >
              <InlineText dir="auto">{children}</InlineText>
            </div>
          )}
          {hasActions ? (
            <div
              data-slot="message-actions-anchor"
              className={cn(
                "absolute end-md -bottom-3xl z-10 transition-opacity duration-100 motion-reduce:transition-none",
                // Đang ẩn thì không bắt cú bấm, cú chạm dành cho tin ngay dưới.
                "pointer-events-none opacity-0",
                "group-hover/message:pointer-events-auto group-hover/message:opacity-100",
                "group-focus-within/message:pointer-events-auto group-focus-within/message:opacity-100",
                "group-data-tapped/message:pointer-events-auto group-data-tapped/message:opacity-100",
                // Menu mở từ một nút trong cụm: cụm ở lại tới khi menu đóng.
                "has-aria-expanded:pointer-events-auto has-aria-expanded:opacity-100"
              )}
            >
              {actions}
            </div>
          ) : null}
        </div>
        {reactions != null && !typing ? (
          <div
            data-slot="message-reactions"
            className="flex justify-end [&_[data-slot=bubble-reactions]]:gap-xs"
          >
            {reactions}
          </div>
        ) : null}
      </div>
    </article>
  )
}

/** Trích tin được trả lời trong khung (Figma type message-reply): viền trái 3 px border-brand, Text sm, text-tertiary; nền ngược với khung (tin nhận bg-primary, tin gửi bg-secondary). */
function MessageReply({
  className,
  children,
  ...props
}: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="message-reply"
      className={cn(
        "w-full rounded-md bg-primary px-xl py-md text-sm text-tertiary forced-edge group-data-sent/message:bg-secondary",
        "shadow-[inset_3px_0_0_var(--color-border-brand),inset_0_0_0_1px_var(--color-border-secondary)] forced-colors:border forced-colors:border-s-3 forced-colors:border-s-[Highlight]",
        "rtl:shadow-[inset_-3px_0_0_var(--color-border-brand),inset_0_0_0_1px_var(--color-border-secondary)]",
        className
      )}
      {...props}
    >
      <InlineText dir="auto" className="block">
        {children}
      </InlineText>
    </blockquote>
  )
}

/**
 * Cụm thao tác của tin (Figma .Message action panel): luôn ở chế độ tối (Figma ghim mode Dark), nền bg-primary-alt, bo 8, đệm 6 và 8, khe 6, shadow-xl.
 * Cần aria-label. Tab vào một lần, ← → đi giữa các nút: hội thoại dài không phải Tab qua từng nút của từng tin.
 */
function MessageActions({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-actions"
      data-theme="dark"
      role="toolbar"
      onKeyDown={(event) => {
        onKeyDown?.(event)
        toolbarKeys(event)
      }}
      className={cn(
        "flex items-center gap-sm rounded-md bg-primary-alt px-md py-sm shadow-xl forced-edge print:break-inside-avoid pointer-coarse:gap-xl",
        className
      )}
      {...props}
    />
  )
}

type MessageActionProps = Omit<
  React.ComponentProps<"button">,
  "children" | "aria-label"
> & {
  /** Icon 16 từ @healing-icons/react. */
  icon: React.ReactNode
  /** Tên đọc (bắt buộc), ví dụ "Trả lời". */
  accessibleLabel: string
}

/** Một nút trong MessageActions (Figma .Message action button): ô 20, icon 16 fg-quaternary, hover fg-quaternary-hover. Màn cảm ứng: vùng chạm 32. */
function MessageAction({
  icon,
  accessibleLabel,
  className,
  ...props
}: MessageActionProps) {
  return (
    <ButtonRoot
      data-slot="message-action"
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className={cn(
        "relative inline-flex size-5 items-center justify-center rounded-xs p-xxs text-fg-quaternary outline-none [&_svg]:size-4",
        "pointer-coarse:after:absolute pointer-coarse:after:-inset-sm",
        "transition-colors duration-100 hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex">
        {icon}
      </span>
    </ButtonRoot>
  )
}

type MessageFileProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Icon loại tệp 40 (Figma File type icon), ví dụ ảnh thu nhỏ hoặc icon. */
  icon: React.ReactNode
  /** Tên tệp: Text sm Medium, text-secondary, cắt bớt khi dài. */
  fileName: React.ReactNode
  /** Dung lượng: Text sm, text-tertiary. */
  fileSize?: React.ReactNode
}

/** Tệp đính kèm (Figma type file): icon 40 cách 12, tên và dung lượng. Đặt trong Message type="file". */
function MessageFile({
  icon,
  fileName,
  fileSize,
  className,
  ...props
}: MessageFileProps) {
  return (
    <div
      data-slot="message-file"
      className={cn("flex min-w-0 items-center gap-xl", className)}
      {...props}
    >
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center [&_img]:size-10 [&_img]:rounded-md [&_svg]:size-10"
      >
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col text-sm">
        <span
          dir="auto"
          className={cn(OWN_NAME, "font-medium text-secondary")}
          onPointerEnter={titleWhenCut}
        >
          {fileName}
        </span>
        {fileSize != null ? (
          <span className="text-tertiary">{fileSize}</span>
        ) : null}
      </span>
    </div>
  )
}

/** Độ cao vạch sóng âm mẫu (0..1), lặp theo chiều rộng; chỉ để trang trí. */
const WAVE = [
  0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.3, 0.65, 0.85, 0.45, 0.7, 0.95, 0.4,
  0.6, 0.8, 0.5, 0.3, 0.55, 0.75,
]

type MessageAudioProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Thời lượng hoặc thời gian còn lại: Text xs, text-tertiary. */
  duration: React.ReactNode
  /** Đang phát: nút đổi sang tạm dừng (aria-pressed). */
  playing?: boolean
  /** Bấm nút phát, tạm dừng. */
  onPlayingChange?: (playing: boolean) => void
  /** Tên nút, mặc định "Play voice message". */
  playLabel?: string
}

/** Tin thoại (Figma type audio): nút phát tròn 32 fg-brand-primary_alt, sóng âm trang trí (vạch 1 px như Figma), thời lượng. Đặt trong Message type="audio". */
function MessageAudio({
  duration,
  playing = false,
  onPlayingChange,
  playLabel,
  className,
  ...props
}: MessageAudioProps) {
  const labels = useLabels("message", LABELS)
  return (
    <div
      data-slot="message-audio"
      // Như Audio player: âm thanh chạy từ trái sang phải ở mọi ngôn ngữ.
      dir="ltr"
      className={cn("flex items-center gap-md", className)}
      {...props}
    >
      <button
        type="button"
        aria-label={playLabel ?? labels.playVoice}
        aria-pressed={playing}
        onClick={() => onPlayingChange?.(!playing)}
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full forced-action bg-fg-brand-primary-alt text-fg-white outline-none focus-visible:shadow-focus-ring [&_svg]:size-4"
      >
        {playing ? (
          <MediaPauseIcon aria-hidden />
        ) : (
          <MediaPlayIcon aria-hidden />
        )}
      </button>
      <span
        aria-hidden
        className="flex h-8 min-w-0 flex-1 items-center gap-xxs overflow-hidden text-fg-brand-primary-alt"
      >
        {Array.from({ length: 128 }, (_, i) => (
          <span
            key={i}
            className="w-px shrink-0 rounded-full bg-current"
            style={{ height: `${WAVE[i % WAVE.length]! * 100}%` }}
          />
        ))}
      </span>
      <span className="shrink-0 text-xs text-tertiary tabular-nums">
        {duration}
      </span>
    </div>
  )
}

type MessageImageProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** Ảnh (img): khung 4:3, bo 6, viền border-image. */
  children: React.ReactNode
  /** Tên tệp dưới ảnh: Text sm Medium, text-secondary. */
  fileName?: React.ReactNode
  /** Dung lượng: Text sm, text-tertiary. */
  fileSize?: React.ReactNode
}

/** Ảnh gửi kèm (Figma type image): khung 4:3 bo 6, tên và dung lượng phía dưới. Đặt trong Message type="image". */
function MessageImage({
  fileName,
  fileSize,
  className,
  children,
  ...props
}: MessageImageProps) {
  return (
    <figure
      data-slot="message-image"
      className={cn(
        "flex w-full flex-col gap-sm print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm after:absolute after:inset-0 after:rounded-sm after:inset-ring after:inset-ring-(--color-border-image) [&_img]:size-full [&_img]:object-cover">
        {children}
      </div>
      {fileName != null ? (
        <figcaption className="flex min-w-0 items-center gap-xs text-sm">
          <span
            dir="auto"
            className={cn(
              OWN_NAME,
              "min-w-0 flex-1 font-medium text-secondary"
            )}
            onPointerEnter={titleWhenCut}
          >
            {fileName}
          </span>
          {fileSize != null ? (
            <span className="shrink-0 text-tertiary">{fileSize}</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

/**
 * Video gửi kèm (Figma type video): khung 16:9 bo 8, viền alpha-black-10; con là VideoPlayer size sm như Figma, hoặc thẻ video
 * có controls. Đặt trong Message type="video".
 */
function MessageVideo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-video"
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-md bg-secondary after:pointer-events-none after:absolute after:inset-0 after:rounded-md after:inset-ring after:inset-ring-(--color-alpha-black-10) print:break-inside-avoid [&>video]:size-full [&>video]:object-cover",
        // VideoPlayer tự có viền: chỉ cần rộng đầy khung và bo theo khung. Không cắt, để thấy viền focus của nó.
        "*:max-w-full *:rounded-[inherit] has-[>[data-slot=video-player]]:overflow-visible has-[>[data-slot=video-player]]:after:hidden",
        className
      )}
      {...props}
    />
  )
}

type MessageLinkCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Tiêu đề trang: Text sm Medium, text-secondary. */
  title: React.ReactNode
  /** Mô tả ngắn: Text sm, text-tertiary. */
  description?: React.ReactNode
}

/** Thẻ tóm tắt liên kết (Figma type link-minimal): icon link 16, tiêu đề, mô tả; nền bg-primary, viền, bo 8. */
function MessageLinkCard({
  title,
  description,
  className,
  ...props
}: MessageLinkCardProps) {
  return (
    <div
      data-slot="message-link-card"
      className={cn(
        "flex w-full gap-sm rounded-md bg-primary py-md ps-md pe-xl text-sm inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="flex pt-xxs text-fg-quaternary [&_svg]:size-4"
      >
        <LinkIcon />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          dir="auto"
          className={cn(OWN_NAME, "font-medium text-secondary")}
          onPointerEnter={titleWhenCut}
        >
          {title}
        </span>
        {description != null ? (
          <span
            dir="auto"
            className={cn(OWN_NAME, "text-tertiary")}
            onPointerEnter={titleWhenCut}
          >
            {description}
          </span>
        ) : null}
      </span>
    </div>
  )
}

/** Ảnh xem trước của liên kết (Figma type link-preview, Open graph image): tỉ lệ 1.91:1, bo 6, viền border-image. */
function MessageLinkPreview({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-link-preview"
      className={cn(
        "relative aspect-[1.91/1] w-full overflow-hidden rounded-sm after:absolute after:inset-0 after:rounded-sm after:inset-ring after:inset-ring-(--color-border-image) [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

/** Đường dẫn trong tin: Text md, text-brand-secondary, gạch chân khi rê chuột, xuống dòng khi dài. */
function MessageLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="message-link"
      className={cn(
        "box-decoration-clone text-md break-all text-brand-secondary underline-offset-2 outline-none hover:underline focus-visible:rounded-xs focus-visible:shadow-focus-ring",
        className
      )}
      {...props}
    />
  )
}

export {
  Message,
  MessageAction,
  MessageActions,
  MessageAudio,
  MessageFile,
  MessageImage,
  MessageLink,
  MessageLinkCard,
  MessageLinkPreview,
  MessageReply,
  MessageVideo,
}
export type {
  MessageActionProps,
  MessageAudioProps,
  MessageFileProps,
  MessageImageProps,
  MessageLinkCardProps,
  MessageProps,
  MessageStatus,
  MessageType,
}
