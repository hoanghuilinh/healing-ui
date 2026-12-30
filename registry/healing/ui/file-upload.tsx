"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleXmarkIcon from "@healing-icons/react/outline/circle-xmark"
import CloudUploadIcon from "@healing-icons/react/outline/cloud-upload"
import FileIcon from "@healing-icons/react/outline/file"
import TrashIcon from "@healing-icons/react/outline/trash"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { FieldOwner } from "@/registry/healing/lib/field-scope"
import { localePercent } from "@/registry/healing/lib/digits"
import { asWritten, OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Progress } from "@/registry/healing/ui/progress"

// Figma: File upload (1175:101149), .File upload base (1175:100312), File upload item (1175:100366).
// Bảng ánh xạ: docs/mapping/file-upload.md. Vùng thả là nút mở hộp chọn tệp; kéo thả là cách phụ.

const LABELS = {
  action: "Click to upload",
  drag: "or drag and drop",
  uploading: "Uploading...",
  complete: "Complete",
  error: "Upload failed",
  retry: "Try again",
  progress: (name: string) => `Uploading ${name}`,
  cancel: (name: string) => `Cancel upload of ${name}`,
  remove: (name: string) => `Remove ${name}`,
  replace: (name: string) => `Replace ${name}`,
}

type FileUploadSize = "sm" | "md"

type FileUploadDropzoneProps = Omit<React.ComponentProps<"button">, "onDrop" | "children"> & {
  /** sm: một hàng cao 64 (khung hẹp) · md: cao 124, canh giữa (mặc định). */
  size?: FileUploadSize
  /** Kiểu tệp nhận (thuộc tính accept của input file), ví dụ "image/*,.pdf". */
  accept?: string
  /** Chọn nhiều tệp. */
  multiple?: boolean
  /** Nhận tệp đã chọn hoặc thả vào. */
  onFilesChange?: (files: File[]) => void
  /** Chữ hành động (màu brand). Mặc định "Click to upload". */
  action?: React.ReactNode
  /** Chữ sau hành động. Mặc định "or drag and drop". */
  dragText?: React.ReactNode
  /** Gợi ý định dạng, dung lượng (Text xs). */
  hint?: React.ReactNode
  /** Lỗi: viền border-error; trong Field đang lỗi thì tự có. Đứng riêng thì nối chữ lỗi vào nút bằng aria-describedby. */
  invalid?: boolean
  /** Icon trong featured icon. Mặc định cloud-upload. */
  icon?: React.ReactNode
}

/**
 * Vùng chọn tệp: nút mở hộp chọn tệp của hệ điều hành, thả tệp vào cũng được. Tên nút gồm chữ hành động và gợi ý; trong Field
 * thì nhãn đứng trước. Tệp là của nơi dùng giữ (onFilesChange): form không nhận gì từ vùng này.
 */
