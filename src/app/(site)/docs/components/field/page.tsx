import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { FIELD_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/healing/ui/field"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Input } from "@/registry/healing/ui/input"
import { FieldFormDemo, FieldRuleDemo } from "@/components/FieldDemos"

export const metadata = docMetadata("/docs/components/field")

const SIZES = [
  ["sm", "xs", "sm"],
  ["md", "md", "sm"],
] as const


const PROPS = [
  ["orientation", "vertical · horizontal · responsive (ngang khi FieldGroup rộng từ 28rem)", "vertical"],
  ["size", "sm · md · lg · xl: cỡ chữ gợi ý, lỗi (Text xs, sm, md, lg)", "md"],
  ["invalid", "boolean: Field lỗi; viền ô, dấu *, FieldError đổi theo", "false"],
  ["disabled", "boolean: khoá mọi phần bên trong (kể cả nút phụ, Field con) và đổi màu nhãn; FieldSet khoá thì Field bên trong khoá theo", "false"],
  ["name", "tên của giá trị khi gửi form; mỗi loại ô gửi gì xem bảng Form nhận gì", "không có"],
  ["validate", "luật của bạn: nhận giá trị, trả về câu lỗi, đúng thì null; ô trống cũng được kiểm", "không có"],
  ["validationMode", "onSubmit: kiểm khi gửi form, từ đó kiểm lại mỗi lần sửa · onBlur: khi rời ô · onChange: ngay khi sửa", "onSubmit"],
  ["touched, dirty", "boolean: đã vào ô, đã đổi giá trị chưa; chỉ truyền khi thư viện form giữ giá trị (trang Forms)", "Field tự biết"],
] as const

const SENT = [
  ["Input, Textarea, Select, Radio group, Segmented control", "giá trị của ô", ""],
  ["Input group, Tag input có Select bên trong", "giá trị của ô gõ; Select có name riêng", ""],
  ["Number input, Slider", "số; Slider hai núm là hai số", ""],
  ["Date input, Date picker, Calendar", '"2026-10-08", có giờ thì "2026-10-08T09:30", khoảng ngày "2026-10-08/2026-10-12"', ""],
  ["Time picker, Time slot picker", '"09:30" · "2026-10-08T09:30"', ""],
  ["Checkbox group, Combobox chọn nhiều", "mảng giá trị", ""],
  ["Tag input, Toggle group, Chip group", "các giá trị cách nhau dấu phẩy", ""],
  ["Color picker, Color input", "mã màu", ""],
  ["Gradient picker, Image fill picker, Fill picker", "dữ liệu của value, dạng JSON", ""],
  ["Rich text editor", "HTML", ""],
  ["File upload, Image upload, Wheel picker", "không gửi: ứng dụng tự giữ tệp; Wheel picker đặt name trên từng cột", ""],
] as const

const LEGEND_PROPS = [
  ["variant", "legend (tiêu đề nhóm Text md Semibold) · label (như nhãn Label, Text sm Medium)", "legend"],
] as const

const DESC_PROPS = [
  ["tone", "default · warning · success; khác default thì luôn có icon", "default"],
  ["icon", "boolean: icon circle-info trước chữ (tone default)", "false"],
  ["surface", "default · on-brand (nền bg-brand-section, chỉ với tone default)", "default"],
  ["size", "sm · md · lg · xl; mặc định theo Field", "theo Field"],
  ["keepDescription", "boolean: giữ dòng gợi ý khi FieldError đang hiện", "false"],
  ["aside", "ReactNode: phần canh phải cùng hàng, ví dụ bộ đếm ký tự (xem Input group); Field lỗi thì đổi màu lỗi", "không có"],
] as const

const ERROR_PROPS = [
  ["errors", "mảng lỗi thư viện form đưa ra: chuỗi hoặc { message }; một câu là một dòng, nhiều câu thành danh sách, câu trùng chỉ hiện một lần", "không có"],
  ["match", 'tên lỗi của trình duyệt ("valueMissing", "typeMismatch"...): câu riêng cho lỗi đó · "customError": câu của validate · true: luôn hiện. Mỗi lúc một câu: có câu riêng đang hiện thì dòng của validate và dòng không có match nhường chỗ', "khi Field lỗi"],
  ["icon", "boolean: icon circle-warning trước chữ", "true"],
  ["size", "sm · md · lg · xl; mặc định theo Field", "theo Field"],
  ["children", "chữ lỗi của bạn; bỏ trống, false hay null thì lấy câu có sẵn, theo thứ tự: câu ô tự nêu khi chữ gõ không đọc được (ngày, giờ, mã màu), errors, errors của Form (Base UI) theo name, câu của validate hoặc của trình duyệt", "câu có sẵn"],
  ["aside", "ReactNode: phần canh phải cùng hàng, như FieldDescription; bộ đếm ký tự vẫn hiện (màu lỗi) khi dòng lỗi thay gợi ý", "không có"],
] as const

const CODE = `import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

// Để trống hay gõ sai kiểu email thì báo lỗi khi rời ô, thay chỗ dòng gợi ý.
<Field validationMode="onBlur">
  <FieldLabel required>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>Dùng để đăng nhập.</FieldDescription>
  <FieldError />
</Field>

// Lỗi từ máy chủ: tự truyền invalid và nội dung lỗi
<Field invalid>
  <FieldLabel required>Email</FieldLabel>
  <Input type="email" required defaultValue="lan@company.com" />
  <FieldError>Email này đã có tài khoản.</FieldError>
</Field>`

const COMPARE: readonly ComparisonItem[] = [
  ["field", "một trường: nhãn, control, gợi ý, lỗi nối sẵn với nhau."],
  ["label", "chỉ nhãn; trong Field dùng FieldLabel (cùng prop)."],
  ["input", "ô nhập đặt trong Field; tự nhận nhãn, gợi ý, lỗi."],
  ["checkbox-group", "nhóm lựa chọn: FieldSet và FieldLegend làm tên nhóm."],
]

export default function FieldPage() {
  return (
    <ComponentDoc
      slug="field"
      status="Stable"
      figmaNodeId="16465-7362"
      description={
        <p>
          Khung một trường nhập: nhãn, control, dòng gợi ý và dòng lỗi. Field tự nối các phần với control
          (không cần đặt id, aria-describedby); dòng gợi ý và lỗi là .Hint text của Figma.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>FieldLabel nối với control bằng for, id tự sinh; FieldDescription, FieldError nối bằng aria-describedby.</li>
          <li>Component nhiều phần (Rating, Date picker, Input group có Select) cũng tự nối: nhãn là tên của cả nhóm, của ô gõ hoặc của nút mở; phần phụ giữ tên riêng. Bấm nhãn chỉ đưa focus, không đổi giá trị.</li>
          <li>Field lỗi: control có aria-invalid, dòng lỗi được đọc kèm; icon chỉ để nhìn (aria-hidden).</li>
          <li>Khi dòng lỗi hiện, dòng gợi ý được gỡ khỏi trang (như Figma), nên trình đọc chỉ đọc lỗi; cần giữ cả hai thì đặt keepDescription.</li>
          <li>tone warning, success luôn có icon để không chỉ dựa vào màu (WCAG 1.4.1).</li>
          <li>Nhóm lựa chọn dùng FieldSet và FieldLegend: trình đọc màn hình đọc tên nhóm trước từng lựa chọn.</li>
          <li>Gõ sai rồi bấm ngay nút bên dưới: dòng lỗi vừa hiện không đẩy nút đi trong lúc đang bấm, nên không phải bấm lần hai.</li>
        </>
      }
      comparison={<ComparisonList current="field" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Nhãn, ô, gợi ý. Bấm nhãn là focus ô.">
            <Field className="max-w-80">
              <FieldLabel required>Email</FieldLabel>
              <Input type="email" required autoComplete="email" placeholder="olivia@untitledui.com" />
              <FieldDescription>Dùng để đăng nhập và nhận hoá đơn.</FieldDescription>
            </Field>
          </Section>

          <Section
            level={3}
            id="invalid"
            title="Lỗi"
            note="invalid trên Field: viền ô, dấu * đổi màu, dòng lỗi thay chỗ dòng gợi ý."
          >
            <Field invalid className="max-w-80">
              <FieldLabel required>Email</FieldLabel>
              <Input type="email" required defaultValue="olivia@" />
              <FieldDescription>Dùng để đăng nhập và nhận hoá đơn.</FieldDescription>
              <FieldError>Email chưa đúng định dạng.</FieldError>
            </Field>
          </Section>

          <Section
            level={3}
            id="validation"
            title="Kiểm tra khi rời ô"
            note='validationMode="onBlur": gõ 1 đến 2 ký tự (hoặc gõ rồi xoá hết) rồi bấm ra ngoài là hiện lỗi; match chọn lỗi nào hiện chữ nào.'
          >
            <Field validationMode="onBlur" className="max-w-80">
              <FieldLabel required>Tên hiển thị</FieldLabel>
              <Input required minLength={3} placeholder="Olivia" />
              <FieldDescription>Ít nhất 3 ký tự.</FieldDescription>
              <FieldError match="valueMissing">Nhập tên hiển thị.</FieldError>
              <FieldError match="tooShort">Tên cần ít nhất 3 ký tự.</FieldError>
            </Field>
          </Section>

          <Section
            level={3}
            id="own-rule"
            title="Luật của bạn"
            note='validate nhận giá trị, trả về câu lỗi hoặc null; FieldError match="customError" hiện câu đó. Mỗi lúc chỉ một câu: lỗi của trình duyệt (để trống, sai dạng) đứng trước. Trình duyệt coi a@b là email đúng, cần chặt hơn thì kiểm ở đây. Ô không bắt buộc: chữ rỗng thì trả về null.'
          >
            <FieldRuleDemo />
          </Section>

          <Section
            level={3}
            id="errors"
            title="Nhiều lỗi một lúc"
            note="errors nhận thẳng lỗi của thư viện form: một câu là một dòng, từ hai câu thì thành danh sách, câu trùng chỉ hiện một lần."
          >
            <Field invalid className="max-w-80">
              <FieldLabel required>Mật khẩu</FieldLabel>
              <Input type="password" autoComplete="new-password" defaultValue="healing" />
              <FieldDescription>Dùng để đăng nhập.</FieldDescription>
              <FieldError errors={[{ message: "Cần ít nhất 8 ký tự." }, { message: "Cần có một chữ số." }]} />
            </Field>
          </Section>

          <Section
            level={3}
            id="size"
            title="Size"
            note="size của Field là cỡ chữ gợi ý: sm đi với ô xs, sm; md (mặc định) với ô md, lg."
          >
            <div className="flex flex-col gap-3xl">
              {SIZES.map(([size, input, label]) => (
                <Field key={size} size={size} className="max-w-80">
                  <FieldLabel size={label}>Website</FieldLabel>
                  <Input size={input} placeholder="untitledui.com" />
                  <FieldDescription icon>Gợi ý size {size}, ô {input}.</FieldDescription>
                </Field>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="tone"
            title="Tone"
            note="warning: hợp lệ nhưng nên xem lại; success: đã kiểm. Luôn có icon."
          >
            <div className="flex flex-col gap-3xl">
              <Field className="max-w-80">
                <FieldLabel>Mật khẩu</FieldLabel>
                <Input type="password" autoComplete="new-password" defaultValue="abc12345" />
                <FieldDescription tone="warning">Mật khẩu yếu: thêm chữ hoa và ký tự đặc biệt.</FieldDescription>
              </Field>
              <Field className="max-w-80">
                <FieldLabel>Tên miền</FieldLabel>
                <Input defaultValue="healing-ui" />
                <FieldDescription tone="success">Tên miền còn trống.</FieldDescription>
              </Field>
            </div>
          </Section>

          <Section level={3} id="on-brand" title="Trên nền brand" note='surface="on-brand" cho gợi ý trên bg-brand-section.'>
            <div className="rounded-xl bg-brand-section p-3xl">
              <Field className="max-w-80">
                <FieldLabel surface="on-brand">Email</FieldLabel>
                <Input type="email" placeholder="olivia@untitledui.com" />
                <FieldDescription surface="on-brand">Chúng tôi không gửi thư rác.</FieldDescription>
              </Field>
            </div>
          </Section>

          <Section
            level={3}
            id="horizontal"
            title="Ngang và nhóm"
            note="FieldSet, FieldLegend đặt tên nhóm; Field horizontal cho lựa chọn có nhãn và mô tả bên cạnh."
          >
            <FieldSet className="max-w-96">
              <FieldLegend>Thông báo</FieldLegend>
              <FieldGroup className="gap-xl">
                <Field orientation="horizontal">
                  <Checkbox defaultChecked />
                  <FieldContent>
                    <FieldLabel>Email</FieldLabel>
                    <FieldDescription>Tóm tắt hoạt động mỗi tuần.</FieldDescription>
                  </FieldContent>
                </Field>
                <Field orientation="horizontal" disabled>
                  <Checkbox />
                  <FieldContent>
                    <FieldLabel>SMS</FieldLabel>
                    <FieldDescription>Chưa hỗ trợ ở khu vực của bạn.</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldGroup>
            </FieldSet>
          </Section>

          <Section
            level={3}
            id="responsive"
            title="Tự xếp ngang"
            note='orientation="responsive": nhãn trên ô khi khung hẹp, nhãn cạnh ô khi FieldGroup rộng từ 28rem. Tính theo khung chứa, không theo màn hình.'
          >
            <FieldGroup>
              <Field orientation="responsive">
                <FieldLabel>Tên nhóm</FieldLabel>
                <Input placeholder="Nhóm thiết kế" />
              </Field>
              <Field orientation="responsive">
                <FieldLabel>Múi giờ</FieldLabel>
                <Input placeholder="GMT+7" />
              </Field>
            </FieldGroup>
          </Section>

          <Section
            level={3}
            id="in-form"
            title="Trong form"
            note="Field có name, đặt trong Form của Base UI: mỗi loại ô tự gửi đúng giá trị của nó, thiếu thì focus về ô lỗi đầu tiên."
          >
            <FieldFormDemo />
          </Section>

          <Section
            level={3}
            id="disabled"
            title="Khoá"
            note="disabled trên Field: ô khoá, nhãn đổi màu; gợi ý giữ màu để vẫn đọc rõ (Figma .Hint text không có trạng thái khoá)."
          >
            <Field disabled className="max-w-80">
              <FieldLabel>Mã khách hàng</FieldLabel>
              <Input defaultValue="HUI-2048" />
              <FieldDescription>Do hệ thống cấp, không đổi được.</FieldDescription>
            </Field>
          </Section>
        </>
      }
      api={[
        { name: "Field", rows: PROPS },
        { name: "FieldDescription", rows: DESC_PROPS },
        { name: "FieldError", rows: ERROR_PROPS },
        { name: "FieldLegend", rows: LEGEND_PROPS },
        { name: "Form nhận gì", heads: ["Ô nhập", "Giá trị gửi"], rows: SENT },
      ]}
      shadcnDiff={
        <>
          <li>Bọc Base UI Field: tự nối nhãn, gợi ý, lỗi, giá trị với control, kể cả component nhiều phần (shadcn để người dùng tự đặt id).</li>
          <li>Khoảng cách trong Field 6 px (spacing-sm) theo Figma thay cho 12.</li>
          <li>FieldDescription có tone warning, success, icon và nền on-brand; FieldError có icon, size theo Field.</li>
          <li>Khi Field có lỗi đang hiện, dòng gợi ý ẩn (như Figma); shadcn hiện cả hai.</li>
          <li>FieldError errors nhận cả chuỗi. Để trống thì hiện câu của ô, của máy chủ hoặc của trình duyệt. match viết câu riêng cho từng lỗi của trình duyệt, mỗi lúc hiện một câu.</li>
          <li>Mọi loại ô nhận ref, onBlur và về giá trị đầu khi form nhập lại; shadcn không truyền cho Select, Radio group, Checkbox, Switch.</li>
          <li>Không có FieldTitle (dùng Label) và FieldSeparator (dùng Separator có children).</li>
        </>
      }
      shadcnMap={FIELD_SHADCN_MAP}
      figmaDiff={
        <>
          <li>.Hint text không thành component riêng: invalid=false là FieldDescription, invalid=true là FieldError.</li>
          <li>Không có prop showHint: có FieldDescription là hiện.</li>
          <li>Figma bọc Field cho control không tự có nhãn; trong code Input không có nhãn lồng nên ô nhập luôn đặt trong Field.</li>
          <li>Có thêm orientation horizontal, responsive và FieldSet, FieldLegend, FieldGroup, FieldContent (Figma chưa có set).</li>
        </>
      }
    />
  )
}
