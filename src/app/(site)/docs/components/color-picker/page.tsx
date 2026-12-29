import { ColorPickerDemo, ColorPickerModalDemo, ColorPickerPaletteDemo, ColorPickerPopoverDemo } from "@/components/ColorDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  ColorPickerCompactDemo,
  FillPickerDemo,
  FillPickerPopoverDemo,
  GradientPickerDemo,
  ImageFillPickerDemo,
  SwatchSetsDemo,
} from "@/components/FillDemos"
import { COLOR_PICKER_USAGE, SAMPLE } from "@/lib/color-samples"
import { docMetadata } from "@/lib/page-metadata"
import { COLOR_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"
import { ColorPicker } from "@/registry/healing/ui/color-picker"

export const metadata = docMetadata("/docs/components/color-picker")

const PROPS = [
  ["value, defaultValue, onValueChange", "mã \"#RRGGBB\", có độ trong thì \"#RRGGBBAA\" (chữ hoa)", SAMPLE.brand],
  ["alpha", "thanh độ trong và ô %; variant swatches-sm không có, giá trị luôn 6 số", "true"],
  ["swatches", "hàng màu đã lưu: mã hex hoặc { color, name }; là radio group. Trùng mã thì chỉ hiện một ô", ""],
  ["swatchesTitle", "thay chữ Saved; có nhiều bộ màu thì đặt một Select ở đây", "\"Saved\""],
  ["swatchesAction", "nút cạnh tiêu đề Saved, ví dụ Link Add; ở variant preview nằm cuối hàng ô màu, thường là ColorSwatchAction", ""],
  ["name, disabled", "trong form: gửi mã màu; khoá thì khung mờ, phím Tab bỏ qua, trình đọc màn hình vẫn đọc được màu", ""],
  ["bare", "bỏ khung (đặt trong popover có khung riêng)", "false"],
  ["formats", "định dạng trong ô chọn: hex · rgb · hsl; một định dạng thì không có ô chọn. Giá trị phát ra vẫn là mã hex", "[\"hex\", \"rgb\", \"hsl\"]"],
  ["defaultFormat", "định dạng hiện lúc đầu", "phần tử đầu của formats"],
  ["variant", "default (có vùng màu, Figma solid-color) · minimal (thanh hue, độ trong, ô HEX; rộng 312, Figma minimal-picker) · palette (lưới 17 sắc × 11 bậc, rộng 380, Figma palette-picker) · swatches (màu đã lưu và ô mã, rộng 248, Figma saved-swatches-md) · swatches-sm (ô màu 16, rộng 208, Figma saved-swatches-sm) · preview (ô xem màu lớn có mã, rộng 220, Figma color-swatch) · hue, alpha (một thanh có số, rộng 312, Figma hue-slider, transparency-slider)", "default"],
  ["labels", "tên vùng màu, hue, độ trong, ô HEX, nút hút màu, tiêu đề Saved", "theo LabelsProvider, rồi tiếng Anh"],
] as const

const PROPS_FILL = [
  ["value, defaultValue, onValueChange", "Fill: { type: \"solid\", color } · { type: \"gradient\", gradient } · { type: \"image\", image }. Là dữ liệu thuần, lưu được thành JSON", "một màu"],
  ["types", "các tab, theo thứ tự hiện; giá trị thuộc kiểu không có trong danh sách thì mở tab đầu", "[\"solid\", \"gradient\", \"image\"]"],
  ["solidProps, gradientProps, imageProps", "chuyển cho ColorPicker, GradientPicker, ImageFillPicker bên trong, ví dụ { swatches } hoặc { upload }. Màu đã lưu của solidProps cũng hiện trong bảng chọn màu của từng điểm gradient", ""],
  ["name, disabled", "trong form: gửi Fill dạng JSON; khoá như ColorPicker", ""],
  ["onClose", "có thì góc trên có nút X", ""],
  ["bare", "bỏ khung (đặt trong Drawer hoặc khung riêng)", "false"],
  ["labels", "tên hàng tab, chữ của ba tab, nhãn mặc định của nút mở", "theo LabelsProvider, rồi tiếng Anh"],
] as const

const PROPS_FILL_POPOVER = [
  ["trigger, open, defaultOpen, onOpenChange, disabled, name, align, ref, onBlur", "như ColorPickerPopover; name gửi Fill dạng JSON", ""],
  ["label", "chữ trên nút (button, link), nhãn trên ô (select), phần đầu tên đọc", "\"Fill\""],
  ["valueLabel", "hàm đổi Fill thành chữ hiện trong ô select và tên đọc", "mã màu, \"Gradient\" hoặc \"Image\""],
  ["value, types, solidProps, gradientProps, imageProps, labels", "như FillPicker; bảng luôn có nút X", ""],
] as const

const PROPS_GRADIENT = [
  ["value, defaultValue, onValueChange", "Gradient: { type: \"linear\" · \"radial\" · \"conic\", angle, center: { x, y }, stops: [{ color, position }] }; góc theo CSS (0 là hướng lên), vị trí và tâm từ 0 đến 100", "linear 135°, hai điểm"],
  ["alpha", "ô % độ trong của từng điểm màu", "true"],
  ["swatches", "hàng gradient đã lưu: { gradient, name }", ""],
  ["swatchesAction", "nút cạnh tiêu đề Saved, ví dụ Link Add", ""],
  ["colorSwatches", "màu đã lưu trong bảng chọn màu của từng điểm", ""],
  ["name, disabled", "trong form: gửi Gradient dạng JSON; khoá như ColorPicker", ""],
  ["bare", "bỏ khung", "false"],
  ["labels", "tên các kiểu, tay nắm, ô và nút", "theo LabelsProvider, rồi tiếng Anh"],
] as const

const PROPS_IMAGE = [
  ["value, defaultValue, onValueChange", "ImageFill: { src, fit: \"fill\" · \"fit\" · \"tile\", rotation: 0 · 90 · 180 · 270, adjustments: mỗi mức -100 đến 100 }; chưa có ảnh là null", "null"],
  ["upload", "(file) => Promise<địa chỉ ảnh>: đưa tệp lên máy chủ; báo lỗi thì hiện câu thử lại. Không truyền thì dùng địa chỉ tạm (blob:), mất khi đóng trang nên đừng lưu lại", ""],
  ["accept", "kiểu tệp nhận; tệp thả vào cũng được kiểm", "\"image/*\""],
  ["name, required, disabled", "trong form: gửi ImageFill dạng JSON, chưa có ảnh là chuỗi rỗng; bắt buộc có ảnh; khoá như ColorPicker", ""],
  ["adjustments", "các mức chỉnh, theo thứ tự hiện: exposure · contrast · saturation · temperature · tint · highlights · shadows; mảng rỗng thì không có", "cả bảy"],
  ["bare", "bỏ khung", "false"],
  ["labels", "chữ trên nút, câu báo lỗi, tên các mức", "theo LabelsProvider, rồi tiếng Anh"],
] as const

const PROPS_VIEW = [
  ["fill", "kiểu tô cần vẽ", ""],
  ["alt", "mô tả khi nền là nội dung; bỏ trống thì trình đọc màn hình bỏ qua", ""],
] as const

const PROPS_ROW = [
  ["items", "{ value, color, name }[]: color là giá trị background nên gradient cũng được", ""],
  ["value, onValueChange", "ô đang chọn", ""],
  ["title, action", "tiêu đề và phần bên phải tiêu đề; không có tiêu đề thì truyền label để đặt tên nhóm", ""],
  ["size", "md (20) · sm (16)", "md"],
] as const

const PROPS_ACTION = [
  ["size", "dấu cộng to bằng ô màu đứng cạnh: sm (16) · md (20) · lg (24) · xl (28); vùng bấm tối thiểu 24", "md"],
  ["aria-label", "tên nút", "\"Add color\", theo LabelsProvider"],
  ["…", "mọi prop của button: onClick, disabled", ""],
] as const

const PROPS_LIB = [
  ["fillToCss(fill)", "giá trị cho background; với ảnh chỉ có cách đặt ảnh, cần cả xoay và chỉnh màu thì dùng FillView", ""],
  ["gradientToCss(gradient)", "linear-gradient, radial-gradient hoặc conic-gradient", ""],
  ["gradientFrom(color)", "gradient hai điểm từ một màu", ""],
] as const

const PROPS_POPOVER = [
  ["trigger", "kiểu nút mở (Figma type): swatch-sm (ô 20) · swatch-md (ô 28) · button (nút 36 có chữ) · link (chữ dạng link) · select (ô 36 có nhãn trên). Kiểu hex-input là Color input", "swatch-sm"],
  ["label", "chữ trên nút (button, link), nhãn trên ô (select; trong Field thì dùng nhãn của Field), phần đầu tên đọc", "\"Color\""],
  ["valueLabel", "hàm đổi mã hex thành chữ hiện trong ô select và tên đọc, ví dụ \"Blue\"", "mã hex"],
  ["value, defaultValue, onValueChange", "như ColorPicker", SAMPLE.brand],
  ["open, defaultOpen, onOpenChange", "điều khiển popover", ""],
  ["align", "cạnh canh popover với nút", "end (select: start)"],
  ["name, disabled", "trong form: gửi mã màu; khoá nút mở", ""],
  ["alpha, swatches, swatchesAction, labels, formats, defaultFormat, variant", "chuyển cho ColorPicker bên trong", ""],
  ["ref, onBlur", "ref: nút mở; onBlur: báo khi rời ô, bảng màu đang mở thì chưa rời", ""],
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
└── Saved: ô màu                     ← radio group (ColorSwatchItem)

FillPicker                           ← ba tab, mỗi tab nhớ giá trị riêng
├── Solid: ColorPicker
├── Gradient: GradientPicker
│   ├── khung xem trước               ← kéo để đổi hướng hoặc tâm
│   ├── Linear ▾ · góc · ⇄            ← kiểu, số độ, đảo chiều
│   ├── thanh điểm màu                ← bấm để thêm, kéo để dời
│   ├── Stops: vị trí · mã · % · −
│   └── Saved: gradient đã lưu
└── Image: ImageFillPicker
    ├── khung ảnh                     ← chọn hoặc thả tệp
    ├── Fill ▾ · Reset · xoay
    └── bảy mức chỉnh

FillView                             ← vẽ giá trị của FillPicker làm nền`

const COMPARE: readonly ComparisonItem[] = [
  ["color-picker", "chọn màu tự do (vùng màu, hue, độ trong, mã), gradient hoặc ảnh nền, trong popover hoặc panel."],
  ["input-group", "Color input: ô trong form có ô màu và mã hex, bấm ô màu mở Color picker."],
  ["radio-group", "chọn một trong vài màu cố định ngay trên form."],
  ["image-upload", "đưa ảnh lên làm nội dung (ảnh đại diện, ảnh sản phẩm), không chỉnh màu hay cách đặt."],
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
          Nền có thể là gradient hoặc ảnh thì dùng Fill picker: ba tab Solid, Gradient, Image.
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
          <li>Gradient: mỗi điểm màu trên thanh là slider &quot;Stop 1&quot; (← → 1%, Shift 10%, Home End, Delete để xoá); hướng là slider theo độ (Shift 15°), tâm đi bằng bốn mũi tên. Kéo chỉ là cách thêm: ô góc, ô vị trí, nút Add và nút trừ làm cùng việc (WCAG 2.5.7).</li>
          <li>Đổi vị trí làm đổi thứ tự điểm màu thì danh sách chỉ xếp lại khi focus đã rời đi, để không mất chỗ đang gõ. Xoá xong focus sang điểm kế bên.</li>
          <li>Ảnh: nút chọn tệp làm cùng việc với kéo thả; lỗi báo ở vùng role=&quot;alert&quot;; mức chỉnh là slider -100 đến 100, phím mũi tên từng 1.</li>
          <li>FillView là nền trang trí nên trình đọc màn hình bỏ qua; ảnh có nội dung thì truyền alt. Đặt chữ lên nền thì tự kiểm độ tương phản.</li>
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
          <Section level={3} id="fill" title="Màu, gradient hoặc ảnh" note="FillPicker (Figma Color picker có tab): mỗi tab nhớ giá trị riêng, mở tab Gradient lần đầu thì bắt đầu từ màu đang chọn. Phần bìa bên cạnh vẽ bằng FillView.">
            <FillPickerDemo />
          </Section>
          <Section level={3} id="fill-dropdown" title="Dropdown có tab" note="FillPickerPopover: cùng các kiểu nút mở với ColorPickerPopover, bảng có nút X ở góc như Figma.">
            <FillPickerPopoverDemo />
          </Section>
          <Section level={3} id="gradient" title="Gradient" note="GradientPicker (Figma type=gradient-stops): kéo tay nắm để đổi hướng, bấm chỗ trống trên thanh để thêm điểm màu, bấm chấm màu để đổi màu. Kiểu Linear, Radial, Angular.">
            <GradientPickerDemo />
          </Section>
          <Section level={3} id="image" title="Ảnh" note="ImageFillPicker (Figma type=image-upload): chọn hoặc thả tệp, cách đặt ảnh, xoay 90 độ, bảy mức chỉnh. Chỉnh lúc hiện nên tệp gốc giữ nguyên.">
            <ImageFillPickerDemo />
          </Section>
          <Section level={3} id="compact" title="Kiểu nhỏ" note="Cho thanh công cụ và popover hẹp (Figma type=saved-swatches-md, saved-swatches-sm, color-swatch, hue-slider, transparency-slider).">
            <ColorPickerCompactDemo />
          </Section>
          <Section level={3} id="swatch-sets" title="Bộ màu chủ đề" note="Ghép từ ColorSwatchRow và Link trong một khung (Figma type=brand-swatches, gray-swatches): rộng 276, đệm 16, chín ô một hàng.">
            <SwatchSetsDemo />
          </Section>
        </>
      }
      api={[
        { name: "ColorPicker", rows: PROPS },
        { name: "ColorPickerPopover", rows: PROPS_POPOVER },
        { name: "ColorPickerModal", rows: PROPS_MODAL },
        { name: "FillPicker", rows: PROPS_FILL },
        { name: "FillPickerPopover", rows: PROPS_FILL_POPOVER },
        { name: "GradientPicker", rows: PROPS_GRADIENT },
        { name: "ImageFillPicker", rows: PROPS_IMAGE },
        { name: "FillView", rows: PROPS_VIEW },
        { name: "ColorSwatchRow", rows: PROPS_ROW },
        { name: "ColorSwatchAction", rows: PROPS_ACTION },
        { name: "lib/fill", rows: PROPS_LIB },
      ]}
      shadcnMap={COLOR_PICKER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn chưa có Color picker. Tự dựng, không thêm thư viện (react-colorful): kéo bằng Pointer Events, tính màu HSV.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Set Figma có 13 type; trong code là ColorPicker (một màu, 8 kiểu), GradientPicker, ImageFillPicker, và FillPicker khi có hàng tab. brand-swatches, gray-swatches không phải kiểu riêng: ghép từ ColorSwatchRow, bên phải tiêu đề ghi tên màu đang chọn thay cho nguồn màu.</li>
          <li>Gradient: quá bốn điểm màu thì danh sách cuộn. Kiểu Angular trong CSS là conic.</li>
          <li>Ảnh: image-upload và image-selected là cùng một ImageFillPicker, trước và sau khi có ảnh. Nút Reset chỉ hiện khi đã chỉnh màu.</li>
          <li>Ô định dạng của .Color inputs là thẻ select gốc (không phải Select của Healing): chạy gọn trong popover của Color input, trên điện thoại mở bảng chọn của hệ điều hành.</li>
          <li>Color picker dropdown có hàng tab là FillPickerPopover, có nút X như Figma. ColorPickerPopover chỉ chọn một màu nên không có tab và nút X (đặt vào sẽ đè vùng màu): đóng bằng Esc, bấm ra ngoài hoặc bấm lại nút mở. Kiểu hex-input dùng Color input.</li>
          <li>Color picker modal: thêm nút Close chỉ hiện khi đi tới bằng bàn phím (Figma không có nút đóng).</li>
          <li>Nút hút màu chỉ hiện khi trình duyệt có EyeDropper (Chrome, Edge); Figma luôn hiện.</li>
        </>
      }
    />
  )
}
