"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import ArrowsOppositeDirectionXIcon from "@healing-icons/react/outline/arrows-opposite-direction-x"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"

import { BLACK, clamp, normalizeHex } from "@/registry/healing/lib/color"
import {
  DEFAULT_GRADIENT,
  type Gradient,
  gradientColorAt,
  type GradientStop,
  gradientToCss,
  type GradientType,
  sortStops,
  stopsToCss,
  widestGap,
  wrapAngle,
} from "@/registry/healing/lib/fill"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { useMediaQuery } from "@/registry/healing/lib/media-query"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  alongBar,
  ColorCodeInput,
  ColorHandle,
  ColorNumberInput,
  ColorPicker,
  type ColorPickerProps,
  ColorSwatchRow,
  DRAG_AREA,
  followPointer,
  HANDLE_INSET,
  PICKER_FIT_SCREEN,
  type PickerFormProps,
  PickerFrame,
} from "@/registry/healing/ui/color-picker"
import { COLOR_CHECKER, ColorSwatch } from "@/registry/healing/ui/color-swatch"
import { Link } from "@/registry/healing/ui/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Gradient picker theo Figma Color picker type=gradient-stops 12423:52145 (docs/mapping/color-picker.md).
// Khung xem trước có tay nắm đổi hướng (linear, conic) hoặc tâm (radial, conic); thanh màu để thêm, kéo, xoá điểm;
// danh sách điểm: vị trí, màu, độ trong. Kéo gì cũng có ô gõ hoặc nút tương đương (WCAG 2.5.7).

type GradientPickerLabels = {
  type: string
  linear: string
  radial: string
  conic: string
  /** Tay nắm đổi hướng. */
  angle: string
  angleInput: string
  /** Tay nắm đổi tâm và chữ đọc vị trí của nó. */
  center: string
  centerText: (x: number, y: number) => string
  reverse: string
  stops: string
  add: string
  /** Tên đọc của nút Add ở phần Stops. */
  addStop: string
  stop: (n: number) => string
  position: (n: number) => string
  hex: (n: number) => string
  alpha: (n: number) => string
  pick: (n: number) => string
  remove: (n: number) => string
  saved: string
}

const LABELS: GradientPickerLabels = {
  type: "Gradient type",
  linear: "Linear",
  radial: "Radial",
  conic: "Angular",
  angle: "Angle",
  angleInput: "Angle in degrees",
  center: "Center",
  centerText: (x, y) => `${x}% from left, ${y}% from top`,
  reverse: "Reverse colors",
  stops: "Stops",
  add: "Add",
  addStop: "Add color stop",
  stop: (n) => `Stop ${n}`,
  position: (n) => `Stop ${n} position percent`,
  hex: (n) => `Stop ${n} hex color`,
  alpha: (n) => `Stop ${n} opacity percent`,
  pick: (n) => `Choose color of stop ${n}`,
  remove: (n) => `Remove stop ${n}`,
  saved: "Saved",
}

const TYPES: readonly GradientType[] = ["linear", "radial", "conic"]

type SavedGradient = { gradient: Gradient; name: string }

type GradientPickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> &
  PickerFormProps & {
    value?: Gradient
    defaultValue?: Gradient
    /** Gọi khi gradient đổi; các điểm màu luôn xếp theo vị trí. Đổi ra CSS bằng gradientToCss (lib/fill). */
    onValueChange?: (value: Required<Gradient>) => void
    /** Ô % độ trong của từng điểm. Mặc định true. */
    alpha?: boolean
    /** Hàng gradient đã lưu (Figma Saved): { gradient, name }. */
    swatches?: SavedGradient[]
    /** Nút cạnh tiêu đề Saved, ví dụ Link "Add". */
    swatchesAction?: React.ReactNode
    /** Màu đã lưu trong bảng chọn màu của từng điểm. */
    colorSwatches?: ColorPickerProps["swatches"]
    labels?: Partial<GradientPickerLabels>
    /** Bỏ khung (đặt trong Fill picker hoặc popover có khung riêng). Mặc định false. */
    bare?: boolean
  }

type Stop = GradientStop & { id: number }
type State = {
  type: GradientType
  angle: number
  center: { x: number; y: number }
  stops: Stop[]
  /** Mã của điểm tạo kế tiếp. */
  next: number
}

