import { PasswordRequirementsDemo } from "@/components/RequirementListDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { REQUIREMENT_LIST_SHADCN_MAP } from "@/lib/shadcn-map"
import { RequirementItem, RequirementList } from "@/registry/healing/ui/requirement-list"

export const metadata = docMetadata("/docs/components/requirement-list")

const LIST_PROPS = [
  ["size", "sm (Text xs, cách dòng 4) đi với ô xs, sm · md (Text sm, cách dòng 6) đi với ô md, lg", "sm"],
  ["id", "đặt để ô nhập trỏ tới bằng aria-describedby", ""],
] as const
const ITEM_PROPS = [
  ["status", "pending (icon gạch, text-tertiary) · met (icon tích tròn, text-success-primary) · failed (icon x, text-error-primary)", "pending"],
  ["statusLabel", "chữ đọc kèm trạng thái (ẩn), theo status", "not met yet, met, not met"],
  ["children", "nội dung điều kiện, tự xuống dòng", ""],
] as const

const CODE = `import { PasswordInput } from "@/components/ui/password-input"
import {
  RequirementItem,
  RequirementList,
} from "@/components/ui/requirement-list"

<PasswordInput aria-label="Mật khẩu mới" aria-describedby="rules" />
<RequirementList id="rules" size="md">
  <RequirementItem status="met">Ít nhất 8 ký tự</RequirementItem>
  <RequirementItem status="pending">Có ít nhất một chữ số</RequirementItem>
</RequirementList>`

const COMPOSITION = `RequirementList (ul, aria-live polite, size)
└── RequirementItem (li, status)
    ├── icon 16 theo trạng thái
    └── chữ điều kiện + trạng thái ẩn cho trình đọc`

const COMPARE: readonly ComparisonItem[] = [
  ["requirement-list", "nhiều quy tắc của một giá trị, từng dòng đổi trạng thái khi gõ."],
  ["password-input", "PasswordStrength đo độ mạnh tổng của mật khẩu (thanh và nhãn), có checklist riêng."],
  ["field", "một dòng gợi ý (FieldDescription) hoặc lỗi sau khi gửi (FieldError)."],
]

export default function RequirementListPage() {
  return (
    <ComponentDoc
      slug="requirement-list"
      status="Stable"
      figmaNodeId="18559-306159"
      description={
        <p>
          Danh sách điều kiện đặt ngay dưới ô nhập: mỗi dòng một quy tắc (độ dài, chữ hoa, chữ số), đổi sang đạt khi người dùng
          gõ đúng. Dùng cho mật khẩu mới, tên người dùng, mã giảm giá.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô nhập trỏ tới danh sách bằng aria-describedby (đặt id cho RequirementList).</li>
          <li>Danh sách có aria-live=&quot;polite&quot;: trình đọc báo khi một dòng đổi trạng thái, không ngắt lời người gõ.</li>
          <li>Mỗi dòng đọc kèm trạng thái bằng chữ (ẩn), icon mỗi trạng thái khác hình: không chỉ dựa vào màu (WCAG 1.4.1).</li>
          <li>Chỉ đặt failed sau khi người dùng rời ô hoặc gửi form, không đặt khi đang gõ.</li>
        </>
      }
      comparison={<ComparisonList current="requirement-list" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="password" title="Mật khẩu mới" note="Gõ để thấy dòng đổi sang met; rời ô khi còn dòng chưa đạt thì dòng đó thành failed. Ô md đi với danh sách md.">
            <PasswordRequirementsDemo />
          </Section>

          <Section level={3} id="sizes" title="Size và trạng thái" note="sm: Text xs, cách icon 4, cách dòng 4. md: Text sm, cách icon 6, cách dòng 6. Icon luôn 16.">
            <div className="grid w-full gap-3xl tablet:grid-cols-2">
              {(["sm", "md"] as const).map((size) => (
                <RequirementList key={size} size={size} aria-label={`Ví dụ size ${size}`}>
                  <RequirementItem status="met">Ít nhất 8 ký tự</RequirementItem>
                  <RequirementItem status="met">Có chữ hoa và chữ thường</RequirementItem>
                  <RequirementItem status="pending">Có ít nhất một chữ số</RequirementItem>
                  <RequirementItem status="failed">Không chứa tên người dùng</RequirementItem>
                </RequirementList>
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "RequirementList", rows: LIST_PROPS },
        { name: "RequirementItem", rows: ITEM_PROPS },
      ]}
      shadcnMap={REQUIREMENT_LIST_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma; là component chứ không phải block vì có vai trò riêng (ul, aria-live, trạng thái đọc bằng chữ).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Slot items là children; .Requirement item là RequirementItem, size lấy theo danh sách.</li>
          <li>Thêm statusLabel để đổi chữ đọc kèm trạng thái (đa ngôn ngữ).</li>
        </>
      }
    />
  )
}
