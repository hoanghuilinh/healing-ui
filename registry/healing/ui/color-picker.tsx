"use client"

import * as React from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { ChevronDownIcon, EyeDropperIcon } from "@healing-icons/react"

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
  rgbToHsva,
  HUE_GRADIENT,
  normalizeHex,
  PALETTE,
  PALETTE_STEPS,
} from "@/registry/healing/lib/color"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Color picker theo Figma Color picker 12423:52680 (type solid-color), Color swatch, .Color swatch handle
// (docs/mapping/color-picker.md).
// shadcn chưa có. Tự dựng, không thêm thư viện màu: vùng màu (bão hoà × độ sáng), thanh hue, thanh độ trong,
// ô mã HEX, nút hút màu (khi trình duyệt có EyeDropper), hàng màu đã lưu.
// Định dạng ô nhập (Figma .Color inputs): ô chọn HEX · RGB · HSL (thẻ select gốc, chạy tốt trong
// popover của Color input), RGB, HSL là 3 ô số; giá trị phát ra vẫn luôn là mã hex.
// Giá trị: chuỗi "#RRGGBB" (có độ trong thì "#RRGGBBAA"), chữ hoa.
// A11y (Figma): vùng màu là slider 2 chiều có aria-valuetext "Saturation 60%, Brightness 80%" (← → bão hoà, ↑ ↓ độ sáng);
// thanh hue, độ trong là slider; ô màu đã lưu là radio có tên (mã hex nếu không đặt tên).

/**
 * Ô màu chọn được (Figma Color swatch type default): Radio của Base UI quanh ColorSwatch 20, đặt trong RadioGroup.
 * hover: quầng alpha-black-10 dày 4, viền ô alpha-black-20 · chọn: vòng fg-primary 2 cách ô 2 ·
 * focus: vòng focus-ring sát ô khi chưa chọn (ngoài 28), ngoài vòng chọn khi đã chọn (ngoài 32).
 */