/** Dữ liệu ngoài thành trạng thái: mã màu chuẩn, vị trí trong 0 đến 100, luôn có ít nhất hai điểm. */
function toState(gradient: Gradient, from = 0): State {
  const known = gradient.stops.length ? gradient.stops : DEFAULT_GRADIENT.stops
  const pair =
    known.length > 1
      ? known
      : [0, 100].flatMap((position) => known.map((s) => ({ ...s, position })))
  return {
    type: gradient.type,
    angle: wrapAngle(gradient.angle ?? (gradient.type === "conic" ? 0 : 180)),
    center: gradient.center ?? { x: 50, y: 50 },
    stops: sortStops(pair).map((s, i) => ({
      id: from + i,
      color: normalizeHex(s.color) ?? BLACK,
      position: Math.round(clamp(s.position, 0, 100)),
    })),
    next: from + pair.length,
  }
}

const toGradient = ({
  type,
  angle,
  center,
  stops,
}: State): Required<Gradient> => ({
  type,
  angle,
  center,
  stops: sortStops(stops).map(({ color, position }) => ({ color, position })),
})

/** Điểm trên mép khung mà tia từ tâm theo góc đi tới (phần trăm): chỗ đặt tay nắm đổi hướng. */
function edgePoint(center: { x: number; y: number }, angle: number) {
  const turn = (angle * Math.PI) / 180
  const [dx, dy] = [Math.sin(turn), -Math.cos(turn)]
  const reach = (from: number, by: number) =>
    Math.abs(by) < 1e-9 ? Infinity : ((by > 0 ? 100 : 0) - from) / by
  const t = Math.min(reach(center.x, dx), reach(center.y, dy))
  return {
    x: clamp(center.x + dx * t, 0, 100),
    y: clamp(center.y + dy * t, 0, 100),
  }
}

/**
 * Thứ tự theo vị trí, nhưng đứng yên khi focus còn ở bên trong: đổi chỗ phần tử đang focus thì trình duyệt bỏ focus.
 */
function useStableOrder(stops: Stop[]) {
  const [held, setHeld] = React.useState<number[] | null>(null)
  const sorted = sortStops(stops)
  const same = held && stops.every((s) => held.includes(s.id))
  const shown = same
    ? held.flatMap((id) => stops.find((s) => s.id === id) ?? [])
    : sorted
  return {
    shown,
    hold: {
      onFocus: () => {
        if (!same) setHeld(sorted.map((s) => s.id))
      },
      onBlur: (event: React.FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(null)
      },
    },
  }
}

const HANDLE_FOCUS = "outline-none focus-visible:shadow-focus-ring"

