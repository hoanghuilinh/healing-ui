"use client"

import * as React from "react"
import { FileIcon, XmarkIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"

// Figma: Prompt attachment (18365:906). Bảng ánh xạ: docs/mapping/attachment.md.
// Tệp đã đính kèm trước khi gửi lời nhắc (Prompt input) hoặc trong bong bóng đã gửi (không có nút gỡ).
// Danh sách tải lên có tiến độ dùng FileUpload (FileUploadItem), không dùng Attachment.

const LABELS = {
  list: "Attachments",
  remove: (name: string) => `Remove ${name}`,
}

type AttachmentsProps = React.ComponentProps<"ul"> & {
  /** Tên danh sách. Mặc định "Attachments". */
  "aria-label"?: string
}

/** Danh sách tệp đính kèm: hàng ngang, xuống dòng khi hết chỗ, khe 8. */
function Attachments({ className, "aria-label": label, ...props }: AttachmentsProps) {
  const labels = useLabels("attachment", LABELS)
  return <ul data-slot="attachments" aria-label={label ?? labels.list} className={cn("flex flex-wrap gap-md", className)} {...props} />
}

type AttachmentProps = Omit<React.ComponentProps<"li">, "children"> & {
  /** file: icon loại tệp 40, tên, dung lượng (mặc định) · image: ảnh thu nhỏ 56 × 56. */
  type?: "file" | "image"
  /** Tên tệp: cắt bằng dấu ba chấm (rộng tối đa 280); là alt của ảnh. */
  name: string
  /** Dung lượng, ví dụ "1,2 MB" (type file). */
  size?: React.ReactNode
  /** Ảnh thu nhỏ (type image). */
  src?: string
  /** Icon loại tệp 40 (type file). Mặc định theo đuôi trong tên tệp (FileTypeIcon), tên không có đuôi thì ô xám có icon tệp. */
  icon?: React.ReactNode
  /** Địa chỉ tệp đã gửi: bấm cả thẻ (hoặc ảnh) để mở. Đi kèm target, download của thẻ a. */
  href?: string
  target?: React.HTMLAttributeAnchorTarget
  download?: boolean | string
  /** Có thì hiện nút gỡ (Figma showRemove). Tệp đã gửi thì bỏ. */
  onRemove?: () => void
  /** Tên nút gỡ, mặc định "Remove " + tên tệp. */
  removeLabel?: string
}

/** Một tệp đính kèm: thẻ file (viền, bo 12, đệm 8) hoặc ảnh 56 có nút gỡ nổi góc trên phải. */
function Attachment({
  type = "file",
  name,
  size,
  src,
  icon,
  href,
  target,
  download,
  onRemove,
  removeLabel,
  className,
  ...props
}: AttachmentProps) {
  const labels = useLabels("attachment", LABELS)
  const label = removeLabel ?? labels.remove(name)
  // Liên kết phủ cả thẻ, nút gỡ (nếu có) nằm trên.
  const link = href !== undefined && {
    href,
    target,
    download,
    rel: target === "_blank" ? "noreferrer" : undefined,
  }
  if (type === "image") {
    return (
      <li data-slot="attachment" data-type="image" className={cn("relative size-14 shrink-0", className)} {...props}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh người dùng vừa chọn (blob URL), không qua next/image */}
        <img
          src={src}
          alt={link ? "" : name}
          className="size-14 rounded-xl object-cover outline-1 -outline-offset-1 outline-(--color-border-image) outline-solid"
        />
        {link ? (
          <a {...link} aria-label={name} className="absolute inset-0 rounded-xl outline-none focus-visible:shadow-focus-ring" />
        ) : null}
        {onRemove ? (
          <ButtonUtility
            size="4xs"
            hierarchy="elevated"
            icon={<XmarkIcon />}
            accessibleLabel={label}
            onClick={onRemove}
            className="absolute top-xs right-xs"
          />
        ) : null}
      </li>
    )
  }
  return (
    <li
      data-slot="attachment"
      data-type="file"
      className={cn(
        "relative flex max-w-[280px] min-w-0 items-center gap-md rounded-xl bg-primary p-md inset-ring inset-ring-(--color-border-secondary)",
        link && "transition-colors duration-100 has-[a:hover]:bg-primary-hover has-[a:focus-visible]:shadow-focus-ring motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <span data-slot="attachment-icon" className="flex size-10 shrink-0 items-center justify-center">
        {icon ??
          (/\.\w+$/.test(name) ? (
            <FileTypeIcon format={name} />
          ) : (
            <span className="flex size-10 items-center justify-center rounded-md bg-tertiary text-fg-quaternary [&_svg]:size-5">
              <FileIcon aria-hidden />
            </span>
          ))}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span data-slot="attachment-name" className="truncate text-sm font-medium text-primary">
          {link ? (
            <a {...link} className="outline-none after:absolute after:inset-0 after:z-1 after:rounded-xl">
              {name}
            </a>
          ) : (
            name
          )}
        </span>
        {size != null ? (
          <span data-slot="attachment-size" className="text-xs text-tertiary">
            {size}
          </span>
        ) : null}
      </span>
      {onRemove ? (
        <ButtonUtility
          size="3xs"
          hierarchy="tertiary"
          icon={<XmarkIcon />}
          accessibleLabel={label}
          onClick={onRemove}
          className="z-2"
        />
      ) : null}
    </li>
  )
}

export { Attachments, Attachment }
export type { AttachmentsProps, AttachmentProps }
