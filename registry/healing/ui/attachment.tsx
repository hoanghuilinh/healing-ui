"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import FileIcon from "@healing-icons/react/outline/file"
import ImageIcon from "@healing-icons/react/outline/image"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { isLinkElement } from "@/registry/healing/lib/element"
import { localePercent } from "@/registry/healing/lib/digits"
import {
  asWritten,
  OWN_NAME,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"
import { Progress } from "@/registry/healing/ui/progress"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"

// Figma: Prompt attachment (18365:906). Bảng ánh xạ: docs/mapping/attachment.md.
// Tệp đính kèm trước khi gửi lời nhắc (Prompt input) hoặc trong bong bóng đã gửi (không có nút gỡ).
// Danh sách tệp của một form (dung lượng đã tải, thanh tiến độ rộng) dùng FileUpload (FileUploadItem).

const LABELS = {
  list: "Attachments",
  open: (name: string) => `Open ${name}`,
  uploading: "Uploading...",
  error: "Upload failed",
  progress: (name: string) => `Uploading ${name}`,
  retry: (name: string) => `Retry upload of ${name}`,
  cancel: (name: string) => `Cancel upload of ${name}`,
  remove: (name: string) => `Remove ${name}`,
}

type AttachmentsProps = React.ComponentProps<"ul"> & {
  /** Tên danh sách. Mặc định "Attachments". */
  "aria-label"?: string
}

/** Danh sách tệp đính kèm: hàng ngang, xuống dòng khi hết chỗ, khe 8. */
function Attachments({
  className,
  "aria-label": label,
  ...props
}: AttachmentsProps) {
  const labels = useLabels("attachment", LABELS)
  return (
    <ul
      data-slot="attachments"
      aria-label={label ?? labels.list}
      className={cn("flex flex-wrap gap-md", className)}
      {...props}
    />
  )
}

type AttachmentStatus = "uploading" | "complete" | "error"

type AttachmentProps = Omit<React.ComponentProps<"li">, "children"> & {
  /** file: icon loại tệp 40, tên, dung lượng (mặc định) · image: ảnh thu nhỏ 56 × 56. */
  type?: "file" | "image"
  /** Tên tệp: cắt bằng dấu ba chấm (rộng tối đa 280); là alt của ảnh. */
  name: string
  /** Dung lượng, ví dụ "1,2 MB" (type file). */
  size?: React.ReactNode
  /** Ảnh thu nhỏ (type image). Chưa có, hoặc trình duyệt không mở được, thì là ô xám có icon ảnh. */
  src?: string
  /** Icon loại tệp 40 (type file). Mặc định theo đuôi trong tên tệp (FileTypeIcon), tên không có đuôi thì ô xám có icon tệp. */
  icon?: React.ReactNode
  /** uploading: đang tải lên · complete: đã có (mặc định) · error: tải hỏng, viền đỏ và lý do. Ảnh hỏng hiện thành thẻ để có chỗ cho lý do. */
  status?: AttachmentStatus
  /** 0 đến 100 khi uploading: thanh tiến độ. Không truyền thì là vòng quay kèm statusText. */
  progress?: number
  /** Chữ trạng thái: mặc định "Uploading..." khi đang tải, "Upload failed" khi hỏng. Nêu lý do nếu biết ("Tệp lớn hơn 10 MB"). */
  statusText?: React.ReactNode
  /** Có thì tệp hỏng có nút thử lại. */
  onRetry?: () => void
  /** Tên nút thử lại, mặc định "Retry upload of " + tên tệp. */
  retryLabel?: string
  /** Địa chỉ tệp đã gửi: bấm cả thẻ (hoặc ảnh) để mở. Đi kèm target, download của thẻ a. */
  href?: string
  target?: React.HTMLAttributeAnchorTarget
  download?: boolean | string
  /** Bấm cả thẻ (hoặc ảnh) để mở bản xem trước do nơi dùng vẽ (Dialog, Drawer). */
  onOpen?: () => void
  /** Phần tử để mở của nơi dùng, phủ cả thẻ: <DialogTrigger />, <Link href="…" />. Thay cho href, onOpen. */
  render?: React.ReactElement
  /** Tên nút mở, mặc định "Open " + tên tệp. Link thì tên là tên tệp. */
  openLabel?: string
  /** Có thì hiện nút gỡ (Figma showRemove), lúc đang tải là nút huỷ. Tệp đã gửi thì bỏ. */
  onRemove?: () => void
  /** Tên nút gỡ, mặc định "Remove " + tên tệp, lúc đang tải là "Cancel upload of " + tên tệp. */
  removeLabel?: string
}

/** Một tệp đính kèm: thẻ file (viền, bo 12, đệm 8) hoặc ảnh 56 có nút gỡ nổi góc trên phải. */
function Attachment({
  type = "file",
  name,
  size,
  src,
  icon,
  status,
  progress,
  statusText,
  onRetry,
  retryLabel,
  href,
  target,
  download,
  onOpen,
  render,
  openLabel,
  onRemove,
  removeLabel,
  className,
  ...props
}: AttachmentProps) {
  const labels = useLabels("attachment", LABELS)
  const locale = useLocale()
  const image = type === "image"
  const uploading = status === "uploading"
  const failed = status === "error"
  // Ảnh 56 không đủ chỗ cho lý do và nút thử lại: ảnh hỏng thành thẻ, ảnh thu nhỏ nằm ở chỗ của icon.
  const tile = image && !failed

  // Ảnh không mở được (HEIC của iPhone trên Chrome, link hỏng) hoặc chưa có src: ô xám có icon.
  const picture = React.useRef<HTMLImageElement>(null)
  const [broken, setBroken] = React.useState<string>()
  React.useEffect(() => {
    // Hỏng trước khi trang kịp chạy thì sự kiện error đã qua: hỏi lại một lần. SVG không ghi cỡ cũng có naturalWidth 0 nên không kết luận ngay.
    const el = picture.current
    if (!el?.complete || el.naturalWidth) return
    const probe = new Image()
    probe.onerror = () => setBroken(src)
    probe.src = el.src
    return () => {
      probe.onerror = null
    }
  }, [src])
  const shown = image && src !== undefined && src !== broken
  const frame = cn(
    "shrink-0 outline-1 -outline-offset-1 outline-(--color-border-image) outline-solid",
    tile ? "size-14 rounded-xl" : "size-10 rounded-xs"
  )

  // Phần bấm để mở phủ cả thẻ, nút thử lại và nút gỡ nằm trên.
  const link =
    href !== undefined ? (
      <a
        href={href}
        target={target}
        download={download}
        rel={target === "_blank" ? "noreferrer" : undefined}
      />
    ) : undefined
  const opener = render ?? link ?? (onOpen && <ButtonRoot onClick={onOpen} />)
  const openName =
    openLabel ?? (isLinkElement(opener) ? name : labels.open(name))

  // Chưa biết đã tải bao nhiêu (không truyền, hoặc chia cho tổng bằng 0): vòng quay thay cho thanh.
  const percent =
    progress !== undefined && Number.isFinite(progress)
      ? Math.min(100, Math.max(0, progress))
      : undefined

  return (
    <li
      data-slot="attachment"
      data-type={type}
      data-status={status}
      className={cn(
        "relative print:break-inside-avoid",
        tile
          ? "size-14 shrink-0"
          : [
              "flex max-w-[280px] min-w-0 items-center gap-md rounded-xl bg-primary p-md",
              failed
                ? "inset-ring-2 inset-ring-(--color-border-error)"
                : "inset-ring inset-ring-(--color-border-secondary)",
              // Thẻ không co giãn theo chữ trạng thái: rộng ít nhất bằng khổ mẫu của Figma.
              status && "min-w-[min(200px,100%)]",
              opener &&
                "transition-colors duration-100 has-[[data-slot=attachment-open]:focus-visible]:shadow-focus-ring has-[[data-slot=attachment-open]:hover]:bg-primary-hover motion-reduce:transition-none",
            ],
        className
      )}
      {...props}
    >
      {shown ? (
        // Ảnh người dùng vừa chọn (blob URL), không qua next/image.
        <picture className="contents">
          <img
            ref={picture}
            src={src}
            alt={opener || failed ? "" : name}
            onError={() => setBroken(src)}
            className={cn("object-cover", frame)}
          />
        </picture>
      ) : image ? (
        <span
          data-slot="attachment-icon"
          role={opener || failed ? undefined : "img"}
          aria-label={opener || failed ? undefined : name}
          className={cn(
            "flex items-center justify-center bg-tertiary text-fg-quaternary [&_svg]:size-5",
            frame
          )}
        >
          <ImageIcon aria-hidden />
        </span>
      ) : (
        <span
          data-slot="attachment-icon"
          className="flex size-10 shrink-0 items-center justify-center"
        >
          {icon ??
            (/\.\w+$/.test(name) ? (
              <FileTypeIcon format={name} />
            ) : (
              <span className="flex size-10 items-center justify-center rounded-xs bg-tertiary text-fg-quaternary [&_svg]:size-5">
                <FileIcon aria-hidden />
              </span>
            ))}
        </span>
      )}
      {tile ? (
        uploading && (
          <span
            data-slot="attachment-progress"
            className={cn(
              "absolute inset-0 flex items-end rounded-xl p-sm",
              shown
                ? // Lớp phủ để thanh nổi trên mọi ảnh. Tương phản cao: bỏ lớp phủ để còn thấy ảnh, thanh và vòng quay tự có nền.
                  "bg-overlay-control text-fg-white forced-colors:bg-transparent"
                : "text-tertiary"
            )}
          >
            {percent !== undefined ? (
              <Progress
                value={percent}
                aria-label={labels.progress(name)}
                className={
                  shown
                    ? "[&_[data-slot=progress-indicator]]:bg-fg-white [&_[data-slot=progress-track]]:bg-overlay-track"
                    : "[&_[data-slot=progress-track]]:bg-quaternary"
                }
              />
            ) : (
              <span
                role="progressbar"
                aria-label={labels.progress(name)}
                className="flex rounded-full forced-colors:bg-[Canvas]"
              >
                <SpinnerGraphic size="inline" className="size-4" />
              </span>
            )}
          </span>
        )
      ) : (
        <span className="flex min-w-0 flex-1 flex-col">
          <span
            data-slot="attachment-name"
            dir="auto"
            className={cn(OWN_NAME, "text-sm font-medium text-primary")}
            onPointerEnter={titleWhenCut}
          >
            {opener && !image ? (
              <Opener
                render={opener}
                label={openName}
                className="block max-w-full truncate [text-align:inherit] after:absolute after:inset-0 after:z-1 after:rounded-xl"
              >
                {name}
              </Opener>
            ) : (
              name
            )}
          </span>
          {uploading ? (
            percent !== undefined ? (
              <span className="flex items-center gap-md">
                <Progress
                  value={percent}
                  aria-label={labels.progress(name)}
                  className="min-w-0 flex-1"
                />
                {/* Chừa sẵn chỗ cho "100%": số dài ra thì thanh không ngắn lại. */}
                <span
                  aria-hidden
                  suppressHydrationWarning
                  data-slot="attachment-percent"
                  data-longest={localePercent(100, locale)}
                  className="text-end text-xs font-medium text-secondary tabular-nums before:invisible before:block before:h-0 before:content-[attr(data-longest)]"
                >
                  {localePercent(percent, locale)}
                </span>
              </span>
            ) : (
              <span
                data-slot="attachment-status"
                className="flex gap-xs text-xs text-tertiary"
              >
                <SpinnerGraphic size="inline" className="h-lh" />
                <span className="min-w-0">
                  {asWritten(statusText ?? labels.uploading)}
                </span>
              </span>
            )
          ) : failed ? (
            <span
              role="alert"
              data-slot="attachment-status"
              className="text-xs font-medium text-error-primary"
            >
              {/* Nhiều tệp cùng tải: lời báo đọc riêng một mình phải nói rõ tệp nào. */}
              <span className="sr-only">{name}: </span>
              {asWritten(statusText ?? labels.error)}
            </span>
          ) : size != null ? (
            <span data-slot="attachment-size" className="text-xs text-tertiary">
              {size}
            </span>
          ) : null}
        </span>
      )}
      {opener && image ? (
        <Opener
          render={opener}
          label={openName}
          className="absolute inset-0 z-1 rounded-xl focus-visible:shadow-focus-ring"
        />
      ) : null}
      {onRemove || (failed && onRetry) ? (
        <span
          data-slot="attachment-actions"
          className={cn(
            "z-2 flex shrink-0 gap-xxs",
            tile && "absolute end-xs top-xs"
          )}
        >
          {failed && onRetry ? (
            <ButtonUtility
              size="3xs"
              hierarchy="tertiary"
              icon={<RefreshIcon />}
              accessibleLabel={retryLabel ?? labels.retry(name)}
              onClick={onRetry}
            />
          ) : null}
          {onRemove ? (
            <ButtonUtility
              size={tile ? "4xs" : "3xs"}
              hierarchy={tile ? "elevated" : "tertiary"}
              icon={<XmarkIcon />}
              accessibleLabel={
                removeLabel ??
                (uploading ? labels.cancel(name) : labels.remove(name))
              }
              onClick={onRemove}
            />
          ) : null}
        </span>
      ) : null}
    </li>
  )
}

/** Link, nút hoặc phần tử của nơi dùng, mang chung một kiểu phủ cả thẻ. */
function Opener({
  render,
  label,
  className,
  children,
}: {
  render: React.ReactElement
  label: string
  className: string
  children?: string
}) {
  return useRender({
    render,
    props: {
      "data-slot": "attachment-open",
      // Chữ đang hiện đã đúng là tên thì không cần thêm.
      "aria-label": label === children ? undefined : label,
      className: cn("cursor-pointer outline-none", className),
      onPointerEnter: titleWhenCut,
      children,
    },
  })
}

export { Attachments, Attachment }
export type { AttachmentsProps, AttachmentProps, AttachmentStatus }
