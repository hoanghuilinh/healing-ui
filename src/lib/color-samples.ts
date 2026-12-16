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

export const SAMPLE = {
  brand: "#2970FF",
  green: "#16A34A",
  blue: "#2563EB",
}

export const COLOR_PICKER_USAGE = `import { ColorPicker } from "@/components/ui/color-picker"

<ColorPicker value={color} onValueChange={setColor} swatches={["#16A34A", "#2563EB"]} />`
