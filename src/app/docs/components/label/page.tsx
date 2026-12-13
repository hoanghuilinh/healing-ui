import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { LABEL_SHADCN_MAP } from "@/lib/shadcn-map"
import { Badge } from "@/registry/healing/ui/badge"
import { Label } from "@/registry/healing/ui/label"

export const metadata: Metadata = { title: "Label" }

const SIZES = ["sm", "md", "lg"] as const

// Demo dùng thẻ input của trình duyệt gắn token (chỉ để thấy nhãn nối với ô).
// Khi Input, Checkbox, Field xong thì đổi sang component thật.
const INPUT =
  "w-full max-w-80 rounded-md bg-primary px-md py-sm text-md text-primary shadow-xs inset-ring inset-ring-(--color-border-primary) disabled:bg-disabled-subtle disabled:text-disabled"
const CHECK = "peer size-4 shrink-0 accent-(--color-bg-brand-solid)"

const PROPS = [
  ["size", "sm · md · lg: chữ Text sm, md, lg Medium (cao 20, 24, 28)", "sm"],
  ["required", "boolean: dấu * (aria-hidden); control vẫn phải mang required", "false"],
  ["subtext", 'ReactNode: chữ phụ, ví dụ "(Optional)"; không dùng cùng required', "không có"],
  ["badge", "ReactNode: Badge sau nhãn, nên cùng size với Label", "không có"],
  ["surface", "default · on-brand (nền bg-brand-section)", "default"],
  ["htmlFor", "string: id của control", "không có"],
] as const

const CODE = `import { Label } from "@/components/ui/label"

<Label htmlFor="email" required>Email</Label>
<input id="email" type="email" required />

<Label htmlFor="company" subtext="(Optional)">Company</Label>`

const COMPARE: readonly ComparisonItem[] = [
  ["label", "nhãn của một control (ô nhập, Checkbox, Radio, Switch)."],
  ["field", "trường đầy đủ: nhãn, control, chữ gợi ý, lỗi; nhãn trong Field là FieldLabel, cùng kiểu với Label."],
  ["checkbox-group", "nhãn của cả nhóm lựa chọn là legend của fieldset (FieldLegend), không dùng Label."],
]

