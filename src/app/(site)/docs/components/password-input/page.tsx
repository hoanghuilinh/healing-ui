import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { PasswordNewDemo, PasswordSignInDemo } from "@/components/PasswordInputDemos"
import { docMetadata } from "@/lib/page-metadata"
import { PASSWORD_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"
import type { InputGroupSize } from "@/registry/healing/ui/input-group"
import { PasswordInput, PasswordStrength, type PasswordStrengthLevel } from "@/registry/healing/ui/password-input"

export const metadata = docMetadata("/docs/components/password-input")

const LEVELS: readonly PasswordStrengthLevel[] = [0, 1, 2, 3, 4]
const SIZES: readonly InputGroupSize[] = ["xs", "sm", "md", "lg"]

const PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 như Input", "md"],
  ["icon", "icon đầu ô (khoá)", ""],
  ["visible, onVisibleChange", "hiện chữ (điều khiển từ ngoài)", "false"],
  ["toggleLabel", "tên nút mắt, giữ nguyên khi bật tắt", "\"Show password\""],
  ["autoComplete", "current-password (đăng nhập) · new-password (tạo mới)", "current-password"],
  ["groupClassName", "class của khung ngoài (InputGroup); className là của ô nhập", ""],
  ["value, onValueChange, aria-invalid...", "mọi prop của InputGroupInput", ""],
] as const

const PROPS_STRENGTH = [
  ["strength", "0 (chưa nhập) đến 4 (mạnh): số vạch sáng", ""],
  ["rules", "danh sách { label, met, name? }; name là điều kiện có sẵn (length, uppercase, number, special) thì chữ đổi theo LabelsProvider; bỏ trống thì không hiện", ""],
  ["label", "chữ trước mức độ", "\"Password strength:\""],
  ["levelText", "chữ 5 mức", "Not set, Weak, Fair, Good, Strong"],
  ["metText, notMetText", "chữ đọc thêm cho máy đọc sau mỗi điều kiện", "met, not met"],
] as const

const PROPS_HELPERS = [
  ["getPasswordRules(value)", "4 điều kiện mặc định: 8 ký tự, chữ hoa, chữ số, ký tự đặc biệt", ""],
  ["getPasswordStrength(value, rules?)", "mức 0 đến 4 theo số điều kiện đạt; thay bằng thư viện đo riêng khi cần", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import {
  PasswordInput,
  PasswordStrength,
  getPasswordRules,
  getPasswordStrength,
} from "@/components/ui/password-input"

export function NewPassword() {
  const [value, setValue] = React.useState("")
  const rules = getPasswordRules(value)

  return (
    <>
      <PasswordInput
        aria-label="Mật khẩu mới"
        aria-describedby="pw-strength"
        autoComplete="new-password"
        value={value}
        onValueChange={setValue}
      />
      <PasswordStrength
        id="pw-strength"
        strength={getPasswordStrength(value, rules)}
        rules={rules}
      />
    </>
  )
}`

const COMPOSITION = `PasswordInput (InputGroup + nút mắt aria-pressed)
PasswordStrength (4 vạch, chữ mức độ, danh sách điều kiện)`

const COMPARE: readonly ComparisonItem[] = [
  ["password-input", "nhập mật khẩu, có nút hiện chữ và thước đo độ mạnh khi tạo mới."],
  ["input-group", "ô có icon, chữ, nút đi kèm khác (tìm kiếm, tiền tệ)."],
  ["progress", "tiến trình chung (tải lên, hoàn thành hồ sơ)."],
]

export default function PasswordInputPage() {
  return (
    <ComponentDoc
      slug="password-input"
      status="Stable"
      figmaNodeId="17018-7826"
      description={
        <p>
          Ô mật khẩu có nút mắt hiện, ẩn chữ. Khi tạo hoặc đổi mật khẩu, đặt PasswordStrength bên dưới: 4 vạch, chữ mức độ
          và danh sách điều kiện cập nhật khi gõ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nút mắt là Icon button có aria-pressed, tên giữ nguyên (&quot;Show password&quot;).</li>
          <li>Không chặn dán mật khẩu (WCAG 3.3.8); autoComplete current-password hoặc new-password để trình quản lý mật khẩu điền.</li>
          <li>Vạch đo là trang trí (aria-hidden); chữ mức độ và điều kiện nối vào ô bằng aria-describedby.</li>
          <li>Mức độ báo qua vùng aria-live polite sau khi ngừng gõ khoảng 1 giây, không đọc mỗi lần gõ.</li>
          <li>Điều kiện đạt hay chưa đọc bằng chữ (&quot;met&quot;, &quot;not met&quot; ẩn cho máy đọc), không chỉ bằng icon và màu.</li>
        </>
      }
      comparison={<ComparisonList current="password-input" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="new" title="Tạo mật khẩu mới" note="Gõ để xem vạch và điều kiện đổi. Đỏ yếu, vàng trung bình, xanh khá và mạnh.">
            <PasswordNewDemo />
          </Section>

          <Section level={3} id="sign-in" title="Đăng nhập" note="Chỉ ô có nút mắt: không đánh giá mật khẩu cũ.">
            <PasswordSignInDemo />
          </Section>

          <Section level={3} id="strength" title="Các mức" note="strength 0 đến 4: Not set, Weak, Fair, Good, Strong; số vạch sáng là tín hiệu không chỉ màu.">
            <div className="grid max-w-80 gap-3xl">
              {LEVELS.map((level) => (
                <PasswordStrength key={level} strength={level} />
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="Như Input: xs, sm, md, lg.">
            <div className="flex max-w-80 flex-col gap-xl">
              {SIZES.map((size) => (
                <PasswordInput key={size} size={size} aria-label={`Password, size ${size}`} defaultValue="healing-ui" />
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "PasswordInput", rows: PROPS },
        { name: "PasswordStrength", rows: PROPS_STRENGTH },
        { name: "Hàm", rows: PROPS_HELPERS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Password input; ví dụ Input group của shadcn tự ghép nút mắt. Healing gói thành component vì dùng nhiều và cần đúng a11y.</li>
        </>
      }
      shadcnMap={PASSWORD_INPUT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma chỉ có set Password strength; ô mật khẩu là Input (type password, nút mắt) ở trang Input.</li>
          <li>showChecklist là có hoặc không truyền rules; chữ điều kiện do code truyền (getPasswordRules có sẵn 4 điều kiện).</li>
        </>
      }
    />
  )
}
