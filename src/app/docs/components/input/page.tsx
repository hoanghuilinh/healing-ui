import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { INPUT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Input } from "@/registry/healing/ui/input"
import { Label } from "@/registry/healing/ui/label"

export const metadata: Metadata = { title: "Input" }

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

const CODE = `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="olivia@untitledui.com" />`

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
      status="Aligned"
      figmaNodeId="1090-57817"
      description={
        <p>
          Ô nhập một dòng: chữ, email, mật khẩu, số điện thoại. Chỉ là thẻ input; nhãn dùng Label, chữ gợi ý
          và lỗi đặt ngoài (sau này là Field), icon và nút dùng Input group.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Luôn có nhãn: Label nối bằng htmlFor. Placeholder không thay cho nhãn (mất khi gõ, độ tương phản thấp).</li>
          <li>
            Lỗi: đặt aria-invalid và aria-describedby trỏ tới chữ lỗi; màu viền chỉ để nhìn. Trong Field đang lỗi
            (data-invalid) viền tự đổi màu.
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
              <Row>
                <Label htmlFor="st-invalid">Lỗi</Label>
                <Input
                  id="st-invalid"
                  aria-invalid
                  aria-describedby="st-invalid-error"
                  defaultValue="olivia@"
                />
                <p id="st-invalid-error" className="text-sm text-error-primary">
                  Email chưa đúng định dạng.
                </p>
              </Row>
            </div>
          </Section>

          <Section
            level={3}
            id="hint"
            title="Có nhãn và chữ gợi ý"
            note="Chữ gợi ý nối bằng aria-describedby. Field (sắp làm) sẽ tự nối nhãn, gợi ý và lỗi."
          >
            <Row>
              <Label htmlFor="hint-email" required>
                Email
              </Label>
              <Input
                id="hint-email"
                type="email"
                required
                autoComplete="email"
                aria-describedby="hint-email-desc"
                placeholder="olivia@untitledui.com"
              />
              <p id="hint-email-desc" className="text-sm text-tertiary">
                Dùng để đăng nhập và nhận hoá đơn.
              </p>
            </Row>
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
          <li>Không style ô chọn file (file:); chọn file sẽ là component riêng.</li>
        </>
      }
      shadcnMap={INPUT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Chỉ type default của Figma; 8 type còn lại (icon, tiền tố, hậu tố, nút, mã vùng, tiền tệ...) là Input group.</li>
          <li>Không có prop state: hover, focus, khoá, chỉ đọc theo trạng thái thật của thẻ input.</li>
          <li>Không có prop destructive: lỗi qua aria-invalid hoặc Field đang lỗi; không có icon lỗi trong ô.</li>
          <li>Nhãn, chữ gợi ý không nằm trong Input (Figma bật showLabel, showHint): dùng Label và Field.</li>
        </>
      }
    />
  )
}
