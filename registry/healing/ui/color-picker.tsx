"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import EyeDropperIcon from "@healing-icons/react/outline/eye-dropper"
import PlusIcon from "@healing-icons/react/outline/plus"

import {
  AREA_GRADIENT,
  BLACK,
  clamp,
  type ColorFormat,
  DEFAULT_COLOR,
  hexToHsva,
  hslToHsva,
  type Hsva,
  hsvaToHex,
  hsvaToHsl,
  hsvaToRgb,
  HUE_GRADIENT,
  inkOn,
  normalizeHex,
  PALETTE,
  PALETTE_STEPS,
  rgbToHsva,
} from "@/registry/healing/lib/color"
import {
  localeDigits,
  localePercent,
  plainDigits,
} from "@/registry/healing/lib/digits"
import {
  FieldOwner,
  FieldPart,
  FieldSide,
} from "@/registry/healing/lib/field-scope"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Color picker theo Figma Color picker 12423:52680, Color swatch, .Color swatch handle (docs/mapping/color-picker.md).
// shadcn chưa có. Tự dựng, không thêm thư viện màu: vùng màu (bão hoà × độ sáng), thanh hue, thanh độ trong,
// ô mã HEX, nút hút màu (khi trình duyệt có EyeDropper), hàng màu đã lưu.
// Chọn chuyển màu là Gradient picker, ảnh là Image fill picker, cả ba tab Solid, Gradient, Image là Fill picker (tệp riêng).
// Định dạng ô nhập (Figma .Color inputs): ô chọn HEX · RGB · HSL (thẻ select gốc, chạy tốt trong
// popover của Color input), RGB, HSL là 3 ô số; giá trị phát ra vẫn luôn là mã hex.
// Giá trị: chuỗi "#RRGGBB" (có độ trong thì "#RRGGBBAA"), chữ hoa.
// A11y (Figma): vùng màu là slider 2 chiều có aria-valuetext "Saturation 60%, Brightness 80%" (← → bão hoà, ↑ ↓ độ sáng);
// thanh hue, độ trong là slider; ô màu đã lưu là radio có tên (mã hex nếu không đặt tên).

type SwatchSize = "sm" | "md"

/**
 * Ô màu chọn được (Figma Color swatch type default): Radio của Base UI quanh ColorSwatch 16 (sm) hoặc 20 (md), đặt trong
 * RadioGroup. hover: quầng alpha-black-10 dày 4, viền ô alpha-black-20 · chọn: vòng fg-primary 2 cách ô 2 ·
 * focus: vòng focus-ring sát ô khi chưa chọn (ngoài 28), ngoài vòng chọn khi đã chọn (ngoài 32).
 */
