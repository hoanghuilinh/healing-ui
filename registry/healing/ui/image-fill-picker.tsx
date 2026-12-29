"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import ArrowRotateClockwiseIcon from "@healing-icons/react/outline/arrow-rotate-clockwise"
import CloudUploadIcon from "@healing-icons/react/outline/cloud-upload"

import { FieldSide } from "@/registry/healing/lib/field-scope"
import {
  IMAGE_ADJUSTMENTS,
  type ImageAdjustment,
  type ImageFill,
  type ImageFit,
  type ImageRotation,
} from "@/registry/healing/lib/fill"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { holdPointer } from "@/registry/healing/lib/hold-pointer"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  DRAG_AREA,
  type PickerFormProps,
  PickerFrame,
} from "@/registry/healing/ui/color-picker"
import { COLOR_CHECKER } from "@/registry/healing/ui/color-swatch"
import { FillView } from "@/registry/healing/ui/fill-view"
import { Link } from "@/registry/healing/ui/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Image fill picker theo Figma Color picker type=image-upload 12423:52146 (docs/mapping/color-picker.md).
// Khung xem trước là chỗ chọn hoặc thả ảnh; cách đặt ảnh (phủ kín, thấy trọn, lặp lại), xoay 90 độ, bảy mức chỉnh màu.
// Chỉnh màu là bộ lọc SVG lúc hiện (FillView): tệp gốc không bị sửa, đổi lại lúc nào cũng được.

type ImageFillPickerLabels = Record<ImageAdjustment, string> & {
  upload: string
  drag: string
  replace: string
  uploading: string
  /** Tệp không đọc được như ảnh, hoặc không đúng accept. */
  wrongType: string
  failed: string
  fit: string
  fill: string
  /** Kiểu "thấy trọn ảnh" trong danh sách cách đặt ảnh. */
  contain: string
  tile: string
  rotate: string
  reset: string
}

const LABELS: ImageFillPickerLabels = {
  upload: "Click to upload",
  drag: "or drag and drop",
  replace: "Replace",
  uploading: "Uploading...",
  wrongType: "This file is not a supported image.",
  failed: "Upload failed. Try again.",
  fit: "Image size",
  fill: "Fill",
  contain: "Fit",
  tile: "Tile",
  rotate: "Rotate 90 degrees",
  reset: "Reset",
  exposure: "Exposure",
  contrast: "Contrast",
  saturation: "Saturation",
  temperature: "Temperature",
  tint: "Tint",
  highlights: "Highlights",
  shadows: "Shadows",
}

type ImageFillPickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> &
  PickerFormProps & {
    /** Bắt buộc có ảnh. Dùng trong Field: chưa có thì Form báo lỗi và đưa focus tới nút chọn ảnh. */
    required?: boolean
    /** null: chưa có ảnh. */
    value?: ImageFill | null
    defaultValue?: ImageFill | null
    onValueChange?: (value: ImageFill) => void
    /**
     * Lưu tệp lên máy chủ rồi trả về địa chỉ ảnh; báo lỗi (reject) thì hiện câu thử lại. Không truyền thì dùng địa chỉ tạm
     * của trình duyệt, chỉ sống tới khi đóng trang.
     */
    upload?: (file: File) => Promise<string>
    /** Kiểu tệp nhận, như thuộc tính accept. Mặc định "image/*". */
    accept?: string
    /** Các mức chỉnh ảnh, theo thứ tự hiện. Mặc định cả bảy; mảng rỗng thì không có. */
    adjustments?: readonly ImageAdjustment[]
    labels?: Partial<ImageFillPickerLabels>
    /** Bỏ khung (đặt trong Fill picker hoặc popover có khung riêng). Mặc định false. */
    bare?: boolean
  }

const FITS: readonly ImageFit[] = ["fill", "fit", "tile"]