function FileUploadDropzone({
  className,
  size = "md",
  accept,
  multiple,
  onFilesChange,
  action,
  dragText,
  hint,
  invalid,
  icon,
  disabled: disabledProp,
  id,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  onClick,
  onDragEnter,
  onDragOver,
  onDragLeave,
  ...props
}: FileUploadDropzoneProps) {
  const labels = useLabels("file-upload", LABELS)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const textId = React.useId()
  const [dragover, setDragover] = React.useState(false)
  const take = (list: FileList | null) => {
    if (!list || list.length === 0) return
    const files = Array.from(list)
    onFilesChange?.(multiple ? files : files.slice(0, 1))
  }
  return (
    <FieldOwner
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabledProp}
    >
      {({ disabled, invalid: fieldInvalid, trigger, input, frame }) => (
        <>
          <ButtonRoot
            data-slot="file-upload-dropzone"
            data-size={size}
            data-dragover={dragover || undefined}
            data-invalid={invalid || fieldInvalid ? true : undefined}
            disabled={disabled}
            className={cn(
              "group/dropzone flex w-full cursor-pointer rounded-xl bg-primary text-start print:break-inside-avoid",
              // Viền nét đứt vẽ bằng outline lệch vào trong 1 px: như stroke INSIDE của Figma, không đổi kích thước (124, 64).
              "outline outline-dashed -outline-offset-1 outline-(--color-border-secondary)",
              "transition-[background-color,outline-color,box-shadow] duration-100 motion-reduce:transition-none",
              "hover:bg-primary-hover hover:outline-(--color-border-primary) focus-visible:shadow-focus-ring",
              "data-dragover:bg-brand-primary data-dragover:outline-[1.5px] data-dragover:-outline-offset-[1.5px] data-dragover:outline-(--color-border-brand)",
              "data-invalid:outline-(--color-border-error)",
              "data-disabled:cursor-not-allowed data-disabled:bg-secondary data-disabled:outline-(--color-border-secondary)",
              // data-disabled nằm trong :where nên thua hover: phải ghi cả lúc đang trỏ. Đang lỗi thì viền đỏ giữ nguyên.
              "data-disabled:hover:bg-secondary not-data-invalid:data-disabled:hover:outline-(--color-border-secondary)",
              size === "md" ? "flex-col items-center gap-xl px-4xl py-2xl text-center" : "items-center gap-xl px-2xl py-xl",
              className
            )}
            onClick={(e) => {
              onClick?.(e)
              if (!e.defaultPrevented) inputRef.current?.click()
            }}
            onDragEnter={(e) => {
              onDragEnter?.(e)
              e.preventDefault()
              if (!disabled) setDragover(true)
            }}
            onDragOver={(e) => {
              onDragOver?.(e)
              e.preventDefault()
              if (!disabled) e.dataTransfer.dropEffect = "copy"
            }}
            onDragLeave={(e) => {
              onDragLeave?.(e)
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragover(false)
            }}
            onDrop={(e) => {
              e.preventDefault()
              setDragover(false)
              if (!disabled) take(e.dataTransfer.files)
            }}
            // Nút không mang aria-invalid: câu lỗi của Field đã nằm trong aria-describedby.
            {...mergeProps<"button">(frame, props, trigger(textId), { "aria-invalid": undefined })}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex shrink-0 items-center justify-center rounded-full bg-primary text-fg-secondary shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary)",
                "group-data-disabled/dropzone:text-fg-disabled",
                size === "md" ? "size-10 [&_svg]:size-5" : "size-8 [&_svg]:size-4"
              )}
            >
              {icon ?? <CloudUploadIcon />}
            </span>
            <span id={textId} className={cn("flex max-w-full min-w-0 flex-col gap-xs *:max-w-full", size === "md" && "items-center")}>
              <span className="text-sm text-tertiary group-data-disabled/dropzone:text-disabled">
                <span className="font-semibold text-brand-secondary group-data-disabled/dropzone:text-disabled not-group-data-disabled/dropzone:group-hover/dropzone:text-brand-secondary-hover">
                  {action ?? labels.action}
                </span>{" "}
                <span>{dragText ?? labels.drag}</span>
              </span>
              {hint && <span className="text-xs text-tertiary group-data-disabled/dropzone:text-disabled">{asWritten(hint)}</span>}
            </span>
          </ButtonRoot>
          {input}
          <input
            ref={inputRef}
            type="file"
            hidden
            tabIndex={-1}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={(e) => {
              take(e.currentTarget.files)
              e.currentTarget.value = ""
            }}
          />
        </>
      )}
    </FieldOwner>
  )
}

/** Hàng đợi tệp dưới vùng thả: danh sách, khe 12. Đặt aria-label (ví dụ "Tệp đã chọn"). */
function FileUploadList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="file-upload-list" className={cn("flex flex-col gap-xl", className)} {...props} />
}

type FileUploadStatus = "uploading" | "complete" | "error"

