import {
  BLACK,
  clamp,
  hexToHsva,
  hsvaToHex,
  hsvaToRgb,
  normalizeHex,
} from "@/registry/healing/lib/color"

// Kiểu tô của Fill picker: một màu, chuyển màu, hoặc ảnh. Dữ liệu thuần, lưu được thành JSON; đổi ra CSS bằng fillToCss,
// gradientToCss. Không có "use client" để trang phía máy chủ cũng gọi được.

export type GradientType = "linear" | "radial" | "conic"
/** Một điểm màu: mã hex (có độ trong thì 8 số) và vị trí 0 đến 100. */
export type GradientStop = { color: string; position: number }
export type Gradient = {
  type: GradientType
  /** Độ, như CSS: 0 là hướng lên, 90 là sang phải. Hướng của linear (mặc định 180), góc bắt đầu của conic (mặc định 0). */
  angle?: number
  /** Tâm của radial và conic, phần trăm theo khung. Mặc định ở giữa. */
  center?: { x: number; y: number }
  /** Ít nhất hai điểm. */
  stops: readonly GradientStop[]
}

export type ImageFit = "fill" | "fit" | "tile"
export type ImageRotation = 0 | 90 | 180 | 270
export const IMAGE_ADJUSTMENTS = [
  "exposure",
  "contrast",
  "saturation",
  "temperature",
  "tint",
  "highlights",
  "shadows",
] as const
export type ImageAdjustment = (typeof IMAGE_ADJUSTMENTS)[number]
export type ImageFill = {
  src: string
  /** fill: phủ kín khung, phần thừa bị cắt (mặc định) · fit: thấy trọn ảnh · tile: lặp lại, mỗi ô bằng 1/4 bề ngang khung. */
  fit?: ImageFit
  rotation?: ImageRotation
  /** Mỗi mức từ -100 đến 100, 0 là ảnh gốc. */
  adjustments?: Partial<Record<ImageAdjustment, number>>
}

export type Fill =
  | { type: "solid"; color: string }
  | { type: "gradient"; gradient: Gradient }
  | { type: "image"; image: ImageFill }

/** Gradient đầu tiên từ một màu: màu đó chuyển sang chính nó tối hơn; màu đã tối thì sang sáng hơn. */
export function gradientFrom(color: string): Gradient {
  const from = hexToHsva(color)
  const v = from.v > 0.4 ? from.v * 0.53 : from.v + 0.45
  return {
    type: "linear",
    angle: 135,
    stops: [
      { color: hsvaToHex(from), position: 0 },
      { color: hsvaToHex({ ...from, v }), position: 100 },
    ],
  }
}

/** Gradient lúc đầu của Gradient picker (Figma type=gradient-stops: 7F56D9 sang 432E73). */
export const DEFAULT_GRADIENT = gradientFrom("#7F56D9")

/** Góc về khoảng 0 đến 359. */
export const wrapAngle = (degrees: number) =>
  ((Math.round(degrees) % 360) + 360) % 360

export const sortStops = <T extends GradientStop>(stops: readonly T[]): T[] =>
  [...stops].sort((a, b) => a.position - b.position)

/** Danh sách điểm màu trong CSS; place đổi vị trí (0 đến 1) thành toạ độ khác phần trăm, ví dụ thanh màu chừa hai đầu. */
export function stopsToCss(
  stops: readonly GradientStop[],
  place: (at: number) => string = (at) => `${Math.round(at * 1000) / 10}%`
) {
  const sorted = sortStops(stops)
  // Gradient CSS cần ít nhất hai điểm: chỉ có một thì lặp lại để vẫn ra màu đó.
  const all = sorted.length === 1 ? [...sorted, ...sorted] : sorted
  return all.map((s) => `${s.color} ${place(s.position / 100)}`).join(", ")
}

/** Gradient thành giá trị cho background hoặc background-image. */
export function gradientToCss({
  type,
  angle,
  center = { x: 50, y: 50 },
  stops,
}: Gradient) {
  const at = `${center.x}% ${center.y}%`
  const list = stopsToCss(stops)
  if (type === "radial") return `radial-gradient(circle at ${at}, ${list})`
  if (type === "conic")
    return `conic-gradient(from ${angle ?? 0}deg at ${at}, ${list})`
  return `linear-gradient(${angle ?? 180}deg, ${list})`
}