function ColorSwatchItem({
  color,
  size = "md",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Radio.Root>, "className"> & {
  color: string
  size?: SwatchSize
  className?: string
}) {
  return (
    <FieldPart>
      <Radio.Root
        data-slot="color-swatch-item"
        className={cn(
          "group/swatch flex size-6 items-center justify-center rounded-full outline-none",
          "data-checked:[&>[data-slot=color-swatch]]:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-fg-primary)]",
          "forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-2 forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-offset-2 forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-[Highlight] forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-solid",
          "not-data-checked:hover:[&>[data-slot=color-swatch]]:shadow-[0_0_0_4px_var(--color-alpha-black-10)]",
          "hover:[&>[data-slot=color-swatch]]:after:inset-ring-(--color-alpha-black-20)",
          "not-data-checked:focus-visible:[&>[data-slot=color-swatch]]:shadow-focus-ring",
          size === "sm"
            ? "data-checked:focus-visible:forced-focus-ring data-checked:focus-visible:[&>[data-slot=color-swatch]]:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-fg-primary),0_0_0_6px_var(--color-focus-ring)]"
            : "data-checked:focus-visible:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-focus-ring)] data-checked:focus-visible:forced-focus-ring",
          className
        )}
        {...props}
      >
        <ColorSwatch
          color={color}
          className={size === "sm" ? "size-4" : undefined}
        />
      </Radio.Root>
    </FieldPart>
  )
}

/** Vùng bấm 24 (xl 28) quanh dấu cộng, và cỡ của dấu cộng, bằng ô màu cùng size (Figma Color swatch). */
const ACTION: Record<ColorSwatchActionSize, [hit: string, circle: string]> = {
  sm: ["size-6", "size-4"],
  md: ["size-6", "size-5"],
  lg: ["size-6", "size-6"],
  xl: ["size-7", "size-7"],
}

type ColorSwatchActionSize = "sm" | "md" | "lg" | "xl"

/**
 * Nút thêm màu, đứng cuối hàng ô màu (Figma Color swatch type action). Đặt cạnh nhóm radio, không đặt bên trong: nó chạy
 * một hành động, không phải một màu để chọn. Trong ColorPicker variant preview thì truyền vào swatchesAction.
 */
function ColorSwatchAction({
  size = "md",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  /** Bằng ô màu đứng cạnh: sm 16 · md 20 · lg 24 · xl 28. */
  size?: ColorSwatchActionSize
}) {
  const labels = useLabels("color-picker", LABELS)
  const [hit, circle] = ACTION[size]
  return (
    <ButtonRoot
      data-slot="color-swatch-action"
      aria-label={labels.addSwatch}
      className={cn(
        "group/action flex shrink-0 items-center justify-center rounded-full outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        hit,
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "flex items-center justify-center rounded-full text-fg-quaternary",
          "group-focus-visible/action:bg-primary group-focus-visible/action:shadow-focus-ring",
          "group-not-data-disabled/action:group-hover/action:bg-primary-hover group-not-data-disabled/action:group-hover/action:text-fg-quaternary-hover",
          circle
        )}
      >
        <PlusIcon className="size-full" />
      </span>
    </ButtonRoot>
  )
}

const pct = (n: number) => `${Math.round(n * 100)}%`

const noopSubscribe = () => () => undefined

/** Nền ô cờ cho màu trong suốt: trắng và đen 10%, giống nhau ở giao diện sáng, tối (Figma) và tương phản cao để màu nhìn không bị lệch. */
const CHECKER =
  "bg-(--color-white) bg-[repeating-conic-gradient(color-mix(in_srgb,var(--color-black)_10%,transparent)_0_25%,transparent_0_50%)] bg-size-[8px_8px]"

/**
 * Ô màu (Figma Color swatch): tròn, viền trong alpha-black-10 để màu sáng vẫn thấy mép; nền ô cờ khi trong suốt.
 * color nhận mọi giá trị của background: mã màu, biến CSS, gradient.
 */
function ColorSwatch({
  color,
  className,
  ...props
}: React.ComponentProps<"span"> & { color: string }) {
  return (
    <span
      data-slot="color-swatch"
      aria-hidden
      className={cn(
        // Tương phản cao: giữ nguyên màu của ô (màu là nội dung), chỉ đổi viền sang màu hệ thống.
        "forced-color-adjust-none forced-colors:after:inset-ring-[CanvasText]",
        "relative inline-block size-5 shrink-0 overflow-hidden rounded-full",
        CHECKER,
        "after:absolute after:inset-0 after:rounded-full after:inset-ring after:inset-ring-(--color-alpha-black-10) after:content-['']",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0" style={{ background: color }} />
    </span>
  )
}

/** Tay nắm (Figma .Color swatch handle): tròn 20, viền trắng 2, bóng, giữa là màu đang chọn. */
function ColorHandle({
  color,
  className,
  ...props
}: React.ComponentProps<"span"> & { color: string }) {
  return (
    <span
      data-slot="color-picker-handle"
      className={cn(
        "absolute size-5 -translate-1/2 rounded-full bg-(--color-white) p-xxs shadow-md forced-colors:outline-1 forced-colors:outline-[CanvasText] forced-colors:outline-solid",
        className
      )}
      {...props}
    >
      <span
        className="block size-full rounded-full"
        style={{ background: color }}
      />
    </span>
  )
}

const FOCUS = "outline-none focus-visible:shadow-focus-ring"
// Khung ô nhập (Figma border-control): focus bên trong thì viền brand 2.
const CONTROL =
  "bg-primary shadow-xs inset-ring inset-ring-(--color-border-control) has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-(--color-border-brand)"

/**
 * Nửa tay nắm. Trên thanh, tay nắm nằm trọn trong thanh như Figma nên đoạn kéo được ngắn hơn thanh mỗi đầu 10.
 */
const HANDLE_INSET = 10
/** Toạ độ trên thanh của một giá trị từ 0 đến 1. */
const alongBar = (at: number) =>
  `calc(${HANDLE_INSET}px + (100% - ${HANDLE_INSET * 2}px) * ${at})`

/** Đặt lên mọi vùng kéo: trong Drawer dạng sheet, vuốt ở đây là kéo màu chứ không kéo ngăn xuống. */
const DRAG_AREA = { "data-base-ui-swipe-ignore": "" }

/**
 * Bảng nằm trong popover, đi cùng `sticky` của Positioner: trên dưới nút đều thiếu chỗ thì khung nằm đè lên nút để bảng vẫn hiện
 * trọn; màn hẹp hoặc thấp hơn cả bảng thì bảng co lại và cuộn bên trong, không tràn ra ngoài.
 */
const PICKER_FIT_SCREEN =
  "max-h-(--available-height) max-w-(--available-width) overflow-y-auto *:shrink-0"

/** Phần chung của mọi bảng chọn đặt ngay trên trang (màu, gradient, ảnh, kiểu tô). */
type PickerFormProps = {
  /** Tên khi gửi form. Trong Field có name thì không cần. */
  name?: string
  /** Khoá cả bảng. */
  disabled?: boolean
}

/**
 * Khung của một bảng chọn. Có tên (aria-label, hoặc nhãn của Field) thì là một nhóm có tên, để phân biệt khi trang có nhiều bảng.
 * Đặt thẳng trong Field thì cả bảng là một ô của Field và gửi đi value. text là giá trị viết cho người đọc, dùng khi bảng bị khoá.
 */
function PickerFrame({
  value,
  text,
  name,
  required,
  disabled: disabledProp,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> &
  PickerFormProps & { value: string; text?: string; required?: boolean }) {
  return (
    <FieldOwner
      group
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-describedby={props["aria-describedby"]}
      name={name}
      value={value}
      required={required}
      disabled={disabledProp}
    >
      {({ disabled, attrs, input, frame }) => (
        <div
          role={
            disabled || attrs["aria-label"] || attrs["aria-labelledby"]
              ? "group"
              : undefined
          }
          aria-disabled={disabled || undefined}
          className={cn(disabled && "cursor-not-allowed opacity-50", className)}
          {...mergeProps<"div">(frame, props, attrs)}
        >
          {/* inert khoá mọi thứ bên trong, kể cả nút nơi dùng đặt vào. Trình đọc không vào được đó nữa nên đọc giá trị ở dòng dưới. */}
          <div inert={disabled || undefined} className="contents">
            {children}
          </div>
          {disabled && text ? <span className="sr-only">{text}</span> : null}
          {input}
        </div>
      )}
    </FieldOwner>
  )
}

/** Theo con trỏ (chuột, bút, ngón tay) từ lúc nhấn tới lúc nhả, kể cả khi ra ngoài phần tử. Gọi trong onPointerDown. */
function followPointer(
  event: React.PointerEvent<HTMLElement>,
  onMove: (event: PointerEvent) => void,
  onEnd?: () => void
) {
  const el = event.currentTarget
  const { pointerId } = event
  el.setPointerCapture(pointerId)
  const move = (e: PointerEvent) => {
    if (e.pointerId === pointerId) onMove(e)
  }
  const stop = (e: PointerEvent) => {
    if (e.pointerId !== pointerId) return
    el.removeEventListener("pointermove", move)
    el.removeEventListener("pointerup", stop)
    el.removeEventListener("pointercancel", stop)
    onEnd?.()
  }
  el.addEventListener("pointermove", move)
  el.addEventListener("pointerup", stop)
  el.addEventListener("pointercancel", stop)
}

/** Kéo trong một phần tử: gọi lại với toạ độ 0 đến 1; inset là phần chừa hai đầu theo chiều ngang (px). */
function useDrag(onMove: (x: number, y: number) => void, inset = 0) {
  const move = React.useRef(onMove)
  React.useEffect(() => {
    move.current = onMove
  })
  return (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    const el = event.currentTarget
    el.focus()
    const at = (e: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect()
      move.current(
        clamp((e.clientX - r.left - inset) / (r.width - inset * 2)),
        clamp((e.clientY - r.top) / r.height)
      )
    }
    at(event)
    followPointer(event, at)
  }
}

type ColorPickerLabels = {
  area: string
  /** Tên lưới màu của variant palette. */
  palette: string
  /** Tên một ô của lưới màu, ví dụ (hue, step, hex) => `${hue} ${step} ${hex}`. */
  paletteCell: (hue: string, step: string, hex: string) => string
  areaText: (saturation: string, brightness: string) => string
  hue: string
  alpha: string
  hex: string
  format: string
  /** Tên 3 ô của RGB, HSL. */
  channels: { rgb: [string, string, string]; hsl: [string, string, string] }
  alphaInput: string
  eyedropper: string
  saved: string
  /** Chữ trước ô mã màu của variant swatches-sm. */
  custom: string
  /** Tên nút dấu cộng (ColorSwatchAction). */
  addSwatch: string
}

const LABELS: ColorPickerLabels = {
  area: "Color",
  palette: "Color palette",
  paletteCell: (hue, step, hex) => `${hue} ${step} ${hex}`,
  areaText: (s, b) => `Saturation ${s}, Brightness ${b}`,
  hue: "Hue",
  alpha: "Opacity",
  hex: "Hex color",
  format: "Color format",
  channels: {
    rgb: ["Red", "Green", "Blue"],
    hsl: ["Hue", "Saturation", "Lightness"],
  },
  alphaInput: "Opacity percent",
  eyedropper: "Pick color from screen",
  saved: "Saved",
  custom: "Custom",
  addSwatch: "Add color",
}

type SavedSwatch = string | { color: string; name: string }

type ColorPickerVariant =
  | "default"
  | "minimal"
  | "palette"
  | "swatches"
  | "swatches-sm"
  | "preview"
  | "hue"
  | "alpha"

type ColorPickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> &
  PickerFormProps & {
    value?: string
    defaultValue?: string
    /** Gọi khi màu đổi: "#RRGGBB" hoặc "#RRGGBBAA". */
    onValueChange?: (value: string) => void
    /** Thanh độ trong và ô %. Mặc định true (Figma Transparency slider); variant swatches-sm không có. */
    alpha?: boolean
    /** Hàng màu đã lưu (Figma Saved): mã hex hoặc { color, name }. */
    swatches?: SavedSwatch[]
    /** Tiêu đề của hàng màu đã lưu, thay chữ "Saved"; có nhiều bộ màu thì đặt một Select ở đây. */
    swatchesTitle?: React.ReactNode
    /** Nút cạnh tiêu đề Saved, ví dụ Link "Add"; ở variant preview nằm cuối hàng ô màu, thường là ColorSwatchAction. */
    swatchesAction?: React.ReactNode
    labels?: Partial<ColorPickerLabels>
    /** Bỏ khung (dùng trong popover có khung riêng). Mặc định false. */
    bare?: boolean
    /** Định dạng trong ô chọn (Figma .Color inputs). Một định dạng thì không có ô chọn. Mặc định hex, rgb, hsl. */
    formats?: ColorFormat[]
    /** Định dạng hiện lúc đầu. Mặc định phần tử đầu của formats. */
    defaultFormat?: ColorFormat
    /**
     * default: có vùng màu (Figma type solid-color) · minimal: chỉ nút hút màu, thanh hue, độ trong và ô HEX có chấm màu,
     * rộng 312, đệm 16 (Figma type minimal-picker), cho popover nhỏ, thanh công cụ · palette: lưới 17 sắc × 11 bậc thay
     * vùng màu và thanh hue, rộng 380 (Figma type palette-picker), cho chọn nhanh trong bảng màu hệ thống ·
     * swatches: chỉ màu đã lưu và ô mã, rộng 248 (Figma saved-swatches-md) · swatches-sm: như trên, ô màu 16, rộng 208
     * (Figma saved-swatches-sm), cho thanh công cụ soạn thảo · preview: ô xem màu lớn có mã, màu đã lưu, ô mã, rộng 220
     * (Figma color-swatch) · hue, alpha: một thanh gọn có số, rộng 312, cao 52 (Figma hue-slider, transparency-slider).
     */
    variant?: ColorPickerVariant
  }

// Khung theo Figma: bề rộng, khe giữa các phần; bo góc và đệm bỏ khi bare.
const FRAME: Record<ColorPickerVariant, { size: string; box: string }> = {
  default: { size: "w-80 gap-2xl", box: "rounded-2xl p-3xl" },
  palette: { size: "w-95 gap-2xl", box: "rounded-2xl p-3xl" },
  minimal: { size: "w-78 gap-2xl", box: "rounded-xl p-2xl" },
  hue: { size: "w-78 gap-2xl", box: "rounded-xl p-2xl" },
  alpha: { size: "w-78 gap-2xl", box: "rounded-xl p-2xl" },
  swatches: { size: "w-62 gap-2xl", box: "rounded-xl p-2xl" },
  "swatches-sm": { size: "w-52 gap-xl", box: "rounded-xl p-xl" },
  // Ô xem màu cách mép 4, phần dưới đệm 16.
  preview: { size: "w-55 gap-2xl", box: "rounded-2xl p-2xl" },
}

const FORMAT_LABEL: Record<ColorFormat, string> = {
  hex: "Hex",
  rgb: "RGB",
  hsl: "HSL",
}
const CHANNEL_MAX: Record<"rgb" | "hsl", [number, number, number]> = {
  rgb: [255, 255, 255],
  hsl: [360, 100, 100],
}

const threeDigits = (typed: string) =>
  plainDigits(typed).replace(/\D/g, "").slice(0, 3)

/**
 * Ô số: gõ tự do, Enter hoặc rời ô thì kiểm và áp dụng; ↑ ↓ tăng giảm 1 (Shift 10). suffix hiện sau số khi không gõ ("100%").
 */
function ColorNumberInput({
  label,
  value,
  max,
  suffix = "",
  onCommit,
  className,
}: {
  label: string
  value: number
  max: number
  suffix?: string
  onCommit: (n: number) => void
  className?: string
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const [typing, setTyping] = React.useState(false)
  const ref = React.useRef<HTMLInputElement>(null)
  // "100%" đổi thành "100" làm mất phần bôi đen của trình duyệt: bôi đen lại để Tab hoặc bấm vào ô rồi gõ là thay số cũ.
  // Đang ở trong ô mà bấm lần nữa thì con trỏ về chỗ bấm như thường.
  React.useLayoutEffect(() => {
    if (typing) ref.current?.select()
  }, [typing])
  const commit = () => {
    setDraft(null)
    if (draft) onCommit(clamp(Number(draft), 0, max))
  }
  return (
    <input
      ref={ref}
      aria-label={label}
      inputMode="numeric"
      autoComplete="off"
      value={draft ?? (typing ? String(value) : `${value}${suffix}`)}
      onChange={(e) => {
        // Bộ gõ (tiếng Nhật) đang ghép chữ thì để nguyên, ghép xong mới lọc.
        const { isComposing } = e.nativeEvent as InputEvent
        setDraft(isComposing ? e.target.value : threeDigits(e.target.value))
      }}
      onCompositionEnd={(e) => setDraft(threeDigits(e.currentTarget.value))}
      onFocus={() => setTyping(true)}
      onBlur={() => {
        setTyping(false)
        commit()
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" && draft !== null) {
          // Lần Enter này là áp dụng số vừa gõ, chưa phải gửi form.
          e.preventDefault()
          commit()
        } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault()
          const step = (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1)
          setDraft(null)
          onCommit(clamp((draft ? Number(draft) : value) + step, 0, max))
        }
      }}
      className={cn(
        // Đệm phải nhỏ để "100%" không bị cắt trong ô rộng 56; máy cảm ứng chữ 16 px nên bớt cả đệm trái.
        "w-full min-w-0 bg-transparent ps-lg pe-xs text-sm text-primary outline-none pointer-coarse:ps-md",
        className
      )}
    />
  )
}

/** Ô mã hex 6 số, hiện không có # như Figma; dán mã 3, 4, 6, 8 số có hoặc không có # đều nhận, mã sai thì về mã cũ. */
function HexInput({
  value,
  label,
  onCommit,
  className,
}: {
  value: string
  label: string
  onCommit: (hex: string) => void
  className?: string
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const commit = () => {
    const next = draft === null ? null : normalizeHex(draft)
    setDraft(null)
    if (next) onCommit(next)
  }
  return (
    <input
      aria-label={label}
      spellCheck={false}
      autoComplete="off"
      value={draft ?? value.slice(1, 7)}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key !== "Enter" || draft === null) return
        e.preventDefault()
        commit()
      }}
      className={cn(
        "w-full min-w-0 flex-1 bg-transparent ps-md pe-lg text-sm text-primary uppercase tabular-nums outline-none",
        className
      )}
    />
  )
}

/** Ô phần trăm độ trong, ngăn với ô mã bằng một đường kẻ. */
function AlphaInput({
  value,
  label,
  onCommit,
}: {
  value: number
  label: string
  onCommit: (alpha: number) => void
}) {
  return (
    <span className="flex w-14 shrink-0 items-center border-s border-(--color-border-control) pointer-coarse:@max-[11rem]/code:w-13">
      <ColorNumberInput
        label={label}
        value={Math.round(value * 100)}
        max={100}
        suffix="%"
        onCommit={(n) => onCommit(n / 100)}
        className="pointer-coarse:@max-[11rem]/code:ps-xs"
      />
    </span>
  )
}

/**
 * Ô mã màu (Figma .Color inputs): chấm màu 16, mã hex, phần trăm độ trong. swatch thay chấm màu, ví dụ nút mở bảng màu.
 */
function ColorCodeInput({
  value,
  onValueChange,
  alpha = true,
  hexLabel,
  alphaLabel,
  swatch,
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  alpha?: boolean
  hexLabel: string
  alphaLabel: string
  swatch?: React.ReactNode
  className?: string
}) {
  const color = hexToHsva(value)
  return (
    <div
      data-slot="color-code-input"
      className={cn(
        "@container/code flex h-9 w-full min-w-0 rounded-md",
        CONTROL,
        className
      )}
    >
      {swatch ?? (
        <span className="flex items-center ps-lg">
          <ColorSwatch color={value} className="size-4" />
        </span>
      )}
      <HexInput
        value={value}
        label={hexLabel}
        // Màn 320 đến 344: mã rộng nhất (CCCCCC) vẫn hiện trọn cạnh ô phần trăm, cả khi chữ là 16 px trên máy cảm ứng.
        className={cn(
          alpha && "@max-[11rem]/code:ps-xs @max-[11rem]/code:pe-xxs"
        )}
        onCommit={(next) =>
          onValueChange(
            // Mã 6 số: giữ độ trong đang có; mã 8 số thì theo mã.
            next.length === 9
              ? next
              : hsvaToHex({ ...hexToHsva(next), a: color.a }, alpha)
          )
        }
      />
      {alpha ? (
        <AlphaInput
          value={color.a}
          label={alphaLabel}
          onCommit={(a) => onValueChange(hsvaToHex({ ...color, a }))}
        />
      ) : null}
    </div>
  )
}

// Ô bấm 24 quanh ô màu 20 hoặc 16: lề âm để ô màu thẳng mép với các phần khác, khe giữa hai ô màu luôn là 8 (Figma).
const ROW: Record<SwatchSize, string> = {
  sm: "-m-xs flex flex-wrap items-center",
  md: "-m-xxs flex flex-wrap items-center gap-xs",
}

type SwatchChoice = { value: string; color: string; name: string }

/** Hàng ô màu đã lưu (Figma Saved styles): tiêu đề, nút cạnh tiêu đề, các ô là radio. Không có title thì cần label. */
function ColorSwatchRow({
  title,
  label,
  action,
  items,
  value,
  onValueChange,
  size = "md",
  children,
}: {
  title?: React.ReactNode
  label?: string
  action?: React.ReactNode
  items: readonly SwatchChoice[]
  value: string | null
  onValueChange: (value: string) => void
  size?: SwatchSize
  children?: React.ReactNode
}) {
  const titleId = React.useId()
  // Lưu hai lần cùng một màu thì vẫn chỉ một ô: hai ô giống nhau cùng ở trạng thái đang chọn.
  const shown = items.filter(
    (item, i) => items.findIndex((other) => other.value === item.value) === i
  )
  return (
    <div data-slot="color-picker-saved" className="flex flex-col gap-xl">
      {title ? (
        <div className="flex items-center gap-xl">
          <div
            id={titleId}
            className="min-w-0 flex-1 text-sm font-semibold text-secondary"
          >
            {asWritten(title)}
          </div>
          {action}
        </div>
      ) : null}
      <div className={cn("flex", children && ROW[size])}>
        <FieldSide>
          <RadioGroup
            aria-label={title ? undefined : label}
            aria-labelledby={title ? titleId : undefined}
            value={value}
            onValueChange={(next) => onValueChange(String(next))}
            // Có nút đi sau các ô màu thì ô màu và nút xuống dòng chung một hàng.
            className={children ? "contents" : ROW[size]}
          >
            {shown.map((item) => (
              <ColorSwatchItem
                key={item.value}
                value={item.value}
                color={item.color}
                size={size}
                aria-label={item.name}
              />
            ))}
          </RadioGroup>
        </FieldSide>
        {children}
      </div>
    </div>
  )
}

/**
 * Lưới màu (Figma type palette-picker): grid một điểm Tab, mũi tên đi từng ô, Home End đầu cuối hàng.
 * Ô 20 sát nhau nhỏ hơn 24 của WCAG 2.5.8: đạt nhờ ngoại lệ Equivalent, ô mã màu ngay dưới chọn được mọi màu.
 */
function PaletteGrid({
  value,
  label,
  cellLabel,
  onPick,
}: {
  value: string
  label: string
  cellLabel: ColorPickerLabels["paletteCell"]
  onPick: (hex: string) => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const found = PALETTE.flatMap((hue, x) =>
    hue.colors.map((c, y) => ({ c, x, y }))
  ).find(({ c }) => c === value)
  const [focused, setFocused] = React.useState<{ x: number; y: number } | null>(
    null
  )
  const active = focused ?? found ?? { x: 0, y: 0 }
  const go = (x: number, y: number) => {
    const next = {
      x: clamp(x, 0, PALETTE.length - 1),
      y: clamp(y, 0, PALETTE_STEPS.length - 1),
    }
    setFocused(next)
    ref.current
      ?.querySelector<HTMLElement>(`[data-cell="${next.x}-${next.y}"]`)
      ?.focus()
  }
  return (
    <div
      ref={ref}
      role="grid"
      aria-label={label}
      data-slot="color-picker-palette"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(null)
      }}
      onKeyDown={(e) => {
        const { x, y } = active
        const rtl =
          getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
        const map: Record<string, [number, number]> = {
          ArrowRight: [x + rtl, y],
          ArrowLeft: [x - rtl, y],
          ArrowDown: [x, y + 1],
          ArrowUp: [x, y - 1],
          Home: [0, e.ctrlKey ? 0 : y],
          End: [PALETTE.length - 1, e.ctrlKey ? PALETTE_STEPS.length - 1 : y],
          PageUp: [x, 0],
          PageDown: [x, PALETTE_STEPS.length - 1],
        }
        const next = map[e.key]
        if (!next) return
        e.preventDefault()
        go(...next)
      }}
      className="relative flex w-full flex-col rounded-lg"
    >
      {PALETTE_STEPS.map((step, y) => (
        <div key={step} role="row" className="flex">
          {PALETTE.map((hue, x) => {
            const color = hue.colors[y]!
            const selected = color === value
            const last = {
              x: x === PALETTE.length - 1,
              y: y === PALETTE_STEPS.length - 1,
            }
            return (
              <div
                key={hue.name}
                role="gridcell"
                aria-selected={selected}
                className="flex min-w-0 flex-1"
              >
                <button
                  type="button"
                  data-cell={`${x}-${y}`}
                  tabIndex={active.x === x && active.y === y ? 0 : -1}
                  aria-label={cellLabel(hue.name, String(step), color)}
                  onFocus={() => setFocused({ x, y })}
                  onClick={() => onPick(color)}
                  className={cn(
                    "relative aspect-square w-full cursor-pointer forced-color-adjust-none outline-none",
                    x === 0 && y === 0 && "rounded-ss-lg",
                    last.x && y === 0 && "rounded-se-lg",
                    x === 0 && last.y && "rounded-es-lg",
                    last.x && last.y && "rounded-ee-lg",
                    // Ô chọn: vòng trắng 2 (Figma), thêm viền tối 1 ngoài để thấy trên ô sáng.
                    selected &&
                      "z-1 inset-ring-2 inset-ring-(--color-white) outline-1 outline-(--color-alpha-black-50) outline-solid",
                    "hover:z-1 focus-visible:z-2 focus-visible:rounded-xs focus-visible:shadow-focus-ring"
                  )}
                  style={{ backgroundColor: color }}
                />
              </div>
            )
          })}
        </div>
      ))}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg inset-ring inset-ring-(--color-alpha-black-10)"
      />
    </div>
  )
}