type FileUploadItemProps = Omit<React.ComponentProps<"li">, "children"> & {
  /** Tên tệp (cắt một dòng). */
  name: string
  /** Dung lượng, ví dụ "200 KB" hoặc "20 KB / 200 KB". */
  size?: React.ReactNode
  /** uploading · complete · error. Mặc định uploading. */
  status?: FileUploadStatus
  /** 0 đến 100 khi uploading. */
  progress?: number
  /** bar: thanh tiến độ dưới tên (mặc định) · fill: nền dòng tô theo tiến độ, chữ phần trăm. */
  type?: "bar" | "fill"
  /** Icon đầu dòng (icon loại tệp hoặc ảnh thu nhỏ alt rỗng). Mặc định icon file 20. */
  icon?: React.ReactNode
  /** Chữ trạng thái. Mặc định "Uploading...", "Complete", "Upload failed". */
  statusText?: React.ReactNode
  /** Bấm X khi đang tải (huỷ) hoặc thùng rác khi xong, lỗi (xoá). Không truyền thì không có nút. */
  onRemove?: () => void
  /** Có hàm thì có nút thay tệp trước nút xoá (Figma showReplace, chế độ một tệp): bấm mở hộp chọn tệp, chọn xong nhận tệp mới. */
  onReplace?: (file: File) => void
  /** Kiểu tệp nhận khi thay, như accept của vùng thả. */
  accept?: string
  /** Tên đọc của nút thay tệp. Mặc định "Replace" kèm tên tệp. */
  replaceLabel?: string
  /** Có hàm thì dòng lỗi có nút thử lại. */
  onRetry?: () => void
  /** Chữ nút thử lại. Mặc định "Try again". */
  retryLabel?: React.ReactNode
}

/**
 * Một tệp trong hàng đợi: tên, dung lượng, trạng thái, tiến độ, nút thay tệp, nút huỷ hoặc xoá. Lỗi: viền border-error 2, chữ
 * lỗi đọc ngay (role alert). Nút có tên kèm tên tệp.
 */