/** Tệp có đúng kiểu ghi trong accept không: hộp chọn tệp tự lọc, còn kéo thả thì không. */
function accepts(file: File, accept: string) {
  return accept.split(",").some((part) => {
    const kind = part.trim().toLowerCase()
    if (kind.startsWith(".")) return file.name.toLowerCase().endsWith(kind)
    if (kind.endsWith("/*")) return file.type.startsWith(kind.slice(0, -1))
    return file.type === kind
  })
}

/** Thử mở như ảnh: tệp hỏng hoặc đổi đuôi thì báo lỗi ngay, không để khung trống. */
const tryImage = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve()
    image.onerror = () => reject(new Error("not an image"))
    image.src = src
  })

const hasFiles = (event: React.DragEvent) =>
  event.dataTransfer.types.includes("Files")

/** Giá trị của lần vẽ mới nhất, cho việc xong trễ (ảnh tải lên) không dùng nhầm bản cũ. */
function useLatest<T>(value: T) {
  const ref = React.useRef(value)
  React.useEffect(() => {
    ref.current = value
  })
  return ref
}

/** Bảng chọn và chỉnh ảnh nền (Figma Color picker type=image-upload): rộng 320, đệm 20, các phần cách 16. */
function ImageFillPicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  upload,
  accept = "image/*",
  adjustments: shown = IMAGE_ADJUSTMENTS,
  labels: labelsProp,
  bare = false,
  className,
  ref,
  ...props
}: ImageFillPickerProps) {
  const labels = useLabels("image-fill-picker", LABELS, labelsProp)
  const locale = useLocale()
  const labelsId = React.useId()
  const [state, setState] = React.useState(defaultValue)
  const value = valueProp === undefined ? state : valueProp
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<"wrongType" | "failed" | null>(null)
  const [dragover, setDragover] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const slidersRef = React.useRef<HTMLDivElement>(null)

  const change = (next: ImageFill) => {
    setState(next)
    onValueChange?.(next)
  }
  const latest = useLatest({ change, fit: value?.fit })

  // Form nhập lại trong lúc ảnh còn đang tải: ảnh đó của lượt điền trước, tải
  // xong cũng bỏ.
  const turn = React.useRef(0)
  const own = useFormReset(
    ref,
    () => {
      turn.current += 1
      setState(defaultValue)
      setError(null)
      setBusy(false)
    },
    valueProp
  )

  const take = async (file: File | undefined) => {
    if (!file || busy) return
    setError(null)
    setBusy(true)
    const mine = turn.current
    const local = URL.createObjectURL(file)
    const finish = (failed: typeof error, src?: string) => {
      const late = mine !== turn.current
      if (late || src !== local) URL.revokeObjectURL(local)
      if (late) return
      setBusy(false)
      setError(failed)
      // Ảnh mới: giữ cách đặt ảnh, bỏ xoay và chỉnh màu vì đó là của ảnh cũ.
      if (src) latest.current.change({ src, fit: latest.current.fit ?? "fill" })
    }
    try {
      if (!accepts(file, accept)) throw new Error("wrong type")
      await tryImage(local)
    } catch {
      return finish("wrongType")
    }
    try {
      finish(null, upload ? await upload(file) : local)
    } catch {
      finish("failed")
    }
  }

  const levels = value?.adjustments ?? {}
  const adjusted = shown.some((name) => levels[name])
  const adjust = (name: ImageAdjustment, level: number) =>
    value && change({ ...value, adjustments: { ...levels, [name]: level } })

  return (
    <PickerFrame
      data-slot="image-fill-picker"
      value={value ? JSON.stringify(value) : ""}
      className={cn(
        "flex w-80 max-w-full flex-col gap-2xl text-sm",
        !bare &&
          "rounded-2xl bg-primary p-3xl shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
        className
      )}
      {...props}
      ref={own}
    >
      <div
        data-slot="image-fill-picker-area"
        data-dragover={dragover || undefined}
        onDragEnter={(e) => {
          if (!hasFiles(e)) return
          e.preventDefault()
          setDragover(true)
        }}
        onDragOver={(e) => {
          if (!hasFiles(e)) return
          e.preventDefault()
          e.dataTransfer.dropEffect = "copy"
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setDragover(false)
        }}
        onDrop={(e) => {
          if (!hasFiles(e)) return
          e.preventDefault()
          setDragover(false)
          void take(e.dataTransfer.files[0])
        }}
        className={cn(
          "relative aspect-square w-full overflow-hidden rounded-lg",
          COLOR_CHECKER,
          "bg-size-[32px_32px]",
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-lg data-dragover:after:border-2 data-dragover:after:border-brand",
          // Ảnh sáng trên nền sáng vẫn thấy mép, như mọi ảnh khác trong hệ thống.
          value && "after:inset-ring after:inset-ring-(--color-border-image)"
        )}
      >
        {value ? (
          <FillView
            fill={{ type: "image", image: value }}
            className="absolute inset-0"
          />
        ) : null}
        {/* Nút giữ nguyên chỗ trong cây React khi chuyển từ "Click to upload" sang "Replace" để không mất focus. */}
        <div
          className={cn(
            "absolute flex flex-col items-center gap-md",
            value
              ? "end-md bottom-md"
              : "inset-0 justify-center rounded-lg bg-overlay-control forced-colors:bg-[Canvas]"
          )}
        >
          <Button
            size={value ? "xs" : "sm"}
            hierarchy={value ? "overlay" : "secondary"}
            iconLeading={<CloudUploadIcon />}
            loading={busy}
            loadingLabel={labels.uploading}
            onClick={() => inputRef.current?.click()}
          >
            {value ? labels.replace : labels.upload}
          </Button>
          {value ? null : (
            <span className="text-sm font-semibold text-white">
              {labels.drag}
            </span>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          hidden
          tabIndex={-1}
          accept={accept}
          onChange={(e) => {
            void take(e.currentTarget.files?.[0])
            // Chọn lại đúng tệp cũ vẫn phải báo thay đổi.
            e.currentTarget.value = ""
          }}
        />
      </div>
      <p role="alert" className="text-sm text-error-primary empty:sr-only">
        {error ? labels[error] : null}
      </p>
      <div className="flex flex-col gap-xl">
        <div className="flex h-8 items-center gap-xl">
          <Select
            size="sm"
            items={FITS.map((fit) => ({
              value: fit,
              label: fit === "fit" ? labels.contain : labels[fit],
            }))}
            value={value?.fit ?? "fill"}
            disabled={!value}
            onValueChange={(next) => value && change({ ...value, fit: next! })}
          >
            {/* Figma Menu type=button-link: chữ Semibold text-tertiary, mũi tên 12 cách chữ 4. */}
            <SelectTrigger
              variant="inline"
              aria-label={labels.fit}
              className={cn(
                "gap-xs font-semibold text-tertiary [&_[data-slot=select-icon]_svg]:size-3",
                value && "hover:text-tertiary-hover"
              )}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FITS.map((fit) => (
                <SelectItem key={fit} value={fit}>
                  {fit === "fit" ? labels.contain : labels[fit]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="flex-1" />
          {value && adjusted ? (
            <Link
              size="xs"
              hierarchy="gray"
              onClick={() => {
                change({ ...value, adjustments: {} })
                // Nút này biến mất ngay sau đó: đưa focus tới thanh đầu tiên.
                slidersRef.current?.querySelector("input")?.focus()
              }}
            >
              {labels.reset}
            </Link>
          ) : null}
          <ButtonUtility
            size="xs"
            hierarchy="tertiary"
            icon={<ArrowRotateClockwiseIcon />}
            accessibleLabel={labels.rotate}
            disabled={!value}
            onClick={() =>
              value &&
              change({
                ...value,
                rotation: (((value.rotation ?? 0) + 90) % 360) as ImageRotation,
              })
            }
          />
        </div>
        {shown.length ? (
          <div
            ref={slidersRef}
            className="grid grid-cols-[minmax(5.5rem,max-content)_minmax(0,1fr)] items-center gap-x-xl gap-y-2xl"
          >
            {shown.map((name) => (
              <React.Fragment key={name}>
                <span
                  id={`${labelsId}-${name}`}
                  className={cn(
                    "font-semibold",
                    value ? "text-secondary" : "text-disabled"
                  )}
                >
                  {labels[name]}
                </span>
                <LevelSlider
                  labelledBy={`${labelsId}-${name}`}
                  value={levels[name] ?? 0}
                  locale={locale}
                  disabled={!value}
                  onValueChange={(level) => adjust(name, level)}
                />
              </React.Fragment>
            ))}
          </div>
        ) : null}
      </div>
    </PickerFrame>
  )
}

/**
 * Thanh mức chỉnh -100 đến 100, 0 ở giữa: phần tô chạy từ giữa ra. Kéo tới gần giữa thì hút về đúng 0 (phím và trình đọc
 * màn hình thì không, vì đi từng nấc nhỏ sẽ kẹt ở 0);
 * số hiện trên tay nắm khi đang kéo hoặc focus bằng bàn phím.
 */
function LevelSlider({
  value,
  onValueChange,
  labelledBy,
  locale,
  disabled,
}: {
  value: number
  onValueChange: (value: number) => void
  labelledBy: string
  locale: string | undefined
  disabled: boolean
}) {
  return (
    <FieldSide>
      <SliderPrimitive.Root
        data-slot="image-fill-picker-slider"
        min={-100}
        max={100}
        value={value}
        disabled={disabled}
        locale={locale}
        format={{ signDisplay: "exceptZero" }}
        thumbAlignment="edge"
        onValueChange={(next, { reason }) => {
          const pointer = reason === "drag" || reason === "track-press"
          onValueChange(pointer && Math.abs(next) < 4 ? 0 : next)
        }}
        className="group/level data-disabled:opacity-50"
      >
        <SliderPrimitive.Control
          {...DRAG_AREA}
          onPointerDown={holdPointer}
          className="flex h-5 w-full touch-none items-center select-none data-disabled:cursor-not-allowed"
        >
          <SliderPrimitive.Track className="relative h-3 w-full rounded-full border border-primary bg-tertiary">
            <span
              aria-hidden
              className="absolute inset-y-0 bg-(--color-fg-brand-primary)"
              style={{
                // Tay nắm 16 nằm trong thanh nên quãng chạy ngắn hơn thanh 16; nửa quãng ứng với 100.
                insetInlineStart: `calc(50% + (50% - 8px) * ${Math.min(value, 0) / 100})`,
                width: `calc((50% - 8px) * ${Math.abs(value) / 100})`,
              }}
            />
            <SliderPrimitive.Thumb
              aria-labelledby={labelledBy}
              className={cn(
                "size-4 cursor-grab rounded-full border border-(--color-fg-quaternary) bg-(--color-white) shadow-md outline-none has-focus-visible:shadow-focus-ring-shadow-sm data-dragging:cursor-grabbing data-disabled:cursor-not-allowed",
                // Vùng bấm 24.
                "before:absolute before:-inset-1 before:rounded-full"
              )}
            >
              <SliderPrimitive.Value
                aria-hidden
                className="pointer-events-none absolute bottom-[calc(100%+6px)] left-1/2 z-1 hidden -translate-x-1/2 rounded-md bg-inverse-solid px-md py-xs text-xs font-semibold text-primary-on-inverse tabular-nums group-has-focus-visible/level:block group-data-dragging/level:block"
              />
            </SliderPrimitive.Thumb>
          </SliderPrimitive.Track>
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>
    </FieldSide>
  )
}

export { ImageFillPicker, useLatest }
export type { ImageFillPickerLabels, ImageFillPickerProps }
