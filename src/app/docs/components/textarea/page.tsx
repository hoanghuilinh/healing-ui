import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TextareaCounterDemo, TextareaSendDemo } from "@/components/TextareaDemos"
import { TEXTAREA_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Textarea } from "@/registry/healing/ui/textarea"

export const metadata: Metadata = { title: "Textarea" }

const SIZES = ["sm", "md", "lg"] as const
const HEIGHT = { sm: 112, md: 128, lg: 144 } as const

const PROPS = [
  ["size", "sm · md · lg: cao tối thiểu 112, 128, 144; chữ Text sm (sm) hoặc Text md (md, lg)", "sm"],
  ["aria-invalid", "boolean: viền và vòng focus màu lỗi; kèm aria-describedby trỏ tới chữ lỗi", "false"],
  ["readOnly", "boolean: chỉ đọc, nền bg-secondary, không kéo đổi cỡ, vẫn focus và chép được", "false"],
  ["disabled", "boolean: khoá, mờ 50%, không kéo đổi cỡ", "false"],
  ["rows", "number: số dòng tối thiểu (khi cần cao hơn mức tối thiểu của size)", "không có"],
  ["onValueChange", "(value: string) => void: Base UI, gọi khi giá trị đổi", "không có"],
  ["className", 'string: "resize-none" để tắt kéo đổi cỡ', "không có"],
] as const

const CODE = `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

<Field>
  <FieldLabel>Nhận xét</FieldLabel>
  <Textarea placeholder="Viết nhận xét của bạn..." />
  <FieldDescription>Tối đa 500 ký tự.</FieldDescription>
</Field>`

const COMPARE: readonly ComparisonItem[] = [
  ["textarea", "nhập nhiều dòng chữ thường: nhận xét, ghi chú, mô tả."],
  ["input", "nhập một dòng (tên, email, mật khẩu)."],
  ["input-group", "ô nhiều dòng có nút, chữ đi kèm (khung chat có nút gửi): InputGroupTextarea."],
  ["rich-text-editor", "cần định dạng chữ (đậm, nghiêng, danh sách, link)."],
  ["tag-input", "nhập nhiều giá trị riêng lẻ (email, thẻ), không phải một đoạn văn."],
]

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-96 flex-col gap-sm">{children}</div>
}

export default function TextareaPage() {
  return (
    <ComponentDoc
      slug="textarea"
      status="Stable"
      figmaNodeId="1238-278"
      description={
        <p>
          Ô nhập nhiều dòng: nhận xét, ghi chú, mô tả. Cao tối thiểu theo size rồi cao dần theo chữ, kéo dọc được. Chỉ là
          thẻ textarea; nhãn, gợi ý, lỗi và bộ đếm ký tự dùng Field.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Luôn có nhãn: đặt trong Field với FieldLabel (tự nối), hoặc Label nối bằng htmlFor. Placeholder không thay cho nhãn.</li>
          <li>
            Lỗi: Field có invalid và FieldError tự nối aria-invalid, aria-describedby; ngoài Field thì tự đặt hai thuộc tính
            này. Màu viền chỉ để nhìn.
          </li>
          <li>Focus hiện cả khi bấm chuột (vòng 2px border-brand cùng bóng focus-ring), như Input.</li>
          <li>Bộ đếm ký tự chỉ đọc to khi gần chạm giới hạn (aria-live polite), không đọc mỗi lần gõ.</li>
          <li>Trên điện thoại dùng size md trở lên (chữ 16 px) để trình duyệt không tự phóng to khi bấm vào ô.</li>
        </>
      }
      comparison={<ComparisonList current="textarea" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="sm (mặc định), md, lg. Trên điện thoại dùng md (chữ 16 px).">
            <div className="flex flex-col gap-xl">
              {SIZES.map((s) => (
                <Field key={s} className="max-w-96">
                  <FieldLabel>
                    Ghi chú ({s}, cao tối thiểu {HEIGHT[s]})
                  </FieldLabel>
                  <Textarea size={s} placeholder="Viết ghi chú..." />
                </Field>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="field"
            title="Trong Field"
            note="Nhãn, gợi ý, lỗi tự nối với ô. Gõ nhiều dòng: ô cao dần theo chữ."
          >
            <Field className="max-w-96">
              <FieldLabel required>Mô tả dự án</FieldLabel>
              <Textarea required placeholder="Dự án giải quyết vấn đề gì?" />
              <FieldDescription>Vài câu ngắn, hiện ở trang tổng quan.</FieldDescription>
            </Field>
          </Section>

          <Section
            level={3}
            id="states"
            title="Trạng thái"
            note="Khoá, chỉ đọc, lỗi. Hover và focus: rê chuột, bấm vào ô. Khoá và chỉ đọc không kéo đổi cỡ."
          >
            <div className="flex flex-col gap-xl">
              <Field disabled className="max-w-96">
                <FieldLabel>Khoá</FieldLabel>
                <Textarea defaultValue="Không sửa được khi đơn đã gửi." />
              </Field>
              <Field className="max-w-96">
                <FieldLabel>Chỉ đọc</FieldLabel>
                <Textarea readOnly defaultValue="Đơn hàng giao trong giờ hành chính." />
              </Field>
              <Field invalid className="max-w-96">
                <FieldLabel>Lỗi</FieldLabel>
                <Textarea defaultValue="Ok" />
                <FieldError>Viết ít nhất 20 ký tự.</FieldError>
              </Field>
            </div>
          </Section>

          <Section level={3} id="counter" title="Bộ đếm ký tự" note="FieldDescription aside với maxLength; đọc to khi còn 20 ký tự.">
            <TextareaCounterDemo />
          </Section>

          <Section level={3} id="no-resize" title="Không kéo đổi cỡ" note='className="resize-none"; ô vẫn cao dần theo chữ.'>
            <Row>
              <Textarea aria-label="Ghi chú" className="resize-none" placeholder="Viết ghi chú..." />
            </Row>
          </Section>

          <Section level={3} id="send" title="Có nút gửi" note="Input group với InputGroupTextarea và addon block-end.">
            <TextareaSendDemo />
          </Section>
        </>
      }
      api={[{ name: "Textarea", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có prop size (sm, md, lg theo Figma, cao tối thiểu 112, 128, 144); shadcn một cỡ, tối thiểu 64.</li>
          <li>Dựng trên Base UI Input (Field.Control): trong Field tự nối nhãn, gợi ý, lỗi, không cần htmlFor.</li>
          <li>Viền inset-ring 1px, focus 2px border-brand kèm bóng focus-ring, hiện cả khi bấm chuột (như Input).</li>
          <li>Chỉ đọc có nền bg-secondary; khoá và chỉ đọc không kéo đổi cỡ.</li>
          <li>Chữ 16 px trên máy cảm ứng để iPhone không phóng to trang, kể cả khi xoay ngang; shadcn đổi theo bề rộng màn.</li>
        </>
      }
      shadcnMap={TEXTAREA_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Nhãn, gợi ý, bộ đếm không nằm trong Textarea (Figma showLabel, showHint, showCharacterCounter): dùng Field.</li>
          <li>Chiều cao Figma là chiều cao tối thiểu; ô cao dần theo chữ (trình duyệt chưa hỗ trợ thì giữ chiều cao này và kéo tay).</li>
          <li>Tay kéo là của trình duyệt (chỉ kéo dọc), không vẽ icon riêng như showResizeHandle.</li>
          <li>Không có prop state: hover, focus, khoá, chỉ đọc theo trạng thái thật của thẻ textarea.</li>
        </>
      }
    />
  )
}
