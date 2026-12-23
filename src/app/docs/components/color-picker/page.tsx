import type { Metadata } from "next"

import { ColorPickerDemo, ColorPickerModalDemo, ColorPickerPaletteDemo, ColorPickerPopoverDemo } from "@/components/ColorDemos"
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
  ["variant", "default (có vùng màu, Figma solid-color) · minimal (thanh hue, độ trong, ô HEX; rộng 312, Figma minimal-picker) · palette (lưới 17 sắc × 11 bậc, rộng 380, Figma palette-picker)", "default"],
  ["labels", "tên vùng màu, hue, độ trong, ô HEX, nút hút màu, tiêu đề Saved", "theo LabelsProvider, rồi tiếng Anh"],
] as const

const PROPS_POPOVER = [
  ["trigger", "kiểu nút mở (Figma type): swatch-sm (ô 20) · swatch-md (ô 28) · button (nút 36 có chữ) · link (chữ dạng link) · select (ô 36 có nhãn trên). Kiểu hex-input là Color input", "swatch-sm"],
  ["label", "chữ trên nút (button, link), nhãn trên ô (select), phần đầu tên đọc", "\"Color\""],
  ["valueLabel", "hàm đổi mã hex thành chữ hiện trong ô select và tên đọc, ví dụ \"Blue\"", "mã hex"],
  ["value, defaultValue, onValueChange", "như ColorPicker", SAMPLE.brand],
  ["open, defaultOpen, onOpenChange", "điều khiển popover", ""],
  ["align", "cạnh canh popover với nút", "end (select: start)"],
  ["disabled", "khoá nút mở", "false"],
  ["alpha, swatches, swatchesAction, labels, formats, defaultFormat, variant", "chuyển cho ColorPicker bên trong", ""],
  ["ref", "nút mở", ""],
] as const

const PROPS_MODAL = [
  ["trigger", "phần tử nút mở, ví dụ Button; bỏ trống thì điều khiển bằng open", ""],
  ["title", "tên hộp thoại cho trình đọc màn hình", "\"Choose a color\""],
  ["closeLabel", "chữ nút đóng, chỉ hiện khi đi tới bằng bàn phím", "\"Close\""],
  ["open, defaultOpen, onOpenChange", "điều khiển hộp thoại", ""],
  ["variant", "như ColorPicker", "palette"],
  ["các prop khác của ColorPicker", "chuyển cho ColorPicker bên trong", ""],
] as const

const CODE = COLOR_PICKER_USAGE

const COMPOSITION = `ColorPicker
├── vùng màu (bão hoà × độ sáng)   ← slider 2 chiều
├── nút hút màu · thanh hue · thanh độ trong
├── Hex ▾ · ● mã · %                 ← ô nhập (ô chọn định dạng tách riêng)
└── Saved: ô màu                     ← radio group (ColorSwatchItem)`

const COMPARE: readonly ComparisonItem[] = [
  ["color-picker", "chọn màu tự do (vùng màu, hue, độ trong, mã) trong popover hoặc panel."],
  ["input-group", "Color input: ô trong form có ô màu và mã hex, bấm ô màu mở Color picker."],
  ["radio-group", "chọn một trong vài màu cố định ngay trên form."],
]

export default function ColorPickerPage() {
  return (
    <ComponentDoc
      slug="color-picker"
      status="Stable"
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
          <li>Bảng màu (palette) là grid một điểm Tab: mũi tên đi từng ô, Home End đầu cuối hàng, Page Up Down đầu cuối cột; ô có tên &quot;Blue 600&quot; kèm mã.</li>
          <li>Ô bảng màu rộng 20 (WCAG 2.5.8 cần 24): đạt nhờ ngoại lệ Equivalent, vì ô mã màu ngay dưới chọn được mọi màu.</li>
          <li>Mã màu gõ được ở ô HEX (Enter hoặc rời ô để áp dụng), nên không bắt buộc kéo.</li>
          <li>Ô màu đã lưu là radio có tên (&quot;Blue {SAMPLE.blue}&quot;), không chỉ dựa vào màu; ô đang chọn có vòng fg-primary (Figma Color swatch selected).</li>
        </>
      }
      comparison={<ComparisonList current="color-picker" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="solid" title="Đầy đủ" note="Figma type=solid-color: rộng 320, đệm 20, các phần cách 16, bo 16; vùng màu vuông bo 8; thanh cao 12; tay nắm 20.">
            <ColorPickerDemo />
          </Section>
          <Section level={3} id="dropdown" title="Dropdown" note="ColorPickerPopover (Figma Color picker dropdown): nút mở rồi bảng thả xuống, cách nút 8, mép phải thẳng mép phải nút. Ô màu 20, 28; nút 36 như Button secondary sm; link chữ Semibold text-tertiary; select như Select sm có nhãn. Nút mở có vòng fg-primary khi đang mở (ô màu) hoặc viền brand (select).">
            <ColorPickerPopoverDemo />
          </Section>
          <Section level={3} id="no-alpha" title="Không độ trong" note="alpha false: bỏ thanh và ô %, giá trị luôn 6 số.">
            <ColorPicker alpha={false} defaultValue={SAMPLE.green} />
          </Section>
          <Section level={3} id="palette" title="Bảng màu" note="variant palette (Figma type=palette-picker): 17 sắc × 11 bậc của hệ thống, rộng 380.">
            <ColorPickerPaletteDemo />
          </Section>
          <Section level={3} id="modal" title="Hộp thoại" note="ColorPickerModal (Figma Color picker modal).">
            <ColorPickerModalDemo />
          </Section>
          <Section level={3} id="minimal" title="Minimal" note="variant minimal (Figma type=minimal-picker): rộng 312, đệm 16; không có vùng màu và ô chọn định dạng; ô HEX có chấm màu đang chọn. Cho popover nhỏ, thanh công cụ.">
            <ColorPicker variant="minimal" defaultValue={SAMPLE.green} aria-label="Màu chữ" />
          </Section>
        </>
      }
      api={[{ name: "ColorPicker", rows: PROPS }, { name: "ColorPickerPopover", rows: PROPS_POPOVER }, { name: "ColorPickerModal", rows: PROPS_MODAL }]}
      shadcnMap={COLOR_PICKER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn chưa có Color picker. Tự dựng, không thêm thư viện (react-colorful): kéo bằng Pointer Events, tính màu HSV.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Đã làm type solid-color (không tab), minimal-picker, palette-picker. Chưa làm gradient-stops, image-upload, các kiểu chỉ hàng ô màu hay một thanh.</li>
          <li>Ô định dạng của .Color inputs là thẻ select gốc (không phải Select của Healing): chạy gọn trong popover của Color input, trên điện thoại mở bảng chọn của hệ điều hành.</li>
          <li>Color picker dropdown: không có nút X ở góc bảng (Figma đặt trên hàng tab Solid, Gradient, Image mà code chưa có tab, đặt vào sẽ đè vùng màu); đóng bằng Esc, bấm ra ngoài hoặc bấm lại nút mở. Kiểu hex-input dùng Color input.</li>
          <li>Color picker modal: thêm nút Close chỉ hiện khi đi tới bằng bàn phím (Figma không có nút đóng).</li>
          <li>Nút hút màu chỉ hiện khi trình duyệt có EyeDropper (Chrome, Edge); Figma luôn hiện.</li>
        </>
      }
    />
  )
}