export default function LabelPage() {
  return (
    <ComponentDoc
      slug="label"
      status="Aligned"
      figmaNodeId="17224-2793"
      description={
        <p>
          Nhãn của trường nhập và của lựa chọn (Checkbox, Radio, Switch): chữ nhãn, dấu * bắt buộc, chữ phụ
          và Badge. Nhãn là tên đọc của control.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Thẻ label: nối control bằng htmlFor (hoặc bọc control bên trong); bấm nhãn là focus control.</li>
          <li>
            Dấu * là aria-hidden. Control phải mang required (hoặc aria-required); nên có chú thích &quot;*
            bắt buộc&quot; ở đầu form.
          </li>
          <li>Chữ phụ và Badge nằm trong thẻ label nên được đọc kèm tên (Company, Optional).</li>
          <li>
            Help icon (nút) và Link (liên kết) không đặt trong Label: đặt cạnh Label, cùng hàng tiêu đề của
            Field.
          </li>
          <li>
            Khoá: control mang disabled; màu nhãn nhạt chỉ để nhìn, không thay cho trạng thái. on-brand đạt
            4,5:1 trên bg-brand-section ở sáng và tối (pnpm tokens:contrast).
          </li>
        </>
      }
      comparison={<ComparisonList current="label" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="sm (mặc định), md, lg; khớp cỡ của Input, Select.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((s) => (
                <div key={s} className="flex flex-col gap-sm">
                  <Label size={s} htmlFor={`size-${s}`}>
                    Email ({s})
                  </Label>
                  <input id={`size-${s}`} type="email" className={INPUT} placeholder="olivia@untitledui.com" />
                </div>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="required"
            title="Bắt buộc và chữ phụ"
            note="required hiện dấu *; subtext cho trường không bắt buộc. Không dùng cùng nhau."
          >
            <div className="flex flex-col gap-xl">
              <div className="flex flex-col gap-sm">
                <Label htmlFor="req-email" required>
                  Email
                </Label>
                <input id="req-email" type="email" required className={INPUT} />
              </div>
              <div className="flex flex-col gap-sm">
                <Label htmlFor="opt-company" subtext="(Optional)">
                  Company
                </Label>
                <input id="opt-company" className={INPUT} />
              </div>
            </div>
          </Section>

          <Section level={3} id="badge" title="Có Badge" note="Badge cùng size với Label, đứng sau nhãn.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((s) => (
                <div key={s} className="flex flex-col gap-sm">
                  <Label
                    size={s}
                    htmlFor={`badge-${s}`}
                    badge={
                      <Badge size={s} type="outline-pill" color="gray">
                        Beta
                      </Badge>
                    }
                  >
                    API key
                  </Label>
                  <input id={`badge-${s}`} className={INPUT} />
                </div>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="option"
            title="Nhãn của lựa chọn"
            note="Control đứng trước nhãn: khoá control (disabled) là nhãn tự đổi sang text-disabled. Nhãn chiếm hết hàng khi control nằm bên phải."
          >
            <div className="flex max-w-96 flex-col gap-lg">
              <div className="flex items-center gap-md">
                <input id="opt-remember" type="checkbox" className={CHECK} />
                <Label htmlFor="opt-remember">Remember me</Label>
              </div>
              <div className="flex items-center gap-md">
                <input id="opt-disabled" type="checkbox" disabled className={CHECK} />
                <Label htmlFor="opt-disabled" subtext="(Coming soon)">
                  Sync contacts
                </Label>
              </div>
              <div className="flex items-center gap-md">
                <Label htmlFor="opt-notify" className="flex-1">
                  Email notifications
                </Label>
                <input id="opt-notify" type="checkbox" role="switch" className={CHECK} />
              </div>
            </div>
          </Section>

          <Section
            level={3}
            id="invalid"
            title="Trong trường đang lỗi"
            note="Khung chứa có data-invalid (Field sẽ tự đặt): dấu * đổi sang text-error-primary."
          >
            <div data-invalid="" className="flex flex-col gap-sm">
              <Label htmlFor="inv-email" required>
                Email
              </Label>
              <input
                id="inv-email"
                type="email"
                required
                aria-invalid="true"
                aria-describedby="inv-email-error"
                defaultValue="olivia@"
                className={`${INPUT} inset-ring-(--color-border-error)`}
              />
              <p id="inv-email-error" className="text-sm text-error-primary">
                Email chưa đúng định dạng.
              </p>
            </div>
          </Section>

          <Section
            level={3}
            id="on-brand"
            title="Trên nền brand"
            note="surface=&quot;on-brand&quot; cho nhãn trên bg-brand-section (hero, CTA)."
          >
            <div className="flex flex-col gap-lg rounded-xl bg-brand-section p-3xl">
              <div className="flex flex-col gap-sm">
                <Label surface="on-brand" htmlFor="brand-email" required>
                  Email
                </Label>
                <input id="brand-email" type="email" required className={INPUT} />
              </div>
              <div className="flex flex-col gap-sm">
                <Label surface="on-brand" htmlFor="brand-name" subtext="(Optional)">
                  Name
                </Label>
                <input id="brand-name" className={INPUT} />
              </div>
            </div>
          </Section>
        </>
      }
      api={[{ name: "Label", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có prop size (sm, md, lg theo Figma), chiều cao dòng 20, 24, 28 thay cho leading-none để thẳng hàng với Checkbox, Radio, Switch.</li>
          <li>Màu chữ text-secondary (shadcn kế thừa màu trang); khoá thì chữ text-disabled thay cho mờ 50%.</li>
          <li>Có sẵn dấu * (required), chữ phụ (subtext), Badge (badge) và nền on-brand.</li>
        </>
      }
      shadcnMap={LABEL_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Không có prop invalid: dấu * đổi màu khi Label nằm trong Field đang lỗi (data-invalid).</li>
          <li>Không có prop state: khoá đọc từ control đứng trước hoặc Field bị khoá.</li>
          <li>Không có prop wrap: nhãn chiếm hết hàng khi khung cha cho nó giãn (className=&quot;flex-1&quot;).</li>
          <li>showHelpIcon, showLink không có: Help icon và Link đặt cạnh Label (làm cùng Field, Tooltip, Link).</li>
          <li>Tên: Figma .Label (base nội bộ), code phát hành Label.</li>
        </>
      }
    />
  )
}