function FileUploadItem({
  className,
  name,
  size,
  status = "uploading",
  progress = 0,
  type = "bar",
  icon,
  statusText,
  onRemove,
  onReplace,
  accept,
  replaceLabel,
  onRetry,
  retryLabel,
  ...props
}: FileUploadItemProps) {
  const picker = React.useRef<HTMLInputElement>(null)
  const value = Math.min(100, Math.max(0, progress))
  const labels = useLabels("file-upload", LABELS)
  const locale = useLocale()
  const text = statusText ?? labels[status]
  const StatusIcon = status === "uploading" ? CloudUploadIcon : status === "complete" ? CircleCheckIcon : CircleXmarkIcon
  return (
    <li
      data-slot="file-upload-item"
      data-status={status}
      className={cn(
        "relative isolate flex items-start gap-md overflow-hidden rounded-xl bg-primary p-2xl print:break-inside-avoid",
        // Viền ở lớp ::after trên cùng: nền tô tiến độ (type fill) không che viền.
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-(--color-border-secondary) after:content-['']",
        "data-[status=error]:after:inset-ring-2 data-[status=error]:after:inset-ring-(--color-border-error)",
        className
      )}
      {...props}
    >
      {type === "fill" && status === "uploading" && (
        <span
          aria-hidden="true"
          // Tương phản cao: nền không hiện, vạch dọc 2 px chỉ chỗ đã tải tới.
          className="absolute inset-y-0 start-0 -z-10 bg-secondary transition-[width] duration-200 motion-reduce:transition-none forced-colors:border-e-2 forced-colors:border-[Highlight]"
          style={{ width: `${value}%` }}
        />
      )}
      <span
        className={cn(
          "flex shrink-0",
          status === "error" && !icon ? "text-fg-error-secondary" : "text-fg-quaternary",
          icon ? "[&_img]:size-10 [&_img]:rounded-md [&_img]:object-cover" : "[&_svg]:size-5",
          type === "fill" && !icon && "pt-xxs"
        )}
      >
        {icon ?? <FileIcon aria-hidden="true" />}
      </span>
      <span className={cn("flex min-w-0 flex-1 flex-col", status === "error" ? "gap-sm" : "gap-xs")}>
        <span className="flex flex-col gap-xxs">
          <span dir="auto" className={cn(OWN_NAME, "text-sm font-medium text-secondary")} onPointerEnter={titleWhenCut}>
            {name}
          </span>
          {/* Vạch ngăn nằm bên trái trạng thái, ngoài mép khung khi trạng thái đứng đầu dòng: xuống dòng thì vạch tự mất. */}
          <span className="flex flex-wrap items-center gap-x-[17px] overflow-x-clip text-sm text-tertiary">
            {size && <span className="min-w-0">{size}</span>}
            <span
              role={status === "error" ? "alert" : undefined}
              className={cn(
                "relative flex min-w-0 items-start gap-xs [&_svg]:h-lh [&_svg]:w-4 [&_svg]:shrink-0",
                "before:absolute before:-start-[9px] before:top-1 before:h-3 before:w-px before:bg-(--color-border-primary)",
                status === "error" ? "font-medium text-error-primary" : status === "complete" ? "font-medium text-success-primary" : "text-tertiary"
              )}
            >
              <StatusIcon
                aria-hidden="true"
                className={status === "error" ? "text-fg-error-primary" : status === "complete" ? "text-fg-success-primary" : "text-fg-quaternary"}
              />
              {/* Nhiều tệp cùng tải: lời báo lỗi đọc riêng một mình phải nói rõ tệp nào. */}
              {status === "error" && <span className="sr-only">{name}: </span>}
              <span suppressHydrationWarning className="min-w-0">{type === "fill" && status === "uploading" ? localePercent(value, locale) : text}</span>
            </span>
          </span>
        </span>
        {type === "bar" && status === "uploading" && (
          <Progress value={value} size="md" labelPosition="right" aria-label={labels.progress(name)} />
        )}
        {status === "error" && onRetry && (
          <span className="flex">
            <Button size="2xs" hierarchy="tertiary" tone="danger" iconLeading={<RefreshIcon />} onClick={onRetry}>
              {retryLabel ?? labels.retry}
            </Button>
          </span>
        )}
      </span>
      {(onReplace ?? onRemove) && (
        <span className="ms-xs flex shrink-0 gap-xs">
          {onReplace && (
            <>
              <IconButton
                size="2xs"
                hierarchy="tertiary"
                icon={<RefreshIcon />}
                accessibleLabel={replaceLabel ?? labels.replace(name)}
                onClick={() => picker.current?.click()}
              />
              <input
                ref={picker}
                type="file"
                hidden
                tabIndex={-1}
                accept={accept}
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0]
                  // Chọn lại đúng tệp cũ vẫn phải báo.
                  e.currentTarget.value = ""
                  if (file) onReplace(file)
                }}
              />
            </>
          )}
          {onRemove && (
            <IconButton
              size="2xs"
              hierarchy="tertiary"
              icon={status === "uploading" ? <XmarkIcon /> : <TrashIcon />}
              accessibleLabel={status === "uploading" ? labels.cancel(name) : labels.remove(name)}
              onClick={onRemove}
            />
          )}
        </span>
      )}
    </li>
  )
}

/** Đổi số byte thành chữ gọn: 200 KB, 1.2 MB ("vi-VN": 1,2 MB). */
function formatFileSize(bytes: number, locale = "en-US") {
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  let n = bytes
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: i === 0 ? 0 : 1 }).format(n)} ${units[i]}`
}

export { FileUploadDropzone, FileUploadItem, FileUploadList, formatFileSize }
export type { FileUploadDropzoneProps, FileUploadItemProps, FileUploadSize, FileUploadStatus }