function ColorSwatchItem({
  color,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Radio.Root>, "className"> & { color: string; className?: string }) {
  return (
    <Radio.Root
      data-slot="color-swatch-item"
      className={cn(
        "group/swatch flex size-6 items-center justify-center rounded-full outline-none",
        "data-checked:[&>[data-slot=color-swatch]]:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-fg-primary)]",
        "forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-2 forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-solid forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-offset-2 forced-colors:data-checked:[&>[data-slot=color-swatch]]:outline-[CanvasText]",
        "not-data-checked:hover:[&>[data-slot=color-swatch]]:shadow-[0_0_0_4px_var(--color-alpha-black-10)]",
        "hover:[&>[data-slot=color-swatch]]:after:inset-ring-(--color-alpha-black-20)",
        "not-data-checked:focus-visible:[&>[data-slot=color-swatch]]:shadow-focus-ring",
        "data-checked:focus-visible:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-focus-ring)] data-checked:focus-visible:forced-focus-ring",
        className
      )}
      {...props}
    >
      <ColorSwatch color={color} />
    </Radio.Root>
  )
}

const pct = (n: number) => `${Math.round(n * 100)}%`

const noopSubscribe = () => () => {}

/** Ô màu (Figma Color swatch): tròn, viền trong alpha-black-10 để màu sáng vẫn thấy mép; nền ô cờ khi trong suốt. */
function ColorSwatch({ color, className, ...props }: React.ComponentProps<"span"> & { color: string }) {
  return (
    <span
      data-slot="color-swatch"
      aria-hidden
      className={cn(
        // Tương phản cao: giữ nguyên màu của ô (màu là nội dung), chỉ đổi viền sang màu hệ thống.
        "forced-color-adjust-none forced-colors:after:inset-ring-[CanvasText]",
        "relative inline-block size-5 shrink-0 overflow-hidden rounded-full bg-[repeating-conic-gradient(var(--color-bg-quaternary)_0_25%,var(--color-white)_0_50%)] bg-size-[8px_8px]",
        "after:absolute after:inset-0 after:rounded-full after:inset-ring after:inset-ring-(--color-alpha-black-10) after:content-['']",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0" style={{ backgroundColor: color }} />
    </span>
  )
}

/** Tay nắm (Figma .Color swatch handle): tròn 20, viền trắng 2, bóng, giữa là màu đang chọn. */
function Handle({ color, style }: { color: string; style: React.CSSProperties }) {
  return (
    <span
      aria-hidden
      data-slot="color-picker-handle"
      className="pointer-events-none absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-white) p-xxs shadow-md forced-colors:outline-1 forced-colors:outline-solid forced-colors:outline-[CanvasText]"
      style={style}
    >
      <span className="block size-full rounded-full" style={{ backgroundColor: color }} />
    </span>
  )
}

const FOCUS = "outline-none focus-visible:shadow-focus-ring"
// Khung ô nhập (Figma border-control): focus bên trong thì viền brand 2.
const CONTROL = "inset-ring inset-ring-(--color-border-control) has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-(--color-border-brand)"

type DragHandler = (x: number, y: number) => void

/** Kéo bằng chuột, bút, chạm: gọi lại với toạ độ 0..1 trong phần tử. */
function useDrag(onMove: DragHandler) {
  const move = React.useRef(onMove)
  React.useEffect(() => {
    move.current = onMove
  })
  return {
    onPointerDown(event: React.PointerEvent<HTMLElement>) {
      if (event.button !== 0) return
      const el = event.currentTarget
      el.setPointerCapture(event.pointerId)
      el.focus()
      const at = (e: { clientX: number; clientY: number }) => {
        const r = el.getBoundingClientRect()
        move.current(clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height))
      }
      at(event)
      const onPointerMove = (e: PointerEvent) => at(e)
      const stop = () => {
        el.removeEventListener("pointermove", onPointerMove)
        el.removeEventListener("pointerup", stop)
        el.removeEventListener("pointercancel", stop)
      }
      el.addEventListener("pointermove", onPointerMove)
      el.addEventListener("pointerup", stop)
      el.addEventListener("pointercancel", stop)
    },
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
  channels: { rgb: ["Red", "Green", "Blue"], hsl: ["Hue", "Saturation", "Lightness"] },
  alphaInput: "Opacity percent",
  eyedropper: "Pick color from screen",
  saved: "Saved",
}

type SavedSwatch = string | { color: string; name: string }

type ColorPickerProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string
  defaultValue?: string
  /** Gọi khi màu đổi: "#RRGGBB" hoặc "#RRGGBBAA". */
  onValueChange?: (value: string) => void
  /** Thanh độ trong và ô %. Mặc định true (Figma Transparency slider). */
  alpha?: boolean
  /** Hàng màu đã lưu (Figma Saved): mã hex hoặc { color, name }. */
  swatches?: SavedSwatch[]
  /** Nút cạnh tiêu đề Saved, ví dụ Link "Add". */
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
   * vùng màu và thanh hue, rộng 380 (Figma type palette-picker), cho chọn nhanh trong bảng màu hệ thống.
   */
  variant?: "default" | "minimal" | "palette"
}

const FORMAT_LABEL: Record<ColorFormat, string> = { hex: "Hex", rgb: "RGB", hsl: "HSL" }
const CHANNEL_MAX: Record<"rgb" | "hsl", [number, number, number]> = { rgb: [255, 255, 255], hsl: [360, 100, 100] }

/** Ô số của một kênh: gõ tự do, Enter hoặc rời ô thì kiểm và áp; ↑ ↓ tăng giảm 1 (Shift 10). */
function ChannelInput({
  label,
  value,
  max,
  onCommit,
  className,
}: {
  label: string
  value: number
  max: number
  onCommit: (n: number) => void
  className?: string
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const commit = (raw: string | null) => {
    if (raw !== null && raw !== "") onCommit(Math.min(Math.max(Number(raw), 0), max))
    setDraft(null)
  }
  return (
    <input
      aria-label={label}
      inputMode="numeric"
      autoComplete="off"
      value={draft ?? String(value)}
      onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
      onBlur={() => commit(draft)}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur()
        else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault()
          const step = (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1)
          onCommit(Math.min(Math.max(value + step, 0), max))
          setDraft(null)
        }
      }}
      className={cn("w-full min-w-0 bg-transparent px-sm text-center text-sm text-primary tabular-nums outline-none", className)}
    />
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
  const found = PALETTE.flatMap((hue, x) => hue.colors.map((c, y) => ({ c, x, y }))).find(({ c }) => c === value)
  const [focused, setFocused] = React.useState<{ x: number; y: number } | null>(null)
  const active = focused ?? found ?? { x: 0, y: 0 }
  const go = (x: number, y: number) => {
    const next = { x: clamp(x, 0, PALETTE.length - 1), y: clamp(y, 0, PALETTE_STEPS.length - 1) }
    setFocused(next)
    ref.current?.querySelector<HTMLElement>(`[data-cell="${next.x}-${next.y}"]`)?.focus()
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
        const rtl = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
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
            const color = hue.colors[y]
            const selected = color === value
            const last = { x: x === PALETTE.length - 1, y: y === PALETTE_STEPS.length - 1 }
            return (
              <div key={hue.name} role="gridcell" aria-selected={selected} className="flex min-w-0 flex-1">
                <button
                  type="button"
                  data-cell={`${x}-${y}`}
                  tabIndex={active.x === x && active.y === y ? 0 : -1}
                  aria-label={cellLabel(hue.name, String(step), color)}
                  onFocus={() => setFocused({ x, y })}
                  onClick={() => onPick(color)}
                  className={cn(
                    "relative aspect-square w-full cursor-pointer outline-none forced-color-adjust-none",
                    x === 0 && y === 0 && "rounded-ss-lg",
                    last.x && y === 0 && "rounded-se-lg",
                    x === 0 && last.y && "rounded-es-lg",
                    last.x && last.y && "rounded-ee-lg",
                    // Ô chọn: vòng trắng 2 (Figma), thêm viền tối 1 ngoài để thấy trên ô sáng.
                    selected && "z-1 inset-ring-2 inset-ring-(--color-white) outline-1 outline-(--color-alpha-black-50) outline-solid",
                    "hover:z-1 focus-visible:z-2 focus-visible:rounded-xs focus-visible:shadow-focus-ring"
                  )}
                  style={{ backgroundColor: color }}
                />
              </div>
            )
          })}
        </div>
      ))}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-lg inset-ring inset-ring-(--color-alpha-black-10)" />
    </div>
  )
}

