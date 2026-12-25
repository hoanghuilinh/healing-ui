import { PALETTE } from "@/registry/healing/lib/color"
import type { Gradient } from "@/registry/healing/lib/fill"
import type { SavedGradient } from "@/registry/healing/ui/gradient-picker"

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
  swatches: [
    "#00A63E",
    "#2B7FFF",
    "#4F39F6",
    "#9810FA",
    "#C800DE",
    "#E60076",
    "#E7000B",
    "#F54900",
    "#155DFC",
  ],
}

export const SAMPLE = {
  brand: "#2970FF",
  green: "#16A34A",
  blue: "#2563EB",
  indigo: "#4F39F6",
}

/** Hàng màu của các kiểu nhỏ: tám sắc xám rồi tám màu (Figma type=saved-swatches-md). */
export const TEXT_COLORS = [
  { color: "#171717", name: "Neutral 900" },
  { color: "#262626", name: "Neutral 800" },
  { color: "#404040", name: "Neutral 700" },
  { color: "#525252", name: "Neutral 600" },
  { color: "#737373", name: "Neutral 500" },
  { color: "#A3A3A3", name: "Neutral 400" },
  { color: "#D4D4D4", name: "Neutral 300" },
  { color: "#FFFFFF", name: "White" },
  { color: "#00A63E", name: "Green" },
  { color: "#155DFC", name: "Blue" },
  { color: "#4F39F6", name: "Indigo" },
  { color: "#9810FA", name: "Purple" },
  { color: "#C800DE", name: "Fuchsia" },
  { color: "#E60076", name: "Pink" },
  { color: "#E7000B", name: "Red" },
  { color: "#F54900", name: "Orange" },
]

/** Bộ màu chủ đạo và bộ tông xám (Figma type=brand-swatches, gray-swatches). */
export const BRAND_COLORS = PALETTE.map(({ name, colors }) => ({
  name,
  color: colors[6]!,
}))
export const GRAY_COLORS = [
  { color: "#45556C", name: "Slate" },
  { color: "#4A5565", name: "Gray" },
  { color: "#525252", name: "Neutral" },
  { color: "#52525C", name: "Zinc" },
  { color: "#57534D", name: "Stone" },
  { color: "#5B4F4B", name: "Taupe" },
  { color: "#594C5B", name: "Mauve" },
  { color: "#4B585B", name: "Mist" },
  { color: "#5B5B4B", name: "Olive" },
]

/** Gradient đã lưu (Figma type=gradient-stops, hàng Saved). */
export const SAVED_GRADIENTS: SavedGradient[] = (
  [
    ["Bình minh", "#A5C0EE", "#FBC5EC"],
    ["Oải hương", "#FBC2EB", "#A18CD1"],
    ["Kẹo bông", "#FFD1FF", "#FAD0C4"],
    ["Hồng đào", "#FAD0C4", "#FF9A9E"],
    ["Hoa giấy", "#FECFEF", "#FF989C"],
    ["Sen hồng", "#FF9DE4", "#FFEAF6"],
    ["Sương sớm", "#E6DEE9", "#FDCAF1"],
    ["Mây chiều", "#A6C0FE", "#FFEAF6"],
    ["Hoàng hôn", "#CFC7F8", "#EBBBA7"],
  ] as const
).map(([name, from, to]) => ({
  name,
  gradient: {
    type: "linear",
    angle: 180,
    stops: [
      { color: from, position: 0 },
      { color: to, position: 100 },
    ],
  },
}))

// Trang /review/fill-picker: cố ý chưa xếp theo vị trí, một mã viết thường.
export const REVIEW_GRADIENT: Gradient = {
  type: "radial",
  center: { x: 20, y: 30 },
  stops: [
    { color: "#DC2626", position: 100 },
    { color: "#16a34a", position: 0 },
    { color: "#2563EB", position: 40 },
  ],
}

export const COLOR_PICKER_USAGE = `import { ColorPicker } from "@/components/ui/color-picker"

<ColorPicker value={color} onValueChange={setColor} swatches={["#16A34A", "#2563EB"]} />

// Nền là một màu, gradient hoặc ảnh: Fill picker để chọn, FillView để vẽ.
import { FillPickerPopover } from "@/components/ui/fill-picker"
import { FillView } from "@/components/ui/fill-view"

<FillPickerPopover trigger="button" label="Nền" value={fill} onValueChange={setFill}
  imageProps={{ upload: (file) => saveToStorage(file) }} />
<div className="relative">
  <FillView fill={fill} className="absolute inset-0" />
  <div className="relative">Nội dung</div>
</div>`
