import type { Metadata } from "next"
import { BellIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { SWITCH_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Switch } from "@/registry/healing/ui/switch"

export const metadata: Metadata = { title: "Switch" }

const SIZES = ["sm", "md", "lg"] as const
const VARIANTS = ["default", "ultra", "glossy"] as const
// Mô tả cùng cỡ với nhãn (Figma Switch text=true: Text sm, md, lg) = size md, lg, xl của Field.
const HINT_SIZE = { sm: "md", md: "lg", lg: "xl" } as const

const PROPS = [
  ["size", "sm · md · lg: rãnh 36 × 20, 44 × 24, 52 × 28 px (ultra rộng thêm 4)", "sm"],
  ["variant", "default · ultra (viền border-control, ký hiệu I/O) · glossy (núm có viền và chấm, chấm brand khi bật)", "default"],
  ["icon", "icon trong núm, nói tên thiết lập (chỉ variant default)", "không có"],
  ["checked, defaultChecked", "boolean: đang bật (có kiểm soát hoặc không)", "false"],
  ["onCheckedChange", "(checked: boolean) => void", "không có"],
  ["disabled", "boolean: khoá; công tắc mờ 50%. Đặt ở Field thì nhãn đổi màu theo", "false"],
  ["readOnly, required", "boolean: như Base UI", "false"],
  ["aria-invalid", "boolean: tắt viền đỏ, bật nền error-solid. Trong Field invalid tự có", "false"],
  ["name, value, uncheckedValue", "giá trị gửi theo form (thẻ input ẩn của Base UI)", "không có"],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

<Field orientation="horizontal">
  <Switch defaultChecked />
  <FieldLabel>Thông báo email</FieldLabel>
</Field>`

const COMPOSITION = `Field (orientation="horizontal")
├── Switch (size, variant, icon)
└── FieldLabel | FieldContent
                 ├── FieldLabel
                 ├── FieldDescription
                 └── FieldError`

const COMPARE: readonly ComparisonItem[] = [
  ["switch", "bật, tắt một cài đặt có hiệu lực ngay, không cần bấm lưu."],
  ["checkbox", "chọn trong form rồi mới lưu; nhiều ô độc lập; có trạng thái chọn một phần."],
  ["toggle", "nút giữ trạng thái nhấn trên thanh công cụ (in đậm, ghim)."],
]

export default function SwitchPage() {
  return (
    <ComponentDoc
      slug="switch"
      status="Stable"
      figmaNodeId="1102-4208"
      description={
        <p>
          Công tắc bật, tắt một cài đặt có hiệu lực ngay, không cần bấm Lưu (thông báo, chế độ tối, đồng bộ). Ba cỡ sm, md,
          lg và ba kiểu: default, ultra (viền đậm hơn và ký hiệu I/O, cho dự án cần tương phản cao), glossy. Nhãn, mô tả, lỗi
          đặt trong Field ngang như Checkbox. Chọn trong form rồi mới gửi thì dùng Checkbox.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Switch: role=&quot;switch&quot; với aria-checked; trình đọc màn hình đọc &quot;Thông báo email, switch, on&quot;. Thẻ input ẩn gửi giá trị theo form.</li>
          <li>Bàn phím: Tab tới, Space hoặc Enter bật, tắt. Viền focus chỉ hiện khi dùng phím.</li>
          <li>Tên: FieldLabel trong Field (bấm nhãn cũng bật, tắt); không có nhãn nhìn thấy thì đặt aria-label.</li>
          <li>Tương phản: default, glossy khi tắt có viền rãnh dưới 3:1 (Linh quyết 08/11/2026, ưu tiên hình nhẹ). Cần đạt WCAG 1.4.11 chặt hơn thì dùng variant ultra (viền border-control, ký hiệu I/O không dựa vào màu).</li>
          <li>Vùng bấm: cỡ sm cao 20 có vùng bấm vô hình 24 px; trên di động dùng md trở lên.</li>
          <li>Icon trong núm và ký hiệu I/O là trang trí (aria-hidden); tên thiết lập nằm ở nhãn.</li>
        </>
      }
      comparison={<ComparisonList current="switch" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="states" title="Tắt, bật" note="Tắt: núm trắng trên rãnh bg-tertiary viền border-primary. Bật: núm trượt phải, rãnh brand-control.">
            <FieldGroup className="max-w-96 gap-xl">
              <Field orientation="horizontal">
                <Switch />
                <FieldLabel>Chế độ tối</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Switch defaultChecked />
                <FieldLabel>Thông báo email</FieldLabel>
              </Field>
            </FieldGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (mặc định, như Figma) · md · lg. Nhãn đặt cùng cỡ; md, lg cách chữ 12 px.">
            <FieldGroup className="max-w-96 gap-xl">
              {SIZES.map((size) => (
                <Field key={size} orientation="horizontal">
                  <Switch size={size} defaultChecked />
                  <FieldLabel size={size}>Size {size}</FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </Section>

          <Section level={3} id="variant" title="Kiểu" note="default; ultra: viền border-control và ký hiệu O (tắt), I (bật) trong rãnh; glossy: núm có viền, chấm brand khi bật.">
            <div className="flex flex-col gap-xl">
              {VARIANTS.map((variant) => (
                <div key={variant} className="flex flex-wrap items-center gap-xl">
                  <span className="w-16 text-sm text-tertiary">{variant}</span>
                  {SIZES.map((size) => (
                    <div key={size} className="flex items-center gap-md">
                      <Switch variant={variant} size={size} aria-label={`${variant} ${size} tắt`} />
                      <Switch variant={variant} size={size} defaultChecked aria-label={`${variant} ${size} bật`} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="icon" title="Icon trong núm" note="Figma showIcon (chỉ default): icon nói tên thiết lập, 12 px (sm, md), 16 px (lg); fg-quaternary khi tắt, fg-brand-primary khi bật.">
            <div className="flex items-center gap-xl">
              {SIZES.map((size) => (
                <Switch key={size} size={size} defaultChecked={size !== "sm"} icon={<BellIcon />} aria-label={`Thông báo (${size})`} />
              ))}
            </div>
          </Section>

          <Section level={3} id="description" title="Có mô tả" note="FieldContent gom nhãn và mô tả. Mô tả cùng cỡ với nhãn: Field size md, lg, xl cho công tắc sm, md, lg.">
            <FieldGroup className="max-w-96 gap-xl">
              {SIZES.map((size) => (
                <Field key={size} orientation="horizontal" size={HINT_SIZE[size]}>
                  <Switch size={size} defaultChecked={size === "sm"} />
                  <FieldContent>
                    <FieldLabel size={size}>Tự động cập nhật ({size})</FieldLabel>
                    <FieldDescription>Cài bản mới khi máy rảnh.</FieldDescription>
                  </FieldContent>
                </Field>
              ))}
            </FieldGroup>
          </Section>

          <Section level={3} id="trailing" title="Dòng cài đặt" note="Nhãn trước, công tắc sau (Figma controlPosition trailing): đặt Switch sau FieldContent; công tắc sát mép phải.">
            <FieldGroup className="max-w-96 gap-xl">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel>Đồng bộ ảnh</FieldLabel>
                  <FieldDescription>Chỉ khi dùng Wi-Fi.</FieldDescription>
                </FieldContent>
                <Switch defaultChecked />
              </Field>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel>Âm thanh khi gửi</FieldLabel>
                  <FieldDescription>Phát tiếng nhỏ khi tin nhắn đã gửi.</FieldDescription>
                </FieldContent>
                <Switch />
              </Field>
            </FieldGroup>
          </Section>

          <Section level={3} id="disabled-invalid" title="Khoá và lỗi" note="Khoá: công tắc mờ 50%, nhãn đổi màu nhưng không mờ. Lỗi: tắt viền đỏ, bật nền đỏ; chữ lỗi ở FieldError.">
            <FieldGroup className="max-w-96 gap-xl">
              <Field orientation="horizontal" disabled>
                <Switch />
                <FieldLabel>Khoá, tắt</FieldLabel>
              </Field>
              <Field orientation="horizontal" disabled>
                <Switch defaultChecked />
                <FieldLabel>Khoá, bật</FieldLabel>
              </Field>
              <Field orientation="horizontal" invalid>
                <Switch />
                <FieldContent>
                  <FieldLabel>Chia sẻ vị trí</FieldLabel>
                  <FieldError>Cần bật để dùng bản đồ.</FieldError>
                </FieldContent>
              </Field>
              <Field orientation="horizontal" invalid>
                <Switch defaultChecked />
                <FieldLabel>Lỗi, bật</FieldLabel>
              </Field>
            </FieldGroup>
          </Section>
        </>
      }
      api={[{ name: "Switch", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>size sm · md · lg (36, 44, 52 px rộng) theo Figma; shadcn có size sm, default.</li>
          <li>variant default · ultra · glossy (Figma type); icon trong núm (Figma showIcon).</li>
          <li>Lỗi bật thì rãnh error-solid (Figma invalid); shadcn chỉ đổi viền.</li>
        </>
      }
      shadcnMap={SWITCH_SHADCN_MAP}
      figmaDiff={
        <>
          <li>type là prop variant (type trùng thuộc tính type của nút).</li>
          <li>text, controlPosition, showDescription, showHint là cách ghép Field: Switch trước hoặc sau FieldContent, FieldDescription, FieldError.</li>
          <li>state hover, focused, disabled theo tương tác và prop disabled; focus chỉ hiện khi dùng phím.</li>
          <li>Núm cỡ lg trong Figma không có bóng (sm, md có shadow-sm); code để shadow-sm cả ba cỡ (FIGMA_FEEDBACK 64).</li>
          <li>Màu icon trong núm chưa gắn biến trong Figma; code dùng fg-quaternary (tắt), fg-brand-primary (bật) (FIGMA_FEEDBACK 64).</li>
        </>
      }
    />
  )
}
