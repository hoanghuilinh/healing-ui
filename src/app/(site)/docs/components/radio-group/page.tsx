import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { FormRadioDemo } from "@/components/RadioGroupDemos"
import { docMetadata } from "@/lib/page-metadata"
import { RADIO_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { FieldContent, FieldDescription, FieldError, FieldItem, FieldLabel, FieldLegend } from "@/registry/healing/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

export const metadata = docMetadata("/docs/components/radio-group")

const ITEMS = [
  ["day", "Hằng ngày"],
  ["week", "Hằng tuần"],
  ["never", "Không nhận"],
] as const

const PROPS = [
  ["value", "string: mục đang chọn (có điều khiển)", "không có"],
  ["defaultValue", "string: mục chọn sẵn (không điều khiển)", "không có"],
  ["onValueChange", "(value) => void: gọi khi đổi lựa chọn", "không có"],
  ["orientation", "vertical · horizontal · responsive: dọc cách 12 px, ngang cách 16 px; responsive dọc dưới 768 px", "vertical"],
  ["size", "sm · md: vòng 16, 20 px; nhãn Text sm, md; gợi ý 12, 14 px", "sm"],
  ["invalid", "boolean: mọi vòng viền lỗi (mục đã chọn nền đỏ), FieldError hiện", "false"],
  ["disabled", "boolean: khoá cả nhóm", "false"],
  ["readOnly", "boolean: xem được, không đổi được", "false"],
  ["required", "boolean: bắt buộc chọn trước khi gửi form", "false"],
  ["name", "string: tên gửi kèm form", "không có"],
] as const

const ITEM_PROPS = [
  ["value", "string: giá trị của mục (bắt buộc)", "không có"],
  ["size", "sm · md · lg: vòng 16, 20, 24 px; mặc định theo nhóm", "theo nhóm"],
  ["disabled", "boolean: khoá riêng mục này", "false"],
] as const

const CODE = `import {
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup defaultValue="week">
  <FieldLegend variant="label">Nhận bản tin</FieldLegend>
  <FieldItem>
    <RadioGroupItem value="day" />
    <FieldLabel>Hằng ngày</FieldLabel>
  </FieldItem>
  <FieldItem>
    <RadioGroupItem value="week" />
    <FieldLabel>Hằng tuần</FieldLabel>
  </FieldItem>
  <FieldDescription>Gửi vào sáng thứ Hai.</FieldDescription>
</RadioGroup>`

const COMPOSITION = `RadioGroup (radiogroup)
├── FieldLegend (variant="label")
├── FieldItem (hai mục trở lên)
│   ├── RadioGroupItem (value)
│   └── FieldLabel | FieldContent
│                    ├── FieldLabel
│                    └── FieldDescription
├── FieldDescription
└── FieldError`

const COMPARE: readonly ComparisonItem[] = [
  ["radio-group", "chọn đúng một trong 2 đến 6 lựa chọn, cần thấy hết cùng lúc."],
  ["checkbox-group", "được chọn nhiều."],
  ["select", "trên 6 lựa chọn, hoặc chỗ hẹp."],
  ["segmented-control", "đổi nội dung đang xem ngay khi bấm."],
  ["choice-card", "lựa chọn cần tiêu đề, mô tả, giá, icon lớn (Radio card group)."],
]

function Options() {
  return ITEMS.map(([k, label]) => (
    <FieldItem key={k}>
      <RadioGroupItem value={k} />
      <FieldLabel>{label}</FieldLabel>
    </FieldItem>
  ))
}

export default function RadioGroupPage() {
  return (
    <ComponentDoc
      slug="radio-group"
      status="Stable"
      figmaNodeId="17010-4043"
      description={
        <p>
          Nhóm chọn đúng một trong nhiều lựa chọn loại trừ nhau, có nhãn nhóm, gợi ý và lỗi dùng chung. Xếp dọc, ngang
          hoặc tự đổi theo màn hình.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nhóm có role radiogroup, tên từ FieldLegend, gợi ý nối bằng aria-describedby; mỗi mục có nhãn riêng (FieldLabel trong FieldItem).</li>
          <li>Tab vào nhóm tới mục đang chọn (chưa chọn thì mục đầu); mũi tên lên, xuống, trái, phải đổi lựa chọn; Space chọn mục đang focus.</li>
          <li>Lỗi: invalid ở nhóm đặt lỗi cho mọi mục và hiện FieldError; màu chỉ để nhìn, chữ lỗi mới là thông tin.</li>
          <li>Khoá một mục thì ghi lý do ngay gần đó (FieldDescription của mục).</li>
          <li>Lựa chọn &quot;Khác&quot; có ô gõ kèm: bọc ô gõ trong Field riêng để có tên và giá trị riêng khi gửi form.</li>
          <li>Xếp ngang chỉ khi nhãn ngắn và tối đa 4 lựa chọn; màn hình hẹp dùng dọc (orientation responsive).</li>
        </>
      }
      comparison={<ComparisonList current="radio-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="vertical" title="Dọc" note="Mặc định. Các mục cách nhau 12 px; nhãn nhóm, các mục, gợi ý cách 12 px.">
            <RadioGroup defaultValue="week">
              <FieldLegend variant="label">Nhận bản tin</FieldLegend>
              <Options />
              <FieldDescription>Gửi vào sáng thứ Hai.</FieldDescription>
            </RadioGroup>
          </Section>

          <Section level={3} id="horizontal" title="Ngang" note="Các mục cách nhau 16 px; nhóm rộng bằng hàng mục.">
            <RadioGroup orientation="horizontal" defaultValue="day">
              <FieldLegend variant="label">Nhận bản tin</FieldLegend>
              <Options />
              <FieldDescription>Gửi vào sáng thứ Hai.</FieldDescription>
            </RadioGroup>
          </Section>

          <Section level={3} id="responsive" title="Responsive" note="Dọc dưới 768 px, ngang từ 768 px (Figma: mobile dùng dọc).">
            <RadioGroup orientation="responsive" defaultValue="never">
              <FieldLegend variant="label">Nhận bản tin</FieldLegend>
              <Options />
            </RadioGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (mặc định), md: vòng, nhãn, gợi ý đổi theo nhóm.">
            <div className="flex flex-wrap gap-6xl">
              {(["sm", "md"] as const).map((s) => (
                <RadioGroup key={s} size={s} defaultValue="week">
                  <FieldLegend variant="label">Nhóm {s}</FieldLegend>
                  <Options />
                  <FieldDescription>Gợi ý của nhóm.</FieldDescription>
                </RadioGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="description" title="Có mô tả từng mục" note="FieldContent trong FieldItem: mô tả cùng cỡ nhãn; mục khoá ghi lý do.">
            <RadioGroup defaultValue="standard">
              <FieldLegend variant="label">Giao hàng</FieldLegend>
              <FieldItem>
                <RadioGroupItem value="standard" />
                <FieldContent>
                  <FieldLabel>Tiêu chuẩn</FieldLabel>
                  <FieldDescription>3 đến 5 ngày, miễn phí.</FieldDescription>
                </FieldContent>
              </FieldItem>
              <FieldItem>
                <RadioGroupItem value="express" disabled />
                <FieldContent>
                  <FieldLabel>Hoả tốc</FieldLabel>
                  <FieldDescription>Chưa hỗ trợ ở địa chỉ này.</FieldDescription>
                </FieldContent>
              </FieldItem>
            </RadioGroup>
          </Section>

          <Section level={3} id="invalid" title="Lỗi" note="invalid ở nhóm: mọi vòng viền lỗi, mục đã chọn nền đỏ, FieldError hiện.">
            <div className="flex flex-wrap gap-6xl">
              <RadioGroup invalid>
                <FieldLegend variant="label">Nhận bản tin</FieldLegend>
                <Options />
                <FieldError>Chọn một lựa chọn để tiếp tục.</FieldError>
              </RadioGroup>
              <RadioGroup invalid defaultValue="day">
                <FieldLegend variant="label">Nhận bản tin</FieldLegend>
                <Options />
                <FieldError>Bản tin hằng ngày đã ngừng, chọn lựa chọn khác.</FieldError>
              </RadioGroup>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="disabled ở nhóm khoá mọi mục.">
            <RadioGroup disabled defaultValue="week">
              <FieldLegend variant="label">Nhận bản tin</FieldLegend>
              <Options />
            </RadioGroup>
          </Section>

          <Section level={3} id="form" title="Trong form" note="Bấm Lưu khi chưa chọn để xem lỗi.">
            <FormRadioDemo />
          </Section>
        </>
      }
      api={[
        { name: "RadioGroup", rows: PROPS },
        { name: "RadioGroupItem", rows: ITEM_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Mỗi mục là FieldItem (Base UI Field.Item) chứa RadioGroupItem và FieldLabel, tự nối nhãn, không cần id, htmlFor.</li>
          <li>Nhãn nhóm, gợi ý, lỗi đặt bên trong RadioGroup (FieldLegend, FieldDescription, FieldError) thay cho FieldSet bọc ngoài.</li>
          <li>Có size, orientation theo Figma; invalid, disabled ở nhóm áp cho mọi mục.</li>
        </>
      }
      shadcnMap={RADIO_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma có hai set Radio (một mục) và Radio group; code là RadioGroup và RadioGroupItem (tên APG). Radio text=true là FieldItem.</li>
          <li>invalid ở nhóm tự đặt lỗi cho mọi mục (Figma đặt từng Radio).</li>
          <li>Có disabled ở nhóm và orientation responsive (Figma chưa có).</li>
        </>
      }
    />
  )
}
