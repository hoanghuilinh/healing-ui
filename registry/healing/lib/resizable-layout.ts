import type * as React from "react"

// Phần tính của Resizable. Mỗi vùng là một ô flex nên CSS tự giữ bố cục khi khung đổi cỡ, kể cả trong HTML của máy chủ.
// Số px chỉ cần lúc người dùng đổi cỡ: đo cỡ đang thấy, đổi hai vùng cạnh tay nắm, ghi lại theo đơn vị của từng vùng.

/** Số hoặc "30%": phần trăm chỗ dành cho các vùng. "240px": giữ nguyên khi khung đổi cỡ. */
export type ResizableSize = number | `${number}%` | `${number}px`

/** Cỡ của từng vùng, để lưu rồi dùng lại. Khoá là id của vùng; vùng không có id thì là số thứ tự (0, 1, 2). */
export type ResizableLayout = Record<
  string,
  { size?: ResizableSize; collapsed?: boolean }
>

/** Khai báo của một vùng. */
export type PanelSpec = {
  id: string
  /** id nơi dùng đặt, cũng là khoá trong bố cục đã lưu. */
  name?: string
  size?: ResizableSize
  min: ResizableSize
  max: ResizableSize
  /** Cỡ khi thu gọn. */
  closed: ResizableSize
  /** Tay nắm đóng mở được vùng này. */
  foldable: boolean
  /** Có thì nơi dùng điều khiển. */
  collapsed?: boolean
  defaultCollapsed: boolean
}

/** Một vùng lúc này. Không có size: nhận chỗ còn lại. */
export type PanelNow = { size?: ResizableSize; collapsed: boolean }

const isPx = (size?: ResizableSize): size is `${number}px` =>
  typeof size === "string" && size.endsWith("px")
export const amount = (size: ResizableSize) =>
  typeof size === "number" ? size : parseFloat(size)

export function round(value: number, digits = 3) {
  const unit = 10 ** digits
  return Math.round(value * unit) / unit
}
const total = (list: readonly number[]) => list.reduce((sum, n) => sum + n, 0)
const clamp = (value: number, low: number, high: number) =>
  Math.min(Math.max(value, low), Math.max(low, high))

/** Chỗ dành cho các vùng: cả nhóm trừ các tay nắm. Nhóm đặt biến này. */
const FREE = "var(--resizable-free, 100%)"
const toCss = (size: ResizableSize) =>
  isPx(size) ? size : `calc(${FREE} * ${round(amount(size) / 100, 5)})`
export const toPx = (size: ResizableSize, free: number) =>
  isPx(size) ? amount(size) : (free * amount(size)) / 100

/** Lúc đầu: bố cục đã lưu, không có thì cỡ đặt sẵn. Chưa biết số thứ tự thì chỉ tìm theo id. */
export function startOf(
  panel: PanelSpec,
  saved?: ResizableLayout,
  index?: number
): PanelNow {
  const was = saved?.[panel.name ?? String(index)]
  // Vùng tay nắm không mở được thì bỏ qua chữ "đang thu gọn" đã lưu, kẻo nó đóng mãi.
  const folded = panel.foldable ? was?.collapsed : undefined
  return {
    size: was?.size ?? panel.size,
    collapsed: panel.collapsed ?? folded ?? panel.defaultCollapsed,
  }
}

/** Tổng của nhiều cỡ, px và phần trăm để riêng. */
type Sum = { px: number; percent: number }
const add = (sizes: readonly (ResizableSize | undefined)[]): Sum => {
  const sum = { px: 0, percent: 0 }
  for (const size of sizes) {
    if (size !== undefined) sum[isPx(size) ? "px" : "percent"] += amount(size)
  }
  return sum
}

/** Tổng của cả nhóm, đủ để mỗi vùng tự tính phần của mình. */
export type PanelSum = {
  /** Có vùng đang mở đặt bằng px. */
  px: boolean
  /** Có vùng đang mở không đặt cỡ. */
  auto: boolean
  /** Phần của mỗi vùng không đặt cỡ, khi các vùng kia đều là phần trăm. */
  autoShare: number
  /** Có vùng co giãn được để nhận chỗ thừa: không phải vùng nào cũng đặt px. */
  flexible: boolean
  /** Các cỡ nhỏ nhất, lớn nhất của những vùng đang mở, và cỡ của những vùng đang thu gọn. */
  min: Sum
  max: Sum
  closed: Sum
}