/** Màu tại một vị trí, trộn đúng cách trình duyệt trộn (nhân sẵn độ trong) để điểm mới không làm đổi hình gradient. */
export function gradientColorAt(
  stops: readonly GradientStop[],
  position: number
): string {
  const sorted = sortStops(stops)
  const next = sorted.findIndex((s) => s.position >= position)
  if (next <= 0) return sorted.at(next)?.color ?? BLACK
  const [a, b] = [sorted[next - 1]!, sorted[next]!]
  const t = (position - a.position) / (b.position - a.position)
  const parse = (s: GradientStop) => {
    const hsva = hexToHsva(s.color)
    return { rgb: hsvaToRgb(hsva), alpha: hsva.a }
  }
  const [from, to] = [parse(a), parse(b)]
  const alpha = from.alpha + (to.alpha - from.alpha) * t
  const part = (n: number) =>
    Math.round(clamp(n, 0, 255))
      .toString(16)
      .padStart(2, "0")
  const rgb = from.rgb.map((c, i) => {
    const mixed = c * from.alpha * (1 - t) + to.rgb[i]! * to.alpha * t
    return part(alpha ? mixed / alpha : c)
  })
  return normalizeHex(`${rgb.join("")}${part(alpha * 255)}`) ?? BLACK
}

/** Giữa khoảng trống rộng nhất: chỗ đặt điểm mới khi bấm Add. */
export function widestGap(stops: readonly GradientStop[]): number {
  let best = { size: -1, middle: 50 }
  let from = 0
  for (const to of [...sortStops(stops).map((s) => s.position), 100]) {
    const size = to - from
    if (size > best.size) best = { size, middle: Math.round((from + to) / 2) }
    from = to
  }
  return best.middle
}

const CURVE_POINTS = 16

export type ImageFilter = {
  /** Đường cong từng kênh, cho feComponentTransfer type="table". */
  red: string
  green: string
  blue: string
  /** Cho feColorMatrix type="saturate". */
  saturate: number
}

/** Các mức chỉnh ảnh gộp thành một bộ lọc SVG; mọi mức bằng 0 thì null (không cần lọc). */
export function imageFilter(
  adjustments: ImageFill["adjustments"] = {}
): ImageFilter | null {
  const level = (name: ImageAdjustment) =>
    clamp((adjustments[name] ?? 0) / 100, -1, 1)
  if (IMAGE_ADJUSTMENTS.every((name) => level(name) === 0)) return null
  const light = 2 ** level("exposure")
  const contrast = 1 + level("contrast") * 0.8
  const [warm, magenta] = [level("temperature") * 0.2, level("tint") * 0.2]
  const curve = (gain: number) =>
    Array.from({ length: CURVE_POINTS + 1 }, (_, i) => {
      const lit = clamp((i / CURVE_POINTS) * light * gain)
      const x = clamp((lit - 0.5) * contrast + 0.5)
      // Vùng tối và vùng sáng: đẩy phần của nó, hai đầu đen và trắng đứng yên.
      const y =
        x +
        level("shadows") * x * (1 - x) ** 3 +
        level("highlights") * x ** 3 * (1 - x)
      return Number(clamp(y).toFixed(4))
    }).join(" ")
  return {
    red: curve(1 + warm + magenta / 2),
    green: curve(1 - magenta),
    blue: curve(1 - warm + magenta / 2),
    saturate: 1 + level("saturation"),
  }
}

/** Chuỗi url() an toàn cho mọi địa chỉ ảnh, kể cả có dấu nháy. */
export const cssUrl = (src: string) => `url(${JSON.stringify(src)})`

/**
 * Kiểu tô thành giá trị cho background. Với ảnh chỉ có cách đặt ảnh; cần cả xoay và chỉnh màu thì vẽ bằng FillView.
 */
export function fillToCss(fill: Fill): string {
  if (fill.type === "solid") return fill.color
  if (fill.type === "gradient") return gradientToCss(fill.gradient)
  const { src, fit = "fill" } = fill.image
  if (fit === "tile") return `${cssUrl(src)} 0 0 / 25% auto repeat`
  return `${cssUrl(src)} center / ${fit === "fit" ? "contain" : "cover"} no-repeat`
}
