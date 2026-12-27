import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SLIDER_FIELD_SHADCN_MAP } from "@/lib/shadcn-map"
import { SliderField } from "@/registry/healing/ui/slider-field"

export const metadata = docMetadata("/docs/components/slider-field")

const PERCENT = { style: "unit", unit: "percent" } as const

const PROPS = [
  ["label", "tên trường, hiện bên trái; cũng là tên đọc của thanh trượt (bắt buộc)", ""],
  ["value, defaultValue, onValueChange", "giá trị (số), có hoặc không điều khiển", "min"],
  ["min, max, step", "thang và bước; số gõ vào được làm tròn theo bước và giới hạn trong thang. max không lớn hơn min thì ô khoá", "0, 100, 1"],
  ["size", "xs 32 · sm 36 · md 40 · lg 44 (cao như Input cùng size)", "xs"],
  ["tone", "neutral (thanh tô bg-tertiary) · brand (bg-brand-primary)", "neutral"],
  ["format, locale", "định dạng số bên phải và chữ đọc (Intl.NumberFormat)", "locale theo LabelsProvider, rồi en-US"],
  ["disabled", "mờ 50%, không kéo, không gõ", "false"],
] as const

const CODE = `import { SliderField } from "@/components/ui/slider-field"

<SliderField
  label="Độ mờ"
  defaultValue={60}
  format={{ style: "unit", unit: "percent" }}
/>
<SliderField label="Bo góc" defaultValue={8} max={32} tone="brand" size="sm" />`

const COMPOSITION = `SliderField (Base UI Slider)
├── thanh tô theo giá trị (Indicator) + núm ẩn (role="slider", nhận phím)
├── nhãn (label) bên trái
└── số bên phải, bấm vào hoặc Enter: ô gõ số (textbox)`

const COMPARE: readonly ComparisonItem[] = [
  ["slider-field", "chỉnh một số trong khung gọn (bảng thuộc tính, panel cài đặt): kéo cả ô hoặc gõ số."],
  ["slider", "thanh trượt có núm, chọn một giá trị hoặc một khoảng; cần thấy rõ vị trí trên dải."],
  ["number-input", "nhập số chính xác bằng bàn phím, có nút tăng giảm; không có thanh tô."],
]

export default function SliderFieldPage() {
  return (
    <ComponentDoc
      slug="slider-field"
      status="Stable"
      figmaNodeId="18752-600"
      description={
        <p>
          Ô nhập số dạng thanh trượt: phần tô bên trong cho thấy giá trị trên thang, nhãn ở trái, số ở phải. Kéo ngang trên
          cả ô để đổi nhanh, hoặc bấm vào con số (Enter khi đang focus) để gõ số chính xác.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Núm ẩn của Base UI Slider là role=&quot;slider&quot; có aria-valuenow, min, max; tên lấy từ nhãn (aria-labelledby).</li>
          <li>Phím: ← → ↑ ↓ đổi một bước, Shift kèm mũi tên hoặc Page Up, Page Down đổi 10 bước, Home, End; Enter mở ô gõ số, Enter lưu, Esc huỷ.</li>
          <li>Ô gõ số là textbox cùng tên nhãn, inputMode decimal để bàn phím điện thoại hiện số.</li>
        </>
      }
      comparison={<ComparisonList current="slider-field" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="tone" title="Tone" note="neutral: thanh tô bg-tertiary (hover bg-tertiary_hover, kéo bg-tertiary_pressed). brand: bg-brand-primary (hover bg-brand-secondary, kéo bg-brand-primary_pressed).">
            <div className="flex max-w-80 flex-col gap-xl">
              <SliderField label="Độ mờ" defaultValue={60} format={PERCENT} />
              <SliderField label="Độ mờ" defaultValue={60} format={PERCENT} tone="brand" />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="xs 32 (đệm ngang 8, Text sm), sm 36 (đệm 12, Text sm), md 40 và lg 44 (đệm 12, Text md).">
            <div className="flex max-w-80 flex-col gap-xl">
              <SliderField label="Label" defaultValue={60} format={PERCENT} size="xs" />
              <SliderField label="Label" defaultValue={60} format={PERCENT} size="sm" />
              <SliderField label="Label" defaultValue={60} format={PERCENT} size="md" />
              <SliderField label="Label" defaultValue={60} format={PERCENT} size="lg" />
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="Mờ 50% như Figma state=disabled.">
            <div className="flex max-w-80 flex-col gap-xl">
              <SliderField label="Độ mờ" defaultValue={60} format={PERCENT} disabled />
            </div>
          </Section>
        </>
      }
      api={[{ name: "SliderField", rows: PROPS }]}
      shadcnMap={SLIDER_FIELD_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Slider field. Healing dựng trên Base UI Slider (cả ô là vùng kéo) và thêm ô gõ số.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Trạng thái hover, dragging, typing là trạng thái thật (rê chuột, kéo, gõ), không phải prop.</li>
          <li>Kéo bắt đầu từ chỗ bấm (giá trị nhảy tới vị trí con trỏ) như Base UI Slider.</li>
        </>
      }
    />
  )
}
