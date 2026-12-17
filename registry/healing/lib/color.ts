// Hàm màu dùng chung cho Color picker và Color input (Claude tự duyệt theo A13, 17/12/2026).
// Mã hex nằm ở file .ts này: luật A7 cấm mã hex trong .tsx (giao diện phải dùng token); đây là dữ liệu màu người dùng chọn.

export type Hsva = { h: number; s: number; v: number; a: number }

/** Màu mặc định của Color picker, Color input (Figma value). */
export const DEFAULT_COLOR = "#2970FF"
export const BLACK = "#000000"
/** Nền vùng màu: trắng sang trong suốt (ngang), đen sang trong suốt (dọc), đặt trên màu hue. */
export const AREA_GRADIENT = "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)"
/** Thanh hue 0 đến 360°. */
export const HUE_GRADIENT = "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"


export const clamp = (n: number, min = 0, max = 1) => Math.min(Math.max(n, min), max)

/** Chuẩn hoá mã màu 3, 4, 6 hoặc 8 số (có hoặc không #) thành chữ hoa có #; sai thì null. */
export function normalizeHex(input: string): string | null {
  let hex = input.trim().replace(/^#/, "")
  if (/^[0-9a-f]{3,4}$/i.test(hex)) hex = hex.split("").map((c) => c + c).join("")
  if (!/^([0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) return null
  hex = hex.toUpperCase()
  if (hex.length === 8 && hex.endsWith("FF")) hex = hex.slice(0, 6)
  return `#${hex}`
}

export function hexToHsva(hex: string): Hsva {
  const n = normalizeHex(hex) ?? "#000000"
  const r = parseInt(n.slice(1, 3), 16) / 255
  const g = parseInt(n.slice(3, 5), 16) / 255
  const b = parseInt(n.slice(5, 7), 16) / 255
  const a = n.length === 9 ? parseInt(n.slice(7, 9), 16) / 255 : 1
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max ? d / max : 0, v: max, a }
}

export function hsvaToHex({ h, s, v, a }: Hsva, withAlpha = true): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  const to = (x: number) => Math.round(clamp(x) * 255).toString(16).padStart(2, "0")
  const alpha = withAlpha && a < 1 ? to(a) : ""
  return `#${to(f(5))}${to(f(3))}${to(f(1))}${alpha}`.toUpperCase()
}

export type ColorFormat = "hex" | "rgb" | "hsl"

/** Kênh R, G, B (0 đến 255) của màu. */
export function hsvaToRgb(c: Hsva): [number, number, number] {
  const hex = hsvaToHex({ ...c, a: 1 }, false)
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]
}

export function rgbToHsva([r, g, b]: [number, number, number], a = 1): Hsva {
  const to = (x: number) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, "0")
  return { ...hexToHsva(`#${to(r)}${to(g)}${to(b)}`), a }
}

/** H (độ), S, L (phần trăm) làm tròn. */
export function hsvaToHsl({ h, s, v }: Hsva): [number, number, number] {
  const l = v * (1 - s / 2)
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l)
  return [Math.round(h) % 360, Math.round(sl * 100), Math.round(l * 100)]
}

export function hslToHsva([h, s, l]: [number, number, number], a = 1): Hsva {
  const sl = clamp(s / 100)
  const ll = clamp(l / 100)
  const v = ll + sl * Math.min(ll, 1 - ll)
  return { h: clamp(h, 0, 360) % 360, s: v === 0 ? 0 : 2 * (1 - ll / v), v, a }
}
