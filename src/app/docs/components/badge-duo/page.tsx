import type { Metadata } from "next"

import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { BADGE_DUO_COLORS, BadgeDuo } from "@/registry/healing/ui/badge-duo"

export const metadata: Metadata = { title: "Badge duo" }

const PROPS = [
  ["label", "Phần trái, có màu, hiển thị viết hoa (bắt buộc)", ""],
  ["value", "Phần phải, nền trắng, font mono (bắt buộc)", ""],
  ["color", "brand · error · success · gray", "brand"],
] as const

const CODE = `import { BadgeDuo } from "@/components/ui/badge-duo"

<BadgeDuo label="Coverage" value="100%" />
<BadgeDuo label="Lỗi" value="3" color="error" />
<BadgeDuo label="Version" value="2.1.0" color="gray" />`

const EXAMPLES = [
  ["Coverage", "100%", "success"],
  ["Build", "passing", "brand"],
  ["Lỗi", "3", "error"],
  ["Version", "2.1.0", "gray"],
] as const

export default function BadgeDuoPage() {
  return (
    <ComponentDoc
      slug="badge-duo"
      status="Stable"
      figmaNodeId="13866-11440"
      description={
        <p>
          Badge hai phần: nhãn có màu và giá trị, chung một viền. Dùng cho cặp
          nhãn và giá trị ngắn.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            Hai phần đọc liền thành một cụm (Coverage 100%); không có phần trang
            trí.
          </li>
          <li>
            Viết hoa chỉ là kiểu chữ: trình đọc màn hình đọc chữ gốc, không đánh
            vần từng chữ cái.
          </li>
          <li>Màu nhãn chỉ bổ trợ, không mang nghĩa riêng (WCAG 1.4.1).</li>
        </>
      }
      comparison={
        <li>
          Badge duo (cặp nhãn và giá trị, như shield trên README) khác Badge
          (một nhãn trạng thái) và Badge group (nhãn kèm thông điệp, bấm được).
        </li>
      }
      examples={
        <>
          <Section
            level={3}
            id="color"
            title="Color"
            note="Nhãn nền utility 50, viền 200, chữ 700; gray nền 100, viền 300 để nhãn tách khỏi phần giá trị (nền bg-primary)."
          >
            <div className="flex flex-wrap items-center gap-xl">
              {BADGE_DUO_COLORS.map((c) => (
                <span key={c} className="flex items-center gap-sm text-sm">
                  <BadgeDuo color={c} label="Label" value="100%" />
                  {c}
                </span>
              ))}
            </div>
          </Section>
          <Section
            level={3}
            id="examples-list"
            title="Ví dụ"
            note="Một cỡ, cao 20 px. Giá trị dùng font mono cho số thẳng cột."
          >
            <div className="flex flex-wrap items-center gap-md">
              {EXAMPLES.map(([l, v, c]) => (
                <BadgeDuo key={l} label={l} value={v} color={c} />
              ))}
            </div>
          </Section>
        </>
      }
      api={[{ name: "BadgeDuo", rows: PROPS }]}
      figmaDiff={
        <>
          <li>
            Viền 1 px vẽ bằng outline lệch vào trong (Figma: stroke trong), nên
            chiều cao vẫn 20 px.
          </li>
          <li>
            Viết hoa bằng CSS (text style Uppercase/Text xs-Medium); chữ gốc
            giữ nguyên.
          </li>
        </>
      }
    />
  )
}
