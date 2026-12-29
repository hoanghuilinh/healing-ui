"use client"

import * as React from "react"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import Upload4Icon from "@healing-icons/react/fill/upload-4"

import { FieldOwner, onLeave, useGroupRef } from "@/registry/healing/lib/field-scope"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback, AvatarImage, type AvatarShape } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"

// Figma Image upload (13781:94629), bảng ánh xạ docs/mapping/image-upload.md.
// Ảnh xem trước (Avatar 3xl 64) bên trái, khối chữ và nút Upload, Remove bên phải. Khác File upload: một ảnh, không dropzone.

const LABELS = { upload: "Upload", remove: "Remove", uploading: "Uploading..." }

type ImageUploadProps = Omit<React.ComponentProps<"div">, "title" | "onChange"> & {
  /** vertical (mặc định): ảnh căn đầu khối chữ · horizontal: ảnh căn giữa dọc. */
  alignment?: "vertical" | "horizontal"
  title?: React.ReactNode
  description?: React.ReactNode
  /** Ảnh hiện tại (URL). Có ảnh thì hiện nút Remove. Không có: hình người giữ chỗ. */
  src?: string
  /** alt của ảnh; mặc định "" khi không có (ảnh trang trí cạnh tiêu đề). */
  alt?: string
  /** circle (ảnh đại diện, mặc định) · rounded (logo). */
  shape?: AvatarShape
  /** Đang tải: nút Upload ở trạng thái loading, aria-busy trên ảnh. */
  uploading?: boolean
  /** Dòng lỗi (role alert, nối với nút Upload bằng aria-describedby). Nêu nguyên nhân và cách sửa. */
  error?: React.ReactNode
  /** Chọn tệp xong (chưa kiểm dung lượng, kích thước: việc của ứng dụng). */
  onFileSelect?: (file: File) => void
  /** Có thì hiện nút Remove khi đã có ảnh. */
  onRemove?: () => void
  /** Kiểu tệp nhận. Mặc định "image/*". */
  accept?: string
  /** Mặc định "Upload"; lỗi do mạng thì đổi thành "Try again". */
  uploadLabel?: string
  removeLabel?: string
  uploadingLabel?: string
  disabled?: boolean
}

function ImageUpload({
  alignment = "vertical",
  title,
  description,
  src,
  alt = "",
  shape = "circle",
  uploading = false,
  error,
  onFileSelect,
  onRemove,
  accept = "image/*",
  uploadLabel,
  removeLabel,
  uploadingLabel,
  disabled: disabledProp,
  className,
  onBlur,
  ref,
  ...props
}: ImageUploadProps) {
  const own = useGroupRef(ref)
  const labels = useLabels("image-upload", LABELS)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const titleId = `${id}-title`
  const errorId = `${id}-error`
  const uploadId = `${id}-upload`
  const named = title != null || !!props["aria-label"] || !!props["aria-labelledby"]
  return (
    <div
      // Tiêu đề (hoặc tên tự đặt) là tên của nhóm: nút chỉ ghi Upload, Remove, phải biết là của ảnh nào.
      role={named ? "group" : undefined}
      aria-labelledby={title != null ? titleId : undefined}
      data-slot="image-upload"
      data-alignment={alignment}
      className={cn("flex w-full gap-3xl", alignment === "horizontal" ? "items-center" : "items-start", className)}
      {...props}
      ref={own}
      onBlur={onLeave(onBlur)}
    >
      <Avatar size="3xl" shape={shape} aria-busy={uploading || undefined} className="shrink-0">
        {src && <AvatarImage src={src} alt={alt} />}
        <AvatarFallback />
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-md">
        {title != null && (
          <p id={titleId} className="text-md font-semibold text-primary">
            {asWritten(title)}
          </p>
        )}
        {description != null && <p className="text-sm text-tertiary">{asWritten(description)}</p>}
        {error != null && (
          <p id={errorId} role="alert" className="flex items-start gap-sm text-sm text-error-primary">
            <span aria-hidden="true" className="flex h-lh shrink-0 items-center text-fg-error-secondary">
              <CircleWarningIcon className="size-4" />
            </span>
            <span>{error}</span>
          </p>
        )}
        {/* Trong Field, nhãn và gợi ý của Field là của nút Upload. */}
        <FieldOwner disabled={disabledProp} aria-describedby={error != null ? errorId : undefined}>
          {({ disabled, trigger, input, frame }) => (
            <div className="flex flex-wrap items-center gap-md">
              <Button
                size="sm"
                hierarchy="secondary"
                iconLeading={<Upload4Icon />}
                loading={uploading}
                loadingLabel={uploadingLabel ?? labels.uploading}
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                {...frame}
                {...trigger(uploadId)}
              >
                <span id={uploadId}>{uploadLabel ?? labels.upload}</span>
              </Button>
              {src && onRemove && !uploading && (
                <Button size="sm" hierarchy="tertiary" tone="danger" disabled={disabled} onClick={onRemove}>
                  {removeLabel ?? labels.remove}
                </Button>
              )}
              {input}
            </div>
          )}
        </FieldOwner>
        <span aria-live="polite" className="sr-only">
          {uploading ? (uploadingLabel ?? labels.uploading) : ""}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          hidden
          tabIndex={-1}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0]
            if (file) onFileSelect?.(file)
            e.currentTarget.value = ""
          }}
        />
      </div>
    </div>
  )
}

export { ImageUpload }
export type { ImageUploadProps }