/** Bảng chỉnh chuyển màu (Figma Color picker type=gradient-stops): rộng 320, đệm 20, các phần cách 16. */
function GradientPicker({
  value,
  defaultValue = DEFAULT_GRADIENT,
  onValueChange,
  alpha = true,
  swatches,
  swatchesAction,
  colorSwatches,
  labels: labelsProp,
  bare = false,
  className,
  ...props
}: GradientPickerProps) {
  const labels = useLabels("gradient-picker", LABELS, labelsProp)
  const stopsId = React.useId()
  const [state, setState] = React.useState(() => toState(value ?? defaultValue))
  const { type, angle, center, stops } = state
  const css = gradientToCss(toGradient(state))

  // Giá trị từ ngoài đổi (không phải do chính picker phát ra): nhận giá trị mới.
  const external = value ? JSON.stringify(toGradient(toState(value))) : null
  const [prevExternal, setPrevExternal] = React.useState(external)
  if (external !== prevExternal) {
    setPrevExternal(external)
    if (value && external !== JSON.stringify(toGradient(state)))
      setState(toState(value, state.next))
  }

  // Lúc kéo, nhiều lần đổi có thể tới trước khi React vẽ lại: luôn sửa trên bản mới nhất.
  const latest = React.useRef(state)
  React.useEffect(() => {
    latest.current = state
  }, [state])
  const change = (patch: Partial<State>) => {
    const before = JSON.stringify(toGradient(latest.current))
    const next = { ...latest.current, ...patch }
    latest.current = next
    setState(next)
    const after = toGradient(next)
    if (JSON.stringify(after) !== before) onValueChange?.(after)
  }
  const editStop = (id: number, patch: Partial<GradientStop>) =>
    change({
      stops: latest.current.stops.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    })

  // Thêm, xoá điểm xong thì focus đi tới chỗ đã hẹn (phần tử đó chỉ có sau khi vẽ lại).
  const rootRef = React.useRef<HTMLDivElement>(null)
  const { ref, ...rest } = props
  React.useImperativeHandle(ref, () => rootRef.current!, [])
  const box = useFormReset(
    rootRef,
    () => {
      if (!value) setState((now) => toState(defaultValue, now.next))
    },
    value
  )
  const goTo = React.useRef<string | null>(null)
  React.useLayoutEffect(() => {
    if (!goTo.current) return
    rootRef.current?.querySelector<HTMLElement>(goTo.current)?.focus()
    goTo.current = null
  })

  const addStop = (position: number) => {
    const { stops: now, next: id } = latest.current
    change({
      stops: [...now, { id, position, color: gradientColorAt(now, position) }],
      next: id + 1,
    })
    return id
  }
  /** Xoá một điểm; focus sang điểm kế bên ở cùng nơi (thanh màu hoặc danh sách). */
  const removeStop = (id: number, from: "handle" | "row") => {
    const sorted = sortStops(latest.current.stops)
    if (sorted.length <= 2) return
    const at = sorted.findIndex((s) => s.id === id)
    const near = (sorted[at + 1] ?? sorted[at - 1])!
    goTo.current =
      from === "handle"
        ? `[data-handle="${near.id}"]`
        : // Còn hai điểm thì nút xoá bị khoá, không nhận focus: tới ô mã màu của điểm kế bên.
          `[data-row="${near.id}"] ${sorted.length > 3 ? "[data-remove]" : "[data-slot=color-code-input] input"}`
    change({ stops: latest.current.stops.filter((s) => s.id !== id) })
  }

  const bar = useStableOrder(stops)
  const rows = useStableOrder(stops)
  const numberOf = (id: number) =>
    sortStops(stops).findIndex((s) => s.id === id) + 1
  // Luôn có ít nhất hai điểm (toState).
  const first = sortStops(stops)[0]!
  const last = sortStops(stops).at(-1)!

  const end = edgePoint(center, angle)
  const start = type === "linear" ? edgePoint(center, angle + 180) : center

  /** Kéo trong khung xem trước: gần tay nắm nào thì tay nắm đó đi theo. */
  const onAreaPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    const box = event.currentTarget.getBoundingClientRect()
    // Con trỏ ra ngoài khung vẫn tính tiếp: chặn ở mép thì gần góc khung hướng bị kẹt lại.
    const place = (e: { clientX: number; clientY: number }) => ({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    })
    const far = (a: { x: number; y: number }, b: { x: number; y: number }) =>
      Math.hypot(a.x - b.x, a.y - b.y)
    const pressed = place(event)
    const nearStart = far(pressed, start) < far(pressed, end)
    const movesCenter = type === "radial" || (type === "conic" && nearStart)
    const move = (e: {
      clientX: number
      clientY: number
      shiftKey: boolean
    }) => {
      const p = place(e)
      if (movesCenter) {
        const within = (n: number) => Math.round(clamp(n, 0, 100))
        change({ center: { x: within(p.x), y: within(p.y) } })
        return
      }
      const from = type === "linear" ? { x: 50, y: 50 } : latest.current.center
      if (far(p, from) < 1) return
      const degrees =
        (Math.atan2(p.x - from.x, from.y - p.y) * 180) / Math.PI +
        (type === "linear" && nearStart ? 180 : 0)
      // Giữ Shift: bước 15 độ.
      change({
        angle: wrapAngle(e.shiftKey ? Math.round(degrees / 15) * 15 : degrees),
      })
    }
    event.currentTarget
      .querySelector<HTMLElement>(
        `[data-moves=${movesCenter ? "center" : "angle"}]`
      )
      ?.focus()
    move(event)
    followPointer(event, move)
  }

  /** Nhấn vào tay nắm thì kéo điểm đó; nhấn chỗ trống trên thanh thì thêm một điểm rồi kéo luôn. */
  const onBarPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    const box = event.currentTarget.getBoundingClientRect()
    const place = (x: number) =>
      Math.round(
        clamp((x - box.left - HANDLE_INSET) / (box.width - HANDLE_INSET * 2)) *
          100
      )
    const handle = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-handle]"
    )
    let id = Number(handle?.dataset.handle)
    // Khoảng lệch giữa chỗ nhấn và tâm tay nắm, để tay nắm không nhảy lúc bắt đầu kéo.
    let grab = 0
    if (handle) {
      const r = handle.getBoundingClientRect()
      grab = event.clientX - (r.left + r.width / 2)
      handle.focus()
    } else {
      id = addStop(place(event.clientX))
      goTo.current = `[data-handle="${id}"]`
    }
    followPointer(event, (e) =>
      editStop(id, { position: place(e.clientX - grab) })
    )
  }

  const saved = swatches?.map((s) => {
    const background = gradientToCss(toGradient(toState(s.gradient)))
    return { value: background, color: background, name: s.name, of: s }
  })

  return (
    <PickerFrame
      ref={box}
      data-slot="gradient-picker"
      value={JSON.stringify(toGradient(state))}
      text={stopsToCss(state.stops)}
      data-type={type}
      className={cn(
        "flex w-80 max-w-full flex-col gap-2xl text-sm",
        !bare &&
          "rounded-2xl bg-primary p-3xl shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
        className
      )}
      {...rest}
    >
      <div
        data-slot="gradient-picker-area"
        {...DRAG_AREA}
        onPointerDown={onAreaPointerDown}
        // Focus đã đặt ở tay nắm: không để cú nhấn đưa focus đi chỗ khác hay bôi đen chữ.
        onMouseDown={(e) => e.preventDefault()}
        className={cn(
          "relative aspect-square w-full cursor-crosshair touch-none rounded-lg forced-color-adjust-none",
          COLOR_CHECKER
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-lg inset-ring inset-ring-(--color-alpha-black-10)"
          style={{ backgroundImage: css }}
        />
        {type === "radial" ? null : (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            {/* Viền đen mờ dưới chấm trắng: vẫn thấy đường nối trên gradient màu sáng. */}
            {[
              "stroke-(--color-black)/30 stroke-4",
              "stroke-(--color-white) stroke-2",
            ].map((line) => (
              <line
                key={line}
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                strokeDasharray="0.1 6"
                strokeLinecap="round"
                className={line}
              />
            ))}
          </svg>
        )}
        {type === "linear" ? (
          <ColorHandle
            aria-hidden
            color={first.color}
            style={{ left: `${start.x}%`, top: `${start.y}%` }}
          />
        ) : (
          <ColorHandle
            role="slider"
            tabIndex={0}
            data-moves="center"
            aria-label={labels.center}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={center.x}
            aria-valuetext={labels.centerText(center.x, center.y)}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 10 : 1
              const by: Record<string, [number, number]> = {
                ArrowRight: [step, 0],
                ArrowLeft: [-step, 0],
                ArrowUp: [0, -step],
                ArrowDown: [0, step],
              }
              const move = by[e.key]
              if (!move) return
              e.preventDefault()
              change({
                center: {
                  x: clamp(center.x + move[0], 0, 100),
                  y: clamp(center.y + move[1], 0, 100),
                },
              })
            }}
            color={first.color}
            className={cn("z-1", HANDLE_FOCUS)}
            style={{ left: `${center.x}%`, top: `${center.y}%` }}
          />
        )}
        {type === "radial" ? null : (
          <ColorHandle
            role="slider"
            tabIndex={0}
            data-moves="angle"
            aria-label={labels.angle}
            aria-valuemin={0}
            aria-valuemax={359}
            aria-valuenow={angle}
            aria-valuetext={`${angle}°`}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 15 : 1
              const to: Record<string, number> = {
                ArrowRight: angle + step,
                ArrowUp: angle + step,
                ArrowLeft: angle - step,
                ArrowDown: angle - step,
                PageUp: angle + 15,
                PageDown: angle - 15,
                Home: 0,
                End: 359,
              }
              const next = to[e.key]
              if (next === undefined) return
              e.preventDefault()
              change({ angle: wrapAngle(next) })
            }}
            color={last.color}
            className={HANDLE_FOCUS}
            style={{ left: `${end.x}%`, top: `${end.y}%` }}
          />
        )}
      </div>

      <div className="flex flex-col gap-xl">
        <div className="flex h-8 items-center gap-xl">
          <Select
            size="sm"
            items={TYPES.map((t) => ({ value: t, label: labels[t] }))}
            value={type}
            onValueChange={(next) => change({ type: next! })}
          >
            {/* Figma Menu type=button-link: chữ Semibold text-tertiary, mũi tên 12 cách chữ 4. */}
            <SelectTrigger
              variant="inline"
              aria-label={labels.type}
              className="gap-xs font-semibold text-tertiary hover:text-tertiary-hover [&_[data-slot=select-icon]_svg]:size-3"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {labels[t]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="flex-1" />
          {type === "radial" ? null : (
            <span
              data-slot="gradient-picker-angle"
              className="flex h-8 w-14 rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-control) has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-(--color-border-brand)"
            >
              <ColorNumberInput
                label={labels.angleInput}
                value={angle}
                max={360}
                suffix="°"
                onCommit={(n) => change({ angle: wrapAngle(n) })}
              />
            </span>
          )}
          <ButtonUtility
            size="xs"
            hierarchy="tertiary"
            icon={<ArrowsOppositeDirectionXIcon />}
            accessibleLabel={labels.reverse}
            onClick={() =>
              change({
                stops: latest.current.stops.map((s) => ({
                  ...s,
                  position: 100 - s.position,
                })),
              })
            }
          />
        </div>
        <div
          role="group"
          aria-label={labels.stops}
          data-slot="gradient-picker-bar"
          {...DRAG_AREA}
          onPointerDown={onBarPointerDown}
          onMouseDown={(e) => e.preventDefault()}
          {...bar.hold}
          className={cn(
            // Lớp before: vùng bấm cao 24 quanh thanh 12.
            "relative h-3 cursor-copy touch-none rounded-full forced-color-adjust-none before:absolute before:inset-x-0 before:-inset-y-sm",
            COLOR_CHECKER
          )}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full inset-ring inset-ring-(--color-alpha-black-10)"
            style={{
              backgroundImage: `linear-gradient(to right, ${stopsToCss(stops, alongBar)})`,
            }}
          />
          {bar.shown.map((s) => (
            <ColorHandle
              key={s.id}
              role="slider"
              tabIndex={0}
              data-handle={s.id}
              aria-label={labels.stop(numberOf(s.id))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={s.position}
              aria-valuetext={`${s.position}%, ${s.color}`}
              onKeyDown={(e) => {
                if (e.key === "Delete" || e.key === "Backspace") {
                  e.preventDefault()
                  removeStop(s.id, "handle")
                  return
                }
                const step = e.shiftKey ? 10 : 1
                const to: Record<string, number> = {
                  ArrowRight: s.position + step,
                  ArrowUp: s.position + step,
                  ArrowLeft: s.position - step,
                  ArrowDown: s.position - step,
                  PageUp: s.position + 10,
                  PageDown: s.position - 10,
                  Home: 0,
                  End: 100,
                }
                const next = to[e.key]
                if (next === undefined) return
                e.preventDefault()
                editStop(s.id, { position: clamp(next, 0, 100) })
              }}
              color={s.color}
              className={cn(
                "top-1/2 cursor-grab focus:z-1 active:cursor-grabbing",
                HANDLE_FOCUS
              )}
              style={{ left: alongBar(s.position / 100) }}
            />
          ))}
        </div>
      </div>

      <div data-slot="gradient-picker-stops" className="flex flex-col gap-xl">
        <div className="flex items-center gap-xl">
          <p
            id={stopsId}
            className="min-w-0 flex-1 text-sm font-semibold text-secondary"
          >
            {labels.stops}
          </p>
          <Link
            size="xs"
            hierarchy="gray"
            iconLeading={<PlusIcon />}
            aria-label={labels.addStop}
            onClick={() => addStop(widestGap(latest.current.stops))}
          >
            {labels.add}
          </Link>
        </div>
        {/* Quá bốn điểm thì danh sách cuộn, bảng không cao thêm; đệm 4 chừa chỗ cho vòng focus. */}
        <ul
          aria-labelledby={stopsId}
          {...rows.hold}
          className="@container/stops -m-xs flex max-h-47 flex-col gap-xl overflow-y-auto p-xs *:shrink-0"
        >
          {rows.shown.map((s) => {
            const n = numberOf(s.id)
            return (
              <li
                key={s.id}
                data-row={s.id}
                className="flex items-center gap-xl @max-[17rem]/stops:gap-md"
              >
                <span className="flex h-9 w-14 shrink-0 rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-control) has-focus-visible:inset-ring-2 has-focus-visible:inset-ring-(--color-border-brand) pointer-coarse:@max-[17rem]/stops:w-13">
                  <ColorNumberInput
                    label={labels.position(n)}
                    value={s.position}
                    max={100}
                    suffix="%"
                    className="pointer-coarse:@max-[17rem]/stops:ps-xs"
                    onCommit={(position) => editStop(s.id, { position })}
                  />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-xs @max-[17rem]/stops:gap-0">
                  <ColorCodeInput
                    value={s.color}
                    alpha={alpha}
                    hexLabel={labels.hex(n)}
                    alphaLabel={labels.alpha(n)}
                    onValueChange={(color) => editStop(s.id, { color })}
                    swatch={
                      <StopSwatch
                        color={s.color}
                        label={labels.pick(n)}
                        alpha={alpha}
                        swatches={colorSwatches}
                        onValueChange={(color) => editStop(s.id, { color })}
                      />
                    }
                  />
                  <ButtonUtility
                    size="2xs"
                    hierarchy="tertiary"
                    data-remove=""
                    icon={<MinusIcon />}
                    accessibleLabel={labels.remove(n)}
                    disabled={stops.length <= 2}
                    onClick={() => removeStop(s.id, "row")}
                  />
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {saved?.length ? (
        <ColorSwatchRow
          title={labels.saved}
          action={swatchesAction}
          items={saved}
          value={saved.find((s) => s.value === css)?.value ?? null}
          onValueChange={(next) => {
            const pick = saved.find((s) => s.value === next)
            if (pick) change(toState(pick.of.gradient, latest.current.next))
          }}
        />
      ) : null}
    </PickerFrame>
  )
}

/** Chấm màu đầu ô mã: bấm mở bảng chọn màu cho điểm đó. */
function StopSwatch({
  color,
  label,
  alpha,
  swatches,
  onValueChange,
}: {
  color: string
  label: string
  alpha: boolean
  swatches: ColorPickerProps["swatches"]
  onValueChange: (color: string) => void
}) {
  const dir = usePortalDir()
  // Điện thoại: hai bên không đủ chỗ, bảng màu nằm đè lên và hiện trọn; màn rộng: nằm bên cạnh để vẫn thấy gradient.
  const narrow = useMediaQuery("(max-width: 767px)")
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        data-slot="gradient-picker-stop-trigger"
        aria-label={label}
        // Vùng bấm 24 quanh chấm 16: mép chấm cách mép ô 10 như Figma.
        className={cn(
          "ms-sm flex size-6 shrink-0 cursor-pointer items-center justify-center self-center rounded-full",
          HANDLE_FOCUS
        )}
      >
        <ColorSwatch color={color} className="size-4" />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal dir={dir}>
        <PopoverPrimitive.Positioner
          side={narrow ? "bottom" : "inline-start"}
          align="end"
          sideOffset={12}
          collisionPadding={8}
          collisionAvoidance={
            narrow ? { side: "shift", align: "shift" } : undefined
          }
          className="isolate z-50 print:hidden"
        >
          <PopoverPrimitive.Popup
            data-slot="gradient-picker-stop-content"
            aria-label={label}
            className={cn(
              "origin-(--transform-origin) transition-[opacity,scale] duration-100 outline-none motion-reduce:transition-none",
              "data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
            )}
          >
            <ColorPicker
              value={color}
              onValueChange={onValueChange}
              alpha={alpha}
              swatches={swatches}
              className={PICKER_FIT_SCREEN}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { GradientPicker }
export type { GradientPickerLabels, GradientPickerProps, SavedGradient }
