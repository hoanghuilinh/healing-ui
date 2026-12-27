import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { INPUT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Label } from "@/registry/healing/ui/label"

export const metadata = docMetadata("/docs/components/input")

const SIZES = ["xs", "sm", "md", "lg"] as const
const HEIGHT = { xs: 32, sm: 36, md: 40, lg: 44 } as const

const PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44; chữ Text sm (xs, sm) hoặc Text md (md, lg)", "md"],
  ["aria-invalid", "boolean: viền và vòng focus màu lỗi; kèm aria-describedby trỏ tới chữ lỗi", "false"],
  ["readOnly", "boolean: chỉ đọc, nền bg-secondary, vẫn focus và chép được", "false"],
  ["disabled", "boolean: khoá, mờ 50%, không focus", "false"],
  ["htmlSize", "number: thuộc tính size của thẻ input (số ký tự rộng)", "không có"],
  ["onValueChange", "(value: string) => void: Base UI, gọi khi giá trị đổi", "không có"],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field>
  <FieldLabel>Email</FieldLabel>
  <Input type="email" placeholder="olivia@untitledui.com" />
</Field>`

const COMPARE: readonly ComparisonItem[] = [
  ["input", "ô nhập một dòng, không icon, không nút."],
  ["input-group", "ô có icon, tiền tố, hậu tố, nút, chọn mã vùng hoặc tiền tệ (8 type còn lại của Figma)."],
  ["textarea", "nhập nhiều dòng."],
  ["field", "trường đầy đủ: nhãn, Input, chữ gợi ý, lỗi nối sẵn với nhau."],
  ["number-input", "số có nút tăng giảm."],
  ["input-otp", "mã xác thực nhiều ô."],
]

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-80 flex-col gap-sm">{children}</div>
}

export default function InputPage() {
  return (
    <ComponentDoc
      slug="input"
      status="Stable"
      figmaNodeId="1090-57817"
      description={
        <p>
          Ô nhập một dòng: chữ, email, mật khẩu, số điện thoại. Chỉ là thẻ input; nhãn, chữ gợi ý và lỗi dùng
          Field, icon và nút dùng Input group.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Luôn có nhãn: Label nối bằng htmlFor. Placeholder không thay cho nhãn (mất khi gõ, độ tương phản thấp).</li>
          <li>
            Lỗi: đặt Input trong Field có invalid và FieldError (tự nối aria-invalid, aria-describedby); ngoài Field thì
            tự đặt aria-invalid và aria-describedby. Màu viền chỉ để nhìn.
          </li>
          <li>Focus hiện cả khi bấm chuột (vòng 2px border-brand cùng bóng focus-ring), không chỉ khi dùng phím.</li>
          <li>readOnly vẫn focus và chép được, trình đọc màn hình báo chỉ đọc; disabled bỏ qua khi Tab.</li>
          <li>Đặt type và autoComplete đúng (email, tel, current-password) để bàn phím điện thoại và trình điền tự động đúng.</li>
        </>
      }
      comparison={<ComparisonList current="input" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="xs, sm, md (mặc định), lg; khớp cỡ của Button và Select cùng hàng.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((s) => (
                <Row key={s}>
                  <Label size={s === "xs" ? "sm" : s} htmlFor={`size-${s}`}>
                    Email ({s}, cao {HEIGHT[s]})
                  </Label>
                  <Input id={`size-${s}`} size={s} type="email" placeholder="olivia@untitledui.com" />
                </Row>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="states"
            title="Trạng thái"
            note="Chưa nhập, đã nhập, khoá, chỉ đọc, lỗi. Hover và focus: rê chuột, bấm vào ô."
          >
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="st-empty">Chưa nhập</Label>
                <Input id="st-empty" placeholder="olivia@untitledui.com" />
              </Row>
              <Row>
                <Label htmlFor="st-filled">Đã nhập</Label>
                <Input id="st-filled" defaultValue="olivia@untitledui.com" />
              </Row>
              <Row>
                <Label htmlFor="st-disabled">Khoá</Label>
                <Input id="st-disabled" disabled defaultValue="olivia@untitledui.com" />
              </Row>
              <Row>
                <Label htmlFor="st-readonly">Chỉ đọc</Label>
                <Input id="st-readonly" readOnly defaultValue="olivia@untitledui.com" />
              </Row>
              <Field invalid className="max-w-80">
                <FieldLabel>Lỗi</FieldLabel>
                <Input id="st-invalid" type="email" defaultValue="olivia@" />
                <FieldError>Email chưa đúng định dạng.</FieldError>
              </Field>
            </div>
          </Section>

          <Section
            level={3}
            id="hint"
            title="Có nhãn và chữ gợi ý"
            note="Đặt Input trong Field: nhãn, gợi ý, lỗi tự nối với ô (xem trang Field)."
          >
            <Field className="max-w-80">
              <FieldLabel required>Email</FieldLabel>
              <Input type="email" required autoComplete="email" placeholder="olivia@untitledui.com" />
              <FieldDescription>Dùng để đăng nhập và nhận hoá đơn.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="types" title="Kiểu dữ liệu" note="type quyết định bàn phím trên điện thoại và kiểm tra của trình duyệt.">
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="ty-email">Email</Label>
                <Input id="ty-email" type="email" autoComplete="email" placeholder="olivia@untitledui.com" />
              </Row>
              <Row>
                <Label htmlFor="ty-password">Mật khẩu</Label>
                <Input id="ty-password" type="password" autoComplete="current-password" defaultValue="healing-ui" />
              </Row>
              <Row>
                <Label htmlFor="ty-tel">Số điện thoại</Label>
                <Input id="ty-tel" type="tel" autoComplete="tel" placeholder="+84 912 345 678" />
              </Row>
            </div>
          </Section>
        </>
      }
      api={[{ name: "Input", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có prop size (xs, sm, md, lg theo Figma); shadcn chỉ một cỡ cao 36. Thuộc tính size của thẻ input đổi tên htmlSize.</li>
          <li>Viền vẽ bằng inset-ring 1px, focus lên 2px border-brand kèm bóng focus-ring; shadcn dùng ring 3px mờ.</li>
          <li>Focus hiện cả khi bấm chuột (focus thay cho focus-visible) như Figma state=focused.</li>
          <li>Chỉ đọc có nền bg-secondary; shadcn để nguyên như ô thường.</li>
          <li>Không style ô chọn file (file:); chọn file dùng File upload.</li>
          <li>Chữ trong ô 16 px trên máy cảm ứng (dòng 24 px, chiều cao ô không đổi) để iPhone không phóng to trang. shadcn chỉ dùng chữ 16 px khi màn hẹp hơn 768 px, nên iPhone xoay ngang vẫn bị phóng to; Healing đổi theo loại màn hình.</li>
        </>
      }
      shadcnMap={INPUT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Chỉ type default của Figma; 8 type còn lại (icon, tiền tố, hậu tố, nút, mã vùng, tiền tệ...) là Input group.</li>
          <li>Không có prop state: hover, focus, khoá, chỉ đọc theo trạng thái thật của thẻ input.</li>
          <li>Không có prop destructive: lỗi qua aria-invalid hoặc Field đang lỗi; không có icon lỗi trong ô.</li>
          <li>Nhãn, chữ gợi ý không nằm trong Input (Figma bật showLabel, showHint): dùng Label và Field.</li>
          <li>Trên máy cảm ứng, chữ người dùng gõ là 16 px ở mọi cỡ; Figma vẽ xs, sm 14 px như trên máy tính.</li>
        </>
      }
    />
  )
}