/**
 * Bảng chọn màu (Figma Color picker). Mặc định là kiểu solid-color: rộng 320, đệm 20, các phần cách 16; vùng màu vuông
 * bo 8; thanh hue và độ trong cao 12; ô HEX và %. Các kiểu gọn hơn: xem variant.
 */
function ColorPicker({
  value: valueProp,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  alpha: alphaProp = true,
  swatches,
  swatchesTitle,
  swatchesAction,
  labels: labelsProp,
  bare = false,
  formats = ["hex", "rgb", "hsl"],
  defaultFormat,
  variant = "default",
  className,
  ...props
}: ColorPickerProps) {
  const labels = useLabels("color-picker", LABELS, labelsProp)
  const locale = useLocale()
  const hueText = (hue: number) => `${localeDigits(Math.round(hue), locale)}°`
  const percentText = (share: number) => localePercent(share * 100, locale)
  // Kiểu nhỏ nhất không đủ chỗ cho ô % (Figma cũng không vẽ).
  const alpha = alphaProp && variant !== "swatches-sm"
  const alphaLabelId = React.useId()
  const [format, setFormat] = React.useState<ColorFormat>(
    defaultFormat ?? formats[0] ?? "hex"
  )
  const [hsva, setHsva] = React.useState(() =>
    hexToHsva(valueProp ?? defaultValue)
  )

  // Giá trị từ ngoài đổi (không phải do chính picker phát ra): cập nhật HSV, giữ hue khi màu xám.
  const external = valueProp !== undefined ? normalizeHex(valueProp) : null
  const [prevExternal, setPrevExternal] = React.useState(external)
  if (external !== prevExternal) {
    setPrevExternal(external)
    if (external && external !== hsvaToHex(hsva, alpha)) {
      const next = hexToHsva(external)
      setHsva((cur) => ({
        ...next,
        h: next.s === 0 || next.v === 0 ? cur.h : next.h,
      }))
    }
  }

  const hex = hsvaToHex(hsva, alpha)
  const opaque = hsvaToHex({ ...hsva, a: 1 }, false)
  const pureHue = `hsl(${hsva.h} 100% 50%)`
  const update = (patch: Partial<Hsva>) => {
    const next = { ...hsva, ...patch }
    const out = hsvaToHex(next, alpha)
    setHsva(next)
    if (out !== hex) onValueChange?.(out)
  }
  // Màu xám (S = 0) hoặc đen: giữ hue đang có để thanh hue không nhảy về 0.
  const updateColor = (next: Hsva) =>
    update({ ...next, h: next.s === 0 || next.v === 0 ? hsva.h : next.h })

  const hasEyeDropper = React.useSyncExternalStore(
    noopSubscribe,
    () => "EyeDropper" in window,
    () => false
  )
  const pickFromScreen = async () => {
    try {
      const Ctor = (
        window as unknown as {
          EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> }
        }
      ).EyeDropper
      const result = await new Ctor().open()
      const next = normalizeHex(result.sRGBHex)
      if (next) update({ ...hexToHsva(next), a: hsva.a })
    } catch {
      // Người dùng huỷ: giữ màu cũ.
    }
  }

  const dragArea = useDrag((x, y) => update({ s: x, v: 1 - y }))
  const dragHue = useDrag((x) => update({ h: x * 360 }), HANDLE_INSET)
  const dragAlpha = useDrag(
    (x) => update({ a: Math.round(x * 100) / 100 }),
    HANDLE_INSET
  )

  const stepKeys = (
    event: React.KeyboardEvent,
    current: number,
    max: number,
    set: (n: number) => void
  ) => {
    const step = event.shiftKey ? 10 : 1
    const map: Record<string, number> = {
      ArrowRight: current + step,
      ArrowUp: current + step,
      ArrowLeft: current - step,
      ArrowDown: current - step,
      PageUp: current + 10,
      PageDown: current - 10,
      Home: 0,
      End: max,
    }
    const next = map[event.key]
    if (next === undefined) return
    event.preventDefault()
    set(clamp(next, 0, max))
  }

  const area = (
    <div
      role="slider"
      tabIndex={0}
      aria-label={labels.area}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(hsva.s * 100)}
      suppressHydrationWarning
      aria-valuetext={labels.areaText(percentText(hsva.s), percentText(hsva.v))}
      data-slot="color-picker-area"
      {...DRAG_AREA}
      onPointerDown={dragArea}
      onKeyDown={(e) => {
        const big = e.shiftKey ? 0.1 : 0.01
        const keys: Record<string, Partial<Hsva>> = {
          ArrowRight: { s: clamp(hsva.s + big) },
          ArrowLeft: { s: clamp(hsva.s - big) },
          ArrowUp: { v: clamp(hsva.v + big) },
          ArrowDown: { v: clamp(hsva.v - big) },
        }
        const next = keys[e.key]
        if (!next) return
        e.preventDefault()
        update(next)
      }}
      className={cn(
        "relative aspect-square w-full cursor-crosshair touch-none rounded-lg forced-color-adjust-none",
        FOCUS
      )}
      style={{ backgroundColor: pureHue, backgroundImage: AREA_GRADIENT }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg inset-ring inset-ring-(--color-alpha-black-10)"
      />
      <ColorHandle
        aria-hidden
        color={opaque}
        className="pointer-events-none"
        style={{ left: pct(hsva.s), top: pct(1 - hsva.v) }}
      />
    </div>
  )

  const hueBar = (
    <div
      role="slider"
      tabIndex={0}
      aria-label={labels.hue}
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(hsva.h)}
      suppressHydrationWarning
      aria-valuetext={hueText(hsva.h)}
      data-slot="color-picker-hue"
      {...DRAG_AREA}
      onPointerDown={dragHue}
      onKeyDown={(e) =>
        stepKeys(e, Math.round(hsva.h), 360, (h) => update({ h }))
      }
      className={cn(
        "relative h-3 min-w-0 flex-1 cursor-pointer touch-none rounded-full forced-color-adjust-none",
        FOCUS
      )}
      style={{ backgroundImage: HUE_GRADIENT }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full inset-ring inset-ring-(--color-alpha-black-10)"
      />
      <ColorHandle
        aria-hidden
        color={pureHue}
        className="pointer-events-none top-1/2"
        style={{ left: alongBar(hsva.h / 360) }}
      />
    </div>
  )

  const alphaBar = (
    <div
      role="slider"
      tabIndex={0}
      aria-label={labels.alpha}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(hsva.a * 100)}
      suppressHydrationWarning
      aria-valuetext={percentText(hsva.a)}
      data-slot="color-picker-alpha"
      {...DRAG_AREA}
      onPointerDown={dragAlpha}
      onKeyDown={(e) =>
        stepKeys(e, Math.round(hsva.a * 100), 100, (n) =>
          update({ a: n / 100 })
        )
      }
      className={cn(
        "relative h-3 min-w-0 flex-1 cursor-pointer touch-none rounded-full forced-color-adjust-none",
        CHECKER,
        FOCUS
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full inset-ring inset-ring-(--color-alpha-black-10)"
        style={{
          backgroundImage: `linear-gradient(to right, transparent ${alongBar(0)}, ${opaque} ${alongBar(1)})`,
        }}
      />
      <ColorHandle
        aria-hidden
        color={hex}
        className="pointer-events-none top-1/2"
        style={{ left: alongBar(hsva.a) }}
      />
    </div>
  )

  const eyedropper = hasEyeDropper ? (
    <button
      type="button"
      aria-label={labels.eyedropper}
      onClick={pickFromScreen}
      data-slot="color-picker-eyedropper"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-fg-quaternary shadow-xs inset-ring inset-ring-(--color-border-primary) hover:bg-primary-hover hover:text-fg-quaternary-hover [&_svg]:size-5",
        FOCUS
      )}
    >
      <EyeDropperIcon aria-hidden />
    </button>
  ) : null

  const code = (
    <ColorCodeInput
      value={hex}
      alpha={alpha}
      hexLabel={labels.hex}
      alphaLabel={labels.alphaInput}
      onValueChange={(next) => updateColor(hexToHsva(next))}
    />
  )

  const saved = swatches?.map((s) => {
    const color = normalizeHex(typeof s === "string" ? s : s.color) ?? BLACK
    return {
      value: color,
      color,
      name: typeof s === "string" ? color : `${s.name} ${color}`,
    }
  })
  const savedRow = saved?.length ? (
    <ColorSwatchRow
      title={
        variant === "preview" || variant === "swatches-sm"
          ? undefined
          : (swatchesTitle ?? labels.saved)
      }
      label={labels.saved}
      action={variant === "preview" ? undefined : swatchesAction}
      items={saved}
      value={saved.find((s) => s.value === hex)?.value ?? null}
      onValueChange={(next) => updateColor(hexToHsva(next))}
      size={variant === "swatches-sm" ? "sm" : "md"}
    >
      {variant === "preview" ? swatchesAction : null}
    </ColorSwatchRow>
  ) : null

  const content = () => {
    if (variant === "hue" || variant === "alpha")
      return (
        <div className="flex h-5 items-center gap-xl">
          <ColorSwatch
            color={variant === "hue" ? pureHue : hex}
            className="size-4"
          />
          {variant === "hue" ? hueBar : alphaBar}
          {/* Chừa sẵn chỗ của "100%" (chữ ẩn, đúng theo font đang dùng): số đổi không làm thanh co lại giữa lúc kéo. */}
          <span
            aria-hidden
            suppressHydrationWarning
            data-longest={percentText(1)}
            className="shrink-0 text-end text-sm text-primary tabular-nums before:invisible before:block before:h-0 before:content-[attr(data-longest)]"
          >
            {variant === "hue" ? hueText(hsva.h) : percentText(hsva.a)}
          </span>
        </div>
      )
    if (variant === "swatches")
      return (
        <>
          {savedRow}
          {code}
        </>
      )
    if (variant === "swatches-sm")
      return (
        <>
          {savedRow}
          <div className="flex items-center gap-xl">
            <span
              aria-hidden
              className="shrink-0 text-sm font-semibold text-primary"
            >
              {labels.custom}
            </span>
            {code}
          </div>
        </>
      )
    if (variant === "preview")
      return (
        <>
          <div
            aria-hidden
            data-slot="color-picker-preview"
            className={cn(
              "relative flex h-32 items-center justify-center overflow-hidden rounded-xl text-lg font-semibold forced-color-adjust-none",
              CHECKER,
              !bare && "-mx-xl -mt-xl",
              inkOn(hex) === "black" ? "text-black" : "text-white"
            )}
          >
            <span
              className="absolute inset-0 rounded-xl inset-ring inset-ring-(--color-alpha-black-10)"
              style={{ background: hex }}
            />
            <span className="relative flex gap-xs">
              <span className="opacity-60">#</span>
              {opaque.slice(1)}
            </span>
          </div>
          {savedRow}
          {code}
        </>
      )
    return (
      <>
        {variant === "palette" ? (
          <>
            <PaletteGrid
              value={opaque}
              label={labels.palette}
              cellLabel={labels.paletteCell}
              onPick={(color) => update({ ...hexToHsva(color), a: hsva.a })}
            />
            {alpha ? (
              <div className="flex flex-col gap-xl">
                <p
                  id={alphaLabelId}
                  className="text-sm font-semibold text-secondary"
                >
                  {labels.alpha}
                </p>
                <div className="flex">{alphaBar}</div>
              </div>
            ) : null}
          </>
        ) : (
          <>
            {variant === "default" ? area : null}
            {/* Cao sẵn 36 bằng nút hút màu: chỉ biết trình duyệt có nút này sau khi JavaScript chạy, bảng màu không được cao thêm. */}
            <div className="flex min-h-9 items-center gap-xl">
              {eyedropper}
              <div className="flex min-w-0 flex-1 flex-col gap-xl">
                <div className="flex">{hueBar}</div>
                {alpha ? <div className="flex">{alphaBar}</div> : null}
              </div>
            </div>
          </>
        )}
        {/* Figma .Color inputs: ô chọn định dạng rộng 72 tách riêng, cách nhóm ô mã 12. */}
        {variant === "minimal" ? (
          <div data-slot="color-picker-inputs" className="flex">
            {code}
          </div>
        ) : (
          <div data-slot="color-picker-inputs" className="flex gap-xl">
            {formats.length > 1 ? (
              <span
                className={cn(
                  "relative flex h-9 w-18 shrink-0 items-center rounded-md",
                  CONTROL
                )}
              >
                <select
                  aria-label={labels.format}
                  value={format}
                  onChange={(e) => setFormat(e.target.value as ColorFormat)}
                  className="size-full cursor-pointer appearance-none rounded-md bg-transparent ps-xl pe-4xl text-sm font-medium text-secondary outline-none"
                >
                  {formats.map((f) => (
                    <option key={f} value={f}>
                      {FORMAT_LABEL[f]}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon
                  aria-hidden
                  className="pointer-events-none absolute end-lg size-4 text-fg-quaternary"
                />
              </span>
            ) : null}
            {format === "hex" ? (
              code
            ) : (
              <div
                className={cn("flex h-9 min-w-0 flex-1 rounded-md", CONTROL)}
              >
                {/* Chỉ một định dạng thì không có ô chọn: ghi tên định dạng ở đầu ô. */}
                {formats.length > 1 ? null : (
                  <span
                    aria-hidden
                    className="flex items-center ps-lg text-sm font-medium text-tertiary"
                  >
                    {FORMAT_LABEL[format]}
                  </span>
                )}
                <span
                  data-slot="color-picker-channels"
                  className="flex min-w-0 flex-1 items-center"
                >
                  {(format === "rgb" ? hsvaToRgb(hsva) : hsvaToHsl(hsva)).map(
                    (n, i, all) => (
                      <ColorNumberInput
                        key={`${format}-${i}`}
                        label={labels.channels[format][i]!}
                        value={n}
                        max={CHANNEL_MAX[format][i]!}
                        onCommit={(next) => {
                          const values = [...all] as [number, number, number]
                          values[i] = next
                          updateColor(
                            format === "rgb"
                              ? rgbToHsva(values, hsva.a)
                              : hslToHsva(values, hsva.a)
                          )
                        }}
                        className="px-sm text-center"
                      />
                    )
                  )}
                </span>
                {alpha ? (
                  <AlphaInput
                    value={hsva.a}
                    label={labels.alphaInput}
                    onCommit={(a) => update({ a })}
                  />
                ) : null}
              </div>
            )}
          </div>
        )}
        {savedRow}
      </>
    )
  }

  return (
    <PickerFrame
      data-slot="color-picker"
      data-variant={variant}
      value={hex}
      text={hex}
      className={cn(
        "flex max-w-full flex-col text-sm",
        FRAME[variant].size,
        !bare && [
          "bg-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
          FRAME[variant].box,
        ],
        className
      )}
      {...props}
    >
      {content()}
    </PickerFrame>
  )
}

export {
  alongBar,
  CHECKER as COLOR_CHECKER,
  ColorCodeInput,
  ColorHandle,
  ColorNumberInput,
  ColorPicker,
  ColorSwatch,
  ColorSwatchAction,
  ColorSwatchItem,
  ColorSwatchRow,
  DRAG_AREA,
  followPointer,
  PickerFrame,
  HANDLE_INSET,
  PICKER_FIT_SCREEN,
}
export type {
  ColorPickerLabels,
  ColorPickerProps,
  ColorPickerVariant,
  ColorSwatchActionSize,
  SavedSwatch,
  PickerFormProps,
}
