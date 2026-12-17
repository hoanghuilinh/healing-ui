import type { Metadata } from "next"

import { ColorPickerDemo } from "@/components/ColorDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { COLOR_PICKER_USAGE, SAMPLE } from "@/lib/color-samples"
import { COLOR_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"
import { ColorPicker } from "@/registry/healing/ui/color-picker"

export const metadata: Metadata = { title: "Color picker" }

const PROPS = [
  ["value, defaultValue, onValueChange", "mã \"#RRGGBB\", có độ trong thì \"#RRGGBBAA\" (chữ hoa)", SAMPLE.brand],
  ["alpha", "thanh độ trong và ô %", "true"],
  ["swatches", "hàng màu đã lưu: mã hex hoặc { color, name }; là radio group", ""],
  ["swatchesAction", "nút cạnh tiêu đề Saved, ví dụ Link Add", ""],
  ["bare", "bỏ khung (đặt trong popover có khung riêng)", "false"],
  ["formats", "định dạng trong ô chọn: hex · rgb · hsl; một định dạng thì không có ô chọn. Giá trị phát ra vẫn là mã hex", "[\"hex\", \"rgb\", \"hsl\"]"],
  ["defaultFormat", "định dạng hiện lúc đầu", "phần tử đầu của formats"],
  ["labels", "tên vùng màu, hue, độ trong, ô HEX, nút hút màu, tiêu đề Saved", "tiếng Anh"],
] as const

const CODE = COLOR_PICKER_USAGE

const COMPOSITION = `ColorPicker
├── vùng màu (bão hoà × độ sáng)   ← slider 2 chiều
├── nút hút màu · thanh hue · thanh độ trong
├── HEX · %                          ← ô nhập
└── Saved: ô màu                     ← radio group (ColorSwatch)`

const COMPARE: readonly ComparisonItem[] = [
  ["color-picker", "chọn màu tự do (vùng màu, hue, độ trong, mã) trong popover hoặc panel."],
  ["input-group", "Color input: ô trong form có ô màu và mã hex, bấm ô màu mở Color picker."],
  ["radio-group", "chọn một trong vài màu cố định ngay trên form."],
]

export default function ColorPickerPage() {
  return (
    <ComponentDoc
      slug="color-picker"
      status="Aligned"
      figmaNodeId="12423:52680"
      description={
        <p>
          Bảng chọn màu: vùng màu kéo để chọn bão hoà và độ sáng, thanh hue, thanh độ trong, ô mã HEX, nút hút màu trên màn hình
          (trình duyệt hỗ trợ) và hàng màu đã lưu. Thường đặt trong popover của Color input (mục Color input ở trang Input group).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Vùng màu là slider có aria-valuetext &quot;Saturation 60%, Brightness 80%&quot;: ← → đổi bão hoà, ↑ ↓ đổi độ sáng, giữ Shift bước 10%.</li>
          <li>Thanh hue (0 đến 360°) và độ trong (0 đến 100%) là slider: mũi tên, Page Up Down, Home End.</li>
          <li>Mã màu gõ được ở ô HEX (Enter hoặc rời ô để áp dụng), nên không bắt buộc kéo.</li>
          <li>Ô màu đã lưu là radio có tên (&quot;Blue {SAMPLE.blue}&quot;), không chỉ dựa vào màu; ô đang chọn có vòng brand.</li>
        </>
      }
      comparison={<ComparisonList current="color-picker" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="solid" title="Đầy đủ" note="Figma type=solid-color: rộng 320, đệm 20, các phần cách 16, bo 16; vùng màu vuông bo 8; thanh cao 12; tay nắm 20.">
            <ColorPickerDemo />
          </Section>
          <Section level={3} id="no-alpha" title="Không độ trong" note="alpha false: bỏ thanh và ô %, giá trị luôn 6 số.">
            <ColorPicker alpha={false} defaultValue={SAMPLE.green} />
          </Section>
        </>
      }
      api={[{ name: "ColorPicker", rows: PROPS }]}
      shadcnMap={COLOR_PICKER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn chưa có Color picker. Tự dựng, không thêm thư viện (react-colorful): kéo bằng Pointer Events, tính màu HSV.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Mới làm type solid-color (không tab). Chưa làm palette-picker, gradient-stops, image-upload, các kiểu chỉ hàng ô màu hay một thanh.</li>
          <li>Ô định dạng của .Color inputs là thẻ select gốc (không phải Select của Healing): chạy gọn trong popover của Color input, trên điện thoại mở bảng chọn của hệ điều hành.</li>
          <li>Nút hút màu chỉ hiện khi trình duyệt có EyeDropper (Chrome, Edge); Figma luôn hiện.</li>
        </>
      }
    />
  )
}
