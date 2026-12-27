import { plainDigits } from "@/registry/healing/lib/digits"

// Hàm màu dùng chung cho Color picker và Color input.
// Mã hex nằm riêng ở đây vì là dữ liệu màu người dùng chọn; giao diện luôn dùng token.

export type Hsva = { h: number; s: number; v: number; a: number }

/** Màu mặc định của Color picker, Color input (Figma value). */
export const DEFAULT_COLOR = "#2970FF"
export const BLACK = "#000000"
/** Nền vùng màu: trắng sang trong suốt (ngang), đen sang trong suốt (dọc), đặt trên màu hue. */
export const AREA_GRADIENT = "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)"
/** Thanh hue 0 đến 360°, chừa mỗi đầu 10 px (nửa tay nắm) để màu dưới tay nắm đúng bằng giá trị. */
export const HUE_GRADIENT = "linear-gradient(to right, #f00 10px, #ff0, #0f0, #0ff, #00f, #f0f, #f00 calc(100% - 10px))"

export const clamp = (n: number, min = 0, max = 1) => Math.min(Math.max(n, min), max)

/** Chuẩn hoá mã màu 3, 4, 6 hoặc 8 số (có hoặc không #) thành chữ hoa có #; sai thì null. */
export function normalizeHex(input: string): string | null {
  let hex = plainDigits(input).trim().replace(/^#/, "")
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

/** Chữ đen hay trắng dễ đọc hơn trên một màu (độ sáng tương đối của WCAG); màu trong suốt tính như đặt trên nền trắng. */
export function inkOn(hex: string): "black" | "white" {
  const color = hexToHsva(hex)
  const [r, g, b] = hsvaToRgb(color).map((c) => {
    const x = (c * color.a) / 255 + 1 - color.a
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "black" : "white"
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

/** Bảng màu của Color picker variant palette (Figma type palette-picker, đọc từ 0. Primitives): 17 sắc × 11 bậc. */
export const PALETTE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
export const PALETTE: readonly { name: string; colors: readonly string[] }[] = [
  { name: "Lime", colors: "#F7FEE7 #ECFCCA #D8F999 #BBF451 #9AE600 #7CCF00 #5EA500 #497D00 #3C6300 #35530E #192E03".split(" ") },
  { name: "Green", colors: "#F0FDF4 #DCFCE7 #B9F8CF #7BF1A8 #05DF72 #00C950 #00A63E #008236 #016630 #0D542B #032E15".split(" ") },
  { name: "Emerald", colors: "#ECFDF5 #D0FAE5 #A4F4CF #5EE9B5 #00D492 #00BC7D #009966 #007A55 #006045 #004F3B #002C22".split(" ") },
  { name: "Teal", colors: "#F0FDFA #CBFBF1 #96F7E4 #46ECD5 #00D5BE #00BBA7 #009689 #00786F #005F5A #0B4F4A #022F2E".split(" ") },
  { name: "Cyan", colors: "#ECFEFF #CEFAFE #A2F4FD #53EAFD #00D3F2 #00B8DB #0092B8 #007595 #005F78 #104E64 #053345".split(" ") },
  { name: "Sky", colors: "#F0F9FF #DFF2FE #B8E6FE #74D4FF #00BCFF #00A6F4 #0084D1 #0069A8 #00598A #024A70 #052F4A".split(" ") },
  { name: "Blue", colors: "#EFF6FF #DBEAFE #BEDBFF #8EC5FF #51A2FF #2B7FFF #155DFC #1447E6 #193CB8 #1C398E #162456".split(" ") },
  { name: "Indigo", colors: "#EEF2FF #E0E7FF #C6D2FF #A3B3FF #7C86FF #615FFF #4F39F6 #432DD7 #372AAC #312C85 #1E1A4D".split(" ") },
  { name: "Violet", colors: "#F5F3FF #EDE9FE #DDD6FF #C4B4FF #A684FF #8E51FF #7F22FE #7008E7 #5D0EC0 #4D179A #2F0D68".split(" ") },
  { name: "Purple", colors: "#FAF5FF #F3E8FF #E9D4FF #DAB2FF #C27AFF #AD46FF #9810FA #8200DB #6E11B0 #59168B #3C0366".split(" ") },
  { name: "Fuchsia", colors: "#FDF4FF #FAE8FF #F6CFFF #F4A8FF #ED6AFF #E12AFB #C800DE #A800B7 #8A0194 #721378 #4B004F".split(" ") },
  { name: "Pink", colors: "#FDF2F8 #FCE7F3 #FCCEE8 #FDA5D5 #FB64B6 #F6339A #E60076 #C6005C #A3004C #861043 #510424".split(" ") },
  { name: "Rose", colors: "#FFF1F2 #FFE4E6 #FFCCD3 #FFA1AD #FF637E #FF2056 #EC003F #C70036 #A50036 #8B0836 #4D0218".split(" ") },
  { name: "Red", colors: "#FEF2F2 #FFE2E2 #FFC9C9 #FFA2A2 #FF6467 #FB2C36 #E7000B #C10007 #9F0712 #82181A #460809".split(" ") },
  { name: "Orange", colors: "#FFF7ED #FFEDD4 #FFD6A7 #FFB86A #FF8904 #FF6900 #F54900 #CA3500 #9F2D00 #7E2A0C #441306".split(" ") },
  { name: "Amber", colors: "#FFFBEB #FEF3C6 #FEE685 #FFD230 #FFB900 #FE9A00 #E17100 #BB4D00 #973C00 #7B3306 #461901".split(" ") },
  { name: "Yellow", colors: "#FEFCE8 #FEF9C2 #FFF085 #FFDF20 #FDC700 #F0B100 #D08700 #A65F00 #894B00 #733E0A #432004".split(" ") },
]