export function sumUp(
  panels: readonly PanelSpec[],
  nows: readonly PanelNow[]
): PanelSum {
  const open = panels.filter((_, i) => !nows[i]!.collapsed)
  const closed = add(
    panels.filter((_, i) => nows[i]!.collapsed).map((panel) => panel.closed)
  )
  const sizes = nows.filter((now) => !now.collapsed).map((now) => now.size)
  const auto = sizes.filter((size) => size === undefined).length
  const given = add(sizes).percent
  const rest = 100 - given - closed.percent
  // Các vùng kia đã đủ 100 (người dùng kéo lúc vùng này đang thu gọn): nhận bằng trung bình của chúng.
  const average = given / (sizes.length - auto || 1)
  return {
    px: sizes.some(isPx),
    auto: auto > 0,
    autoShare: rest > 1 ? rest / (auto || 1) : average || 1,
    flexible: auto > 0 || given > 0,
    min: add(open.map((panel) => panel.min)),
    max: add(open.map((panel) => panel.max)),
    closed,
  }
}

/** Phần của một vùng: có sẵn basis, chỗ thừa chia theo grow. CSS và phần tính px cùng dùng. */
function flexOf(
  panel: PanelSpec,
  { size, collapsed }: PanelNow,
  sum: PanelSum
): [grow: number, basis: ResizableSize] {
  if (collapsed) return [0, panel.closed]
  if (isPx(size)) return [sum.flexible ? 0 : 1, size]
  if (size === undefined) return [sum.px ? 1 : sum.autoShare, "0px"]
  // Phần trăm là tỉ lệ giữa các vùng. Có thêm vùng đặt px và vùng nhận chỗ còn lại thì mới phải tính từ cả nhóm.
  return sum.px && sum.auto ? [0, size] : [amount(size), "0px"]
}

// Khung hẹp hơn tổng các cỡ nhỏ nhất (điện thoại, phóng to 400%) thì các vùng cùng nhỏ lại theo tỉ lệ; rộng hơn tổng các
// cỡ lớn nhất thì phần thừa vẫn thuộc về một vùng nào đó. Không vùng nào bị đẩy ra ngoài khung, không hở một khoảng trống.

/** Một phần của khung: `free * times - less`. */
type Part = { times: number; less: number }
const partToCss = ({ times, less }: Part) =>
  `calc(${FREE} * ${round(times, 5)} - ${round(less)}px)`
const partToPx = ({ times, less }: Part, free: number) => free * times - less

/** Phần của một cỡ nhỏ nhất đặt bằng px, khi các cỡ đó phải chia nhau chỗ đang có. */
function minPart(min: ResizableSize, { min: all, closed }: PanelSum): Part {
  const ratio = amount(min) / (all.px || 1)
  const room = Math.max(0, 100 - all.percent - closed.percent) / 100
  return { times: room * ratio, less: closed.px * ratio }
}
/** Chỗ còn lại khi các vùng khác đều đã lớn hết cỡ. */
function maxPart(max: ResizableSize, { max: all, closed }: PanelSum): Part {
  const own = add([max])
  return {
    times: (100 - all.percent - closed.percent + own.percent) / 100,
    less: all.px + closed.px - own.px,
  }
}

/** CSS của một vùng. */
export function panelStyle(
  panel: PanelSpec,
  now: PanelNow,
  sum: PanelSum,
  vertical: boolean
): React.CSSProperties {
  const [grow, basis] = flexOf(panel, now, sum)
  const flex = `${round(grow)} ${now.collapsed ? 0 : 1} ${toCss(basis)}`
  if (now.collapsed) return { flex }
  const { min, max } = panel
  const least = isPx(min)
    ? `min(${min}, ${partToCss(minPart(min, sum))})`
    : toCss(min)
  const spare = maxPart(max, sum)
  const most =
    !isPx(max) && amount(max) >= 100
      ? undefined
      : spare.times > 0
        ? `max(${toCss(max)}, ${partToCss(spare)})`
        : toCss(max)
  return vertical
    ? { flex, minHeight: least, maxHeight: most }
    : { flex, minWidth: least, maxWidth: most }
}

/** Cỡ tính từ khai báo, chưa kể nhỏ nhất, lớn nhất. */
export function declaredPx(
  panels: readonly PanelSpec[],
  nows: readonly PanelNow[],
  free: number
) {
  const sum = sumUp(panels, nows)
  const flex = panels.map((panel, i) => flexOf(panel, nows[i]!, sum))
  const rest = free - total(flex.map(([, basis]) => toPx(basis, free)))
  const grows = total(flex.map(([grow]) => grow)) || 1
  return flex.map(
    ([grow, basis]) => toPx(basis, free) + (Math.max(0, rest) * grow) / grows
  )
}

