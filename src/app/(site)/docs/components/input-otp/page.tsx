import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { INPUT_OTP_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSlot, type InputOTPSize } from "@/registry/healing/ui/input-otp"

export const metadata = docMetadata("/docs/components/input-otp")

const SIZES: readonly InputOTPSize[] = ["sm", "md", "lg"]

const PROPS = [
  ["length", "số ô (bắt buộc): 4 hoặc 6 như Figma; 6 tự có gạch giữa hai nhóm 3", ""],
  ["size", "sm · md · lg: ô 46, 80, 96 px, chữ Display sm, lg, xl", "md"],
  ["value, defaultValue, onValueChange", "chuỗi mã", ""],
  ["onValueComplete", "gọi khi đủ ô (tự gửi mã)", ""],
  ["validationType", "numeric (mặc định) · alpha · alphanumeric · none. Chữ số của bàn phím tiếng Ả Rập, Ba Tư, Nhật đổi thành 0 đến 9; none thì giữ nguyên", "numeric"],
  ["invalid", "viền và chữ lỗi, aria-invalid; trong Field invalid thì tự có", "false"],
  ["mask", "ẩn ký tự như mật khẩu (mã PIN)", "false"],
  ["disabled, readOnly, required, name, autoSubmit", "như Base UI OTPField", ""],
  ["slotLabel", "tên ô thứ 2 trở đi: (n, total) => chuỗi", "\"Character n of total\""],
] as const

const PROPS_SLOT = [["index", "vị trí ô (0 là ô đầu), để đặt tên", ""]] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { InputOTP } from "@/components/ui/input-otp"

<Field>
  <FieldLabel>Mã xác thực</FieldLabel>
  <InputOTP
    length={6}
    onValueComplete={(code) => console.log("Kiểm mã", code)}
  />
</Field>`

const COMPOSITION = `InputOTP (Base UI OTPField.Root, role group; length, size, invalid)
├── InputOTPGroup
│   └── InputOTPSlot (input; index)
├── InputOTPSeparator ("-", aria-hidden)
└── InputOTPGroup …
(không truyền children thì tự vẽ đủ ô theo length)`

const COMPARE: readonly ComparisonItem[] = [
  ["input-otp", "mã xác thực, mã một lần gửi qua SMS, email: mỗi ô một ký tự."],
  ["input", "mật khẩu, mã dài không cố định số ký tự."],
  ["number-input", "số lượng có nút tăng giảm."],
]

export default function InputOTPPage() {
  return (
    <ComponentDoc
      slug="input-otp"
      status="Stable"
      figmaNodeId="1106-66757"
      description={
        <p>
          Ô nhập mã xác thực (OTP) gồm 4 hoặc 6 ô, mỗi ô một ký tự. Gõ tự sang ô kế, Backspace lùi ô, dán cả mã vào một ô tự chia đều;
          điện thoại gợi ý mã từ tin nhắn (autocomplete one-time-code).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Cả nhóm là role group có tên theo nhãn (FieldLabel); ô đầu cũng lấy tên đó, các ô sau tên &quot;Character 2 of 6&quot; (đổi bằng slotLabel).</li>
          <li>Chỉ một ô trong Tab (roving tabindex): Tab vào nhóm, mũi tên trái phải sang ô, Backspace xoá và lùi ô.</li>
          <li>inputmode numeric và autocomplete one-time-code: bàn phím số, gợi ý mã từ tin nhắn.</li>
          <li>Lỗi: viền và chữ lỗi, aria-invalid, kèm FieldError nói lý do (&quot;Mã không đúng, còn 2 lần thử&quot;).</li>
          <li>Gạch giữa hai nhóm chỉ trang trí (aria-hidden).</li>
        </>
      }
      comparison={<ComparisonList current="input-otp" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="6 ô" note="length 6: gạch ngăn giữa hai nhóm 3. Ô đang focus hiện &quot;0&quot; màu brand nhạt, viền 2 px border-brand.">
            <Field>
              <FieldLabel>Mã xác thực</FieldLabel>
              <InputOTP length={6} size="sm" />
              <FieldDescription>Nhập mã 6 số vừa gửi tới số điện thoại của bạn.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="four" title="4 ô" note="length 4, không có gạch.">
            <Field>
              <FieldLabel>Mã PIN</FieldLabel>
              <InputOTP length={4} size="sm" mask />
            </Field>
          </Section>

          <Section level={3} id="size" title="Size" note="sm, md, lg: ô 46, 80, 96 px; khe 8, 12, 12. Khung hẹp thì các ô hẹp lại đều nhau; 6 ô trên điện thoại nên dùng sm.">
            <div className="-m-xs flex flex-col gap-xl overflow-x-auto p-xs">
              {SIZES.map((size) => (
                <InputOTP key={size} length={4} size={size} aria-label={`Mã, cỡ ${size}`} defaultValue="12" />
              ))}
            </div>
          </Section>

          <Section level={3} id="invalid" title="Invalid và disabled" note="Field invalid: viền border-error, chữ text-error-primary, kèm FieldError.">
            <div className="flex flex-col gap-2xl">
              <Field invalid>
                <FieldLabel>Mã sai</FieldLabel>
                <InputOTP length={6} size="sm" defaultValue="123456" />
                <FieldError>Mã không đúng, còn 2 lần thử.</FieldError>
              </Field>
              <Field>
                <FieldLabel>Đã khoá</FieldLabel>
                <InputOTP length={4} size="sm" disabled />
              </Field>
            </div>
          </Section>

          <Section level={3} id="custom" title="Tự ghép" note="Truyền children để tự sắp ô: InputOTPGroup, InputOTPSlot (index), InputOTPSeparator.">
            <Field>
              <FieldLabel>Mã giới thiệu</FieldLabel>
              <InputOTP length={4} size="sm" validationType="alphanumeric">
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                </InputOTPGroup>
              </InputOTP>
            </Field>
          </Section>
        </>
      }
      api={[
        { name: "InputOTP", rows: PROPS },
        { name: "InputOTPSlot", rows: PROPS_SLOT },
      ]}
      shadcnDiff={
        <>
          <li>Dựng trên Base UI OTPField thay cho thư viện input-otp của shadcn: không thêm thư viện, mỗi ô là một input thật.</li>
          <li>InputOTPSlot nhận index để đặt tên ô (shadcn cũng dùng index); không truyền children thì tự vẽ đủ ô.</li>
          <li>Thêm size (sm, md, lg) và invalid theo Figma.</li>
          <li>Ở trang viết từ phải sang trái, hàng ô đứng ở đầu dòng bên phải nhưng chữ số vẫn đọc từ trái sang phải, đúng như mã trong tin nhắn. Ví dụ rtl của shadcn cho chữ số chạy từ phải sang trái.</li>
        </>
      }
      shadcnMap={INPUT_OTP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Tên Verification code input thành Input OTP (shadcn, Ant cùng gọi OTP).</li>
          <li>digits 4, 6 là length (số bất kỳ); gạch giữa nhóm tự có khi length 6.</li>
          <li>Nhãn và gợi ý (showLabel, showHint) đặt ngoài bằng Field; state của từng ô (placeholder, filled, focused, typing, disabled) do trình duyệt.</li>
        </>
      }
    />
  )
}
