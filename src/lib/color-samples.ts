// Màu mẫu cho trang docs Color picker, Color input (luật A7: mã hex không đặt trong .tsx).
export const SAVED_COLORS = [
  { color: "#16A34A", name: "Green" },
  { color: "#2563EB", name: "Blue" },
  { color: "#4F46E5", name: "Indigo" },
  { color: "#9333EA", name: "Purple" },
  { color: "#C026D3", name: "Fuchsia" },
  { color: "#DB2777", name: "Pink" },
  { color: "#DC2626", name: "Red" },
  { color: "#EA580C", name: "Orange" },
]

// Trang duyệt /review/color-picker: màu theo khung Figma solid-color (ô thứ hai Figma trùng ô chọn nên đổi sang màu gần).
export const REVIEW_PICKER = {
  value: "#155DFC",
  swatches: ["#00A63E", "#2B7FFF", "#4F39F6", "#9810FA", "#C800DE", "#E60076", "#E7000B", "#F54900", "#155DFC"],
}

export const SAMPLE = {
  brand: "#2970FF",
  green: "#16A34A",
  blue: "#2563EB",
  indigo: "#4F39F6",
}

export const COLOR_PICKER_USAGE = `import { ColorPicker } from "@/components/ui/color-picker"

<ColorPicker value={color} onValueChange={setColor} swatches={["#16A34A", "#2563EB"]} />`