/** Nhóm như đang thấy trên màn. */
export type Geometry = {
  panels: readonly PanelSpec[]
  nows: readonly PanelNow[]
  /** Cỡ thật của từng vùng, và tổng của chúng. */
  px: readonly number[]
  free: number
}

function limits({ panels, nows, free }: Geometry, k: number) {
  const sum = sumUp(panels, nows)
  const { min, max, closed } = panels[k]!
  return {
    min: isPx(min)
      ? clamp(partToPx(minPart(min, sum), free), 0, amount(min))
      : toPx(min, free),
    max: Math.max(toPx(max, free), partToPx(maxPart(max, sum), free)),
    closed: toPx(closed, free),
  }
}

/** Như at, mà hai vùng cạnh tay nắm i đang mở hoặc thu gọn theo ý mình. */
const withPair = (
  at: Geometry,
  i: number,
  a: boolean,
  b: boolean
): Geometry => ({
  ...at,
  nows: at.nows.map((now, k) =>
    k === i || k === i + 1 ? { ...now, collapsed: k === i ? a : b } : now
  ),
})

/** Vùng đang thu gọn mà tay nắm không mở được: hai vùng cạnh nó đứng yên. */
const stuck = (at: Geometry, i: number) =>
  [i, i + 1].some((k) => at.nows[k]!.collapsed && !at.panels[k]!.foldable)

const pairOf = (at: Geometry, i: number) => at.px[i]! + at.px[i + 1]!

/** Tay nắm i đi được từ đâu tới đâu, tính bằng cỡ của vùng trước nó, khi cả hai vùng đang mở. */
function travel(at: Geometry, i: number): [low: number, high: number] {
  const open = withPair(at, i, false, false)
  const both = pairOf(at, i)
  const [a, b] = [limits(open, i), limits(open, i + 1)]
  const low = Math.max(a.min, both - b.max)
  return [low, Math.max(low, Math.min(a.max, both - b.min))]
}

/** Như travel, kể cả lúc thu gọn: aria-valuemin và aria-valuemax. */
export function reach(at: Geometry, i: number): [low: number, high: number] {
  if (stuck(at, i)) return [at.px[i]!, at.px[i]!]
  const [low, high] = travel(at, i)
  const both = pairOf(at, i)
  const [a, b] = [at.panels[i]!, at.panels[i + 1]!]
  return [
    a.foldable ? Math.min(low, toPx(a.closed, at.free)) : low,
    b.foldable ? Math.max(high, both - toPx(b.closed, at.free)) : high,
  ]
}

/** Vùng trước tay nắm i rộng a px, vùng sau nhận phần còn lại của hai vùng; các vùng khác giữ cỡ đang thấy. */
function placed(at: Geometry, i: number, a: number): readonly PanelNow[] {
  const both = pairOf(at, i)
  const open = withPair(at, i, false, false)
  const [low, high] = travel(at, i)
  // Hai vùng không đủ chỗ cho cả hai (mở ra lúc vùng kia đang hẹp): chỉ mở, CSS chia lại cả nhóm.
  if (both - low < limits(open, i + 1).min - 0.5) return open.nows
  const px = [...at.px]
  let first = clamp(a, low, high)
  const same = [i, i + 1].every((k) => !at.nows[k]!.collapsed)
  if (same && Math.abs(first - at.px[i]!) < 0.5) return at.nows
  if ([i, i + 1].some((k) => isPx(at.nows[k]!.size))) first = Math.round(first)
  px[i] = first
  px[i + 1] = both - first
  return open.nows.map((now, k) => {
    if (now.collapsed) return now
    const size: ResizableSize = isPx(now.size)
      ? `${Math.round(px[k]!)}px`
      : round((px[k]! / at.free) * 100)
    return { ...now, size }
  })
}

/** Kéo tay nắm i tới chỗ vùng trước rộng a px. Quá nửa đường từ cỡ nhỏ nhất xuống cỡ thu gọn thì vùng thu gọn. */
export function dragged(at: Geometry, i: number, a: number) {
  if (stuck(at, i)) return at.nows
  const open = withPair(at, i, false, false)
  const folds = (k: number, px: number) => {
    const { min, closed } = limits(open, k)
    return at.panels[k]!.foldable && px < (min + closed) / 2
  }
  const [foldA, foldB] = [folds(i, a), folds(i + 1, pairOf(at, i) - a)]
  if (foldA || foldB) return withPair(at, i, foldA, foldB && !foldA).nows
  return placed(at, i, a)
}