/**
 * Bảng chọn màu (Figma Color picker type=solid-color, chưa có tab Gradient, Image): rộng 320, đệm 20, các phần cách 16;
 * vùng màu vuông bo 8; thanh hue và độ trong cao 12; ô HEX và %.
 */
function ColorPicker({
  value: valueProp,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  alpha = true,
  swatches,
  swatchesAction,
  labels: labelsProp,
  bare = false,
  formats = ["hex", "rgb", "hsl"],
  defaultFormat,
  variant = "default",
  className,
  ...props
}: ColorPickerProps) {
  const minimal = variant === "minimal"
  const palette = variant === "palette"
  const alphaLabelId = React.useId()
  const [formatState, setFormat] = React.useState<ColorFormat>(defaultFormat ?? formats[0] ?? "hex")
  // minimal: chỉ ô HEX (Figma minimal-picker không có ô chọn định dạng).
  const format = minimal ? "hex" : formatState
  const formatOptions = minimal ? [] : formats
  const labels = useLabels("color-picker", LABELS, labelsProp)
  const [hsva, setHsva] = React.useState(() => hexToHsva(valueProp ?? defaultValue))

  // Giá trị từ ngoài đổi (không phải do chính picker phát ra): cập nhật HSV, giữ hue khi màu xám.
  const external = valueProp !== undefined ? normalizeHex(valueProp) : null
  const [prevExternal, setPrevExternal] = React.useState(external)
  if (external !== prevExternal) {
    setPrevExternal(external)
    if (external && external !== hsvaToHex(hsva, alpha)) {
      const next = hexToHsva(external)
      setHsva((cur) => ({ ...next, h: next.s === 0 || next.v === 0 ? cur.h : next.h }))
    }
  }

  const hex = hsvaToHex(hsva, alpha)
  const opaque = hsvaToHex({ ...hsva, a: 1 }, false)
  const update = (patch: Partial<Hsva>) => {
    const next = { ...hsva, ...patch }
    const out = hsvaToHex(next, alpha)
    setHsva(next)
    if (out !== hex) onValueChange?.(out)
  }

  const [hexDraft, setHexDraft] = React.useState<string | null>(null)
  const [alphaDraft, setAlphaDraft] = React.useState<string | null>(null)
  const hasEyeDropper = React.useSyncExternalStore(
    noopSubscribe,
    () => "EyeDropper" in window,
    () => false
  )
  const savedId = React.useId()

  const area = useDrag((x, y) => update({ s: x, v: 1 - y }))
  const hue = useDrag((x) => update({ h: x * 360 }))
  const alphaDrag = useDrag((x) => update({ a: Math.round(x * 100) / 100 }))

  const stepKeys = (event: React.KeyboardEvent, current: number, max: number, set: (n: number) => void, step = 1) => {
    const big = event.shiftKey ? 10 : 1
    const map: Record<string, number> = {
      ArrowRight: current + step * big,
      ArrowUp: current + step * big,
      ArrowLeft: current - step * big,
      ArrowDown: current - step * big,
      PageUp: current + step * 10,
      PageDown: current - step * 10,
      Home: 0,
      End: max,
    }
    if (!(event.key in map)) return
    event.preventDefault()
    set(clamp(map[event.key], 0, max))
  }

  const pickFromScreen = async () => {
    try {
      const Ctor = (window as unknown as { EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper
      const result = await new Ctor().open()
      const next = normalizeHex(result.sRGBHex)
      if (next) update({ ...hexToHsva(next), a: hsva.a })
    } catch {
      // Người dùng huỷ: giữ màu cũ.
    }
  }

  const savedValue = swatches?.map((s) => normalizeHex(typeof s === "string" ? s : s.color)).find((c) => c === hex) ?? null

  return (
    <div
      data-slot="color-picker"
      data-variant={variant}
      className={cn(
        "flex max-w-full flex-col gap-2xl text-sm",
        minimal ? "w-78" : palette ? "w-95" : "w-80",
        !bare && "bg-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
        !bare && (minimal ? "rounded-xl" : "rounded-2xl"),
        !bare && (minimal ? "p-2xl" : "p-3xl"),
        className
      )}
      {...props}
    >
      {palette ? (
        <PaletteGrid
          value={opaque}
          label={labels.palette}
          cellLabel={labels.paletteCell}
          onPick={(color) => update({ ...hexToHsva(color), a: hsva.a })}
        />
      ) : null}

      {minimal || palette ? null : (
        <div
          role="slider"
          tabIndex={0}
          aria-label={labels.area}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(hsva.s * 100)}
          aria-valuetext={labels.areaText(pct(hsva.s), pct(hsva.v))}
          data-slot="color-picker-area"
          onPointerDown={area.onPointerDown}
          onKeyDown={(e) => {
            const big = e.shiftKey ? 0.1 : 0.01
            const keys: Record<string, Partial<Hsva>> = {
              ArrowRight: { s: clamp(hsva.s + big) },
              ArrowLeft: { s: clamp(hsva.s - big) },
              ArrowUp: { v: clamp(hsva.v + big) },
              ArrowDown: { v: clamp(hsva.v - big) },
            }
            if (!(e.key in keys)) return
            e.preventDefault()
            update(keys[e.key])
          }}
          className={cn("relative aspect-square w-full cursor-crosshair touch-none rounded-lg forced-color-adjust-none", FOCUS)}
          style={{
            backgroundColor: `hsl(${hsva.h} 100% 50%)`,
            backgroundImage: AREA_GRADIENT,
          }}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 rounded-lg inset-ring inset-ring-(--color-alpha-black-10)" />
          <Handle color={opaque} style={{ left: `${hsva.s * 100}%`, top: `${(1 - hsva.v) * 100}%` }} />
        </div>
      )}

      {palette && alpha ? (
        <p id={alphaLabelId} className="-mb-xs text-sm font-semibold text-secondary">
          {labels.alpha}
        </p>
      ) : null}
      {palette && !alpha ? null : (
      <div className="flex items-center gap-xl">
        {hasEyeDropper && !palette ? (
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
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-xl">
          {palette ? null : (
          <div
            role="slider"
            tabIndex={0}
            aria-label={labels.hue}
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={Math.round(hsva.h)}
            aria-valuetext={`${Math.round(hsva.h)}°`}
            data-slot="color-picker-hue"
            onPointerDown={hue.onPointerDown}
            onKeyDown={(e) => stepKeys(e, Math.round(hsva.h), 360, (n) => update({ h: n }))}
            className={cn("relative h-3 cursor-pointer touch-none rounded-full forced-color-adjust-none", FOCUS)}
            style={{ backgroundImage: HUE_GRADIENT }}
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full inset-ring inset-ring-(--color-alpha-black-10)" />
            <Handle color={`hsl(${hsva.h} 100% 50%)`} style={{ left: `${(hsva.h / 360) * 100}%`, top: "50%" }} />
          </div>
          )}
          {alpha ? (
            <div
              role="slider"
              tabIndex={0}
              aria-label={labels.alpha}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(hsva.a * 100)}
              aria-valuetext={pct(hsva.a)}
              data-slot="color-picker-alpha"
              onPointerDown={alphaDrag.onPointerDown}
              onKeyDown={(e) => stepKeys(e, Math.round(hsva.a * 100), 100, (n) => update({ a: n / 100 }))}
              className={cn(
                "relative h-3 cursor-pointer touch-none rounded-full forced-color-adjust-none bg-[repeating-conic-gradient(var(--color-bg-quaternary)_0_25%,var(--color-white)_0_50%)] bg-size-[8px_8px]",
                FOCUS
              )}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full inset-ring inset-ring-(--color-alpha-black-10)"
                style={{ backgroundImage: `linear-gradient(to right, transparent, ${opaque})` }}
              />
              <Handle color={hex} style={{ left: `${hsva.a * 100}%`, top: "50%" }} />
            </div>
          ) : null}
        </div>
      </div>
      )}

      {/* Figma .Color inputs: ô chọn định dạng rộng 72 tách riêng, cách nhóm ô mã 12. */}
      <div data-slot="color-picker-inputs" className="flex gap-xl">
        {!minimal && formatOptions.length > 1 ? (
          <span className={cn("relative flex h-9 w-18 shrink-0 items-center rounded-md bg-primary shadow-xs", CONTROL)}>
            <select
              aria-label={labels.format}
              value={format}
              onChange={(e) => setFormat(e.target.value as ColorFormat)}
              className="size-full cursor-pointer appearance-none rounded-md bg-transparent pr-4xl pl-xl text-sm font-medium text-secondary outline-none"
            >
              {formatOptions.map((f) => (
                <option key={f} value={f}>
                  {FORMAT_LABEL[f]}
                </option>
              ))}
            </select>
            <ChevronDownIcon aria-hidden className="pointer-events-none absolute right-lg size-4 text-fg-quaternary" />
          </span>
        ) : null}
        <div className={cn("flex h-9 min-w-0 flex-1 rounded-md bg-primary shadow-xs", CONTROL)}>
          {/* Figma: ô Hex có chấm màu 16 phía trước (cả bản đầy đủ và minimal). */}
          {minimal || (formatOptions.length > 1 && format === "hex") ? (
            <span className="flex items-center pl-lg">
              <ColorSwatch color={hex} className="size-4" />
            </span>
          ) : formatOptions.length > 1 ? null : (
            <span aria-hidden className="flex items-center pl-lg text-sm font-medium text-tertiary">
              {FORMAT_LABEL[format]}
            </span>
          )}
          {format === "hex" ? (
            <input
              aria-label={labels.hex}
              spellCheck={false}
              autoComplete="off"
              value={hexDraft ?? hsvaToHex(hsva, false).slice(1)}
              onChange={(e) => setHexDraft(e.target.value)}
              onBlur={() => {
                const next = hexDraft !== null ? normalizeHex(hexDraft) : null
                if (next) update({ ...hexToHsva(next), a: next.length === 9 ? hexToHsva(next).a : hsva.a })
                setHexDraft(null)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur()
              }}
              className="w-full min-w-0 flex-1 bg-transparent px-lg text-sm text-primary uppercase tabular-nums outline-none"
            />
          ) : (
            <span data-slot="color-picker-channels" className="flex min-w-0 flex-1 items-center">
              {(format === "rgb" ? hsvaToRgb(hsva) : hsvaToHsl(hsva)).map((n, i, all) => (
                <ChannelInput
                  key={`${format}-${i}`}
                  label={labels.channels[format][i]}
                  value={n}
                  max={CHANNEL_MAX[format][i]}
                  onCommit={(next) => {
                    const values = [...all] as [number, number, number]
                    values[i] = next
                    const c = format === "rgb" ? rgbToHsva(values, hsva.a) : hslToHsva(values, hsva.a)
                    // Màu xám (S = 0) hoặc đen: giữ hue đang có để thanh hue không nhảy.
                    update({ ...c, h: c.s === 0 || c.v === 0 ? hsva.h : c.h })
                  }}
                />
              ))}
            </span>
          )}
          {alpha ? (
            <span className="flex w-14 shrink-0 items-center border-l border-(--color-border-control) pr-md">
              <input
                aria-label={labels.alphaInput}
                inputMode="numeric"
                value={alphaDraft ?? String(Math.round(hsva.a * 100))}
                onChange={(e) => setAlphaDraft(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
                onBlur={() => {
                  if (alphaDraft !== null && alphaDraft !== "") update({ a: clamp(Number(alphaDraft) / 100) })
                  setAlphaDraft(null)
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.currentTarget.blur()
                }}
                className="w-full min-w-0 bg-transparent pl-xs text-right text-sm text-primary tabular-nums outline-none"
              />
              <span aria-hidden className="text-sm text-tertiary">
                %
              </span>
            </span>
          ) : null}
        </div>
      </div>

      {swatches?.length ? (
        <div data-slot="color-picker-saved" className="flex flex-col gap-xl">
          <div className="flex items-center gap-xl">
            <p id={savedId} className="flex-1 text-sm font-semibold text-secondary">
              {labels.saved}
            </p>
            {swatchesAction}
          </div>
          <RadioGroup
            aria-labelledby={savedId}
            value={savedValue}
            onValueChange={(v) => {
              const next = normalizeHex(String(v))
              if (next) update(hexToHsva(next))
            }}
            className="-m-xxs flex flex-wrap gap-xxs"
          >
            {swatches.map((s) => {
              const color = normalizeHex(typeof s === "string" ? s : s.color) ?? BLACK
              const name = typeof s === "string" ? color : `${s.name} ${color}`
              return (
                <ColorSwatchItem key={color} value={color} color={color} aria-label={name} />
              )
            })}
          </RadioGroup>
        </div>
      ) : null}
    </div>
  )
}

export { ColorPicker, ColorSwatch, ColorSwatchItem }
export type { ColorPickerLabels, ColorPickerProps, SavedSwatch }