/** Một bước phím. Đã nhỏ nhất mà bấm tiếp thì vùng thu gọn; đang thu gọn thì mở ra ở cỡ nhỏ nhất. */
export function nudged(at: Geometry, i: number, by: number) {
  if (stuck(at, i)) return at.nows
  const [wide, narrow] = by > 0 ? [i, i + 1] : [i + 1, i]
  if (at.nows[wide]!.collapsed) return placed(at, i, by > 0 ? 0 : Infinity)
  if (at.nows[narrow]!.collapsed) return at.nows
  const smallest = at.px[narrow]! < limits(at, narrow).min + 0.5
  if (smallest && at.panels[narrow]!.foldable)
    return withPair(at, i, narrow === i, narrow !== i).nows
  return placed(at, i, at.px[i]! + by)
}

/** Home, End: vùng trước nhỏ nhất, lớn nhất. Không thu gọn, cũng không mở vùng đang thu gọn ở phía đó. */
export function pushed(at: Geometry, i: number, to: "low" | "high") {
  if (stuck(at, i) || at.nows[to === "low" ? i : i + 1]!.collapsed)
    return at.nows
  return placed(at, i, to === "low" ? 0 : Infinity)
}

/** Đặt vùng trước tay nắm i về đúng a px. */
export const setTo = (at: Geometry, i: number, a: number) =>
  stuck(at, i) ? at.nows : placed(at, i, a)

/** Đóng hoặc mở vùng k; vùng khác chia nhau chỗ của nó, mở lại là đúng cỡ cũ. Vùng đang mở cuối cùng thì không đóng. */
export function toggled(at: Geometry, k: number): readonly PanelNow[] {
  const { size, collapsed } = at.nows[k]!
  if (!collapsed && at.nows.every((now, i) => i === k || now.collapsed))
    return at.nows
  // Vùng không đặt cỡ: nhớ cỡ đang thấy để còn mở lại đúng thế.
  const kept = size ?? round((at.px[k]! / at.free) * 100)
  return at.nows.map((now, i) =>
    i === k ? { size: kept, collapsed: !collapsed } : now
  )
}

/** Hai vùng cạnh tay nắm i về cỡ đặt sẵn, các vùng khác đứng yên. */
export function atHome(at: Geometry, i: number) {
  const start = at.panels.map(({ size }) => ({ size, collapsed: false }))
  const home = declaredPx(at.panels, start, at.free)
  // Không về đúng được cả hai thì ưu tiên vùng đặt px, rồi vùng đặt phần trăm.
  const rank = ({ size }: PanelSpec) =>
    size === undefined ? 0 : isPx(size) ? 2 : 1
  const first = rank(at.panels[i]!) >= rank(at.panels[i + 1]!)
  return setTo(at, i, first ? home[i]! : pairOf(at, i) - home[i + 1]!)
}

const SIZE = /^\d+(\.\d+)?(px|%)$/

/** Bỏ những chỗ không đọc được trong dữ liệu từ bên ngoài. */
export function cleanLayout(data: unknown): ResizableLayout | undefined {
  if (typeof data !== "object" || data === null) return undefined
  const layout: ResizableLayout = {}
  for (const [key, was] of Object.entries(data)) {
    if (typeof was !== "object" || was === null) continue
    const { size, collapsed } = was as Record<string, unknown>
    const good =
      (typeof size === "number" && Number.isFinite(size) && size >= 0) ||
      (typeof size === "string" && SIZE.test(size))
    layout[key] = {
      ...(good && { size: size as ResizableSize }),
      ...(typeof collapsed === "boolean" && { collapsed }),
    }
  }
  return layout
}

/** Đọc bố cục đã lưu thành chữ, ví dụ từ cookie. Thiếu hoặc hỏng thì trả về undefined: các vùng dùng cỡ đặt sẵn. */
export function parseLayout(text?: string | null): ResizableLayout | undefined {
  try {
    return text ? cleanLayout(JSON.parse(text)) : undefined
  } catch {
    return undefined
  }
}

const keyOf = (id: string) => `resizable:${id}`

export function recall(id: string): ResizableLayout | undefined {
  try {
    return parseLayout(localStorage.getItem(keyOf(id)))
  } catch {
    // Trình duyệt không cho đọc: dùng cỡ đặt sẵn.
    return undefined
  }
}

export function remember(id: string, layout: ResizableLayout) {
  try {
    localStorage.setItem(keyOf(id), JSON.stringify(layout))
  } catch {
    // Trình duyệt chặn lưu (chế độ riêng tư) hoặc hết chỗ: vẫn đổi cỡ được, chỉ không nhớ.
  }
}
