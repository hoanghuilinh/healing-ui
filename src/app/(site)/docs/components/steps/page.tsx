import FlagIcon from "@healing-icons/react/outline/flag"
import RocketIcon from "@healing-icons/react/outline/rocket"
import UserIcon from "@healing-icons/react/outline/user"
import UsersPlusIcon from "@healing-icons/react/outline/users-plus"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { STEPS_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Step, Steps } from "@/registry/healing/ui/steps"

export const metadata = docMetadata("/docs/components/steps")

const ITEMS = [
  ["Thông tin của bạn", "Tên và email"],
  ["Thông tin công ty", "Vài dòng về công ty"],
  ["Mời đồng đội", "Cùng làm việc với nhóm"],
  ["Kết nối mạng xã hội", "Chia sẻ bài lên tài khoản"],
] as const

const ICONS = [<UserIcon key="u" />, <FlagIcon key="f" />, <UsersPlusIcon key="p" />, <RocketIcon key="r" />]

const PROPS = [
  ["layout", "horizontal (icon trên, dưới 768 px xếp dọc) · vertical · line · inline · minimal", "horizontal"],
  ["indicator", "dot · number · icon (featured icon, truyền icon ở Step)", "dot"],
  ["size", "sm (icon 24, Text sm) · md (icon 32, Text md)", "sm"],
  ["current", "chỉ số bước hiện tại (0 là đầu): trước là complete, sau là incomplete", ""],
  ["aria-label", "tên danh sách", "\"Progress\""],
  ["connected", "layout minimal: false bỏ đường nối, icon cách 12 (md 16), canh giữa, có dòng tiến độ (Figma minimal-icons)", "true"],
  ["progressLabel", "dòng tiến độ của minimal không nối: (n, total) => ReactNode", "\"Step n of total\""],
  ["statusText", "chữ ẩn theo trạng thái: { complete, incomplete, error }", "\"completed\", \"not started\", \"error\""],
] as const

const PROPS_STEP = [
  ["title, description", "tiêu đề và mô tả", ""],
  ["status", "incomplete · complete · current · error: ghi đè current của Steps", ""],
  ["icon", "icon cho indicator=\"icon\"", ""],
  ["children", "nội dung dưới mô tả (layout vertical): ô nhập, nút", ""],
] as const

const CODE = `import { Step, Steps } from "@/components/ui/steps"

<Steps current={1} aria-label="Đăng ký">
  <Step title="Thông tin của bạn" description="Tên và email" />
  <Step title="Thông tin công ty" description="Vài dòng về công ty" />
  <Step title="Mời đồng đội" description="Cùng làm việc với nhóm" />
</Steps>`

const COMPOSITION = `Steps (ol; layout, indicator, size, current)
└── Step (li; title, description, status, icon; aria-current="step" ở bước hiện tại)
    ├── indicator (chấm, số, dấu tích, cảnh báo, featured icon; aria-hidden)
    ├── đường nối (aria-hidden)
    └── nội dung (children, layout vertical)`

const COMPARE: readonly ComparisonItem[] = [
  ["steps", "quy trình nhiều bước có thứ tự, người dùng biết đang ở bước nào."],
  ["progress", "phần trăm của một tác vụ (tải lên, hoàn thành hồ sơ)."],
  ["pagination", "các trang ngang hàng của một danh sách."],
  ["tabs", "các khung nhìn ngang hàng, không có thứ tự."],
]

function items(icons = false) {
  return ITEMS.map(([title, description], i) => (
    <Step key={title} title={title} description={description} icon={icons ? ICONS[i] : undefined} />
  ))
}

export default function StepsPage() {
  return (
    <ComponentDoc
      slug="steps"
      status="Stable"
      figmaNodeId="16828-2473"
      description={
        <p>
          Các bước của một quy trình (đăng ký, thanh toán, onboarding): bước đã xong và bước hiện tại màu brand, bước lỗi màu
          error, bước chưa tới xám. Năm layout theo Figma, chỉ báo bằng chấm, số hoặc featured icon.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Danh sách có thứ tự (ol) có tên (aria-label, mặc định &quot;Progress&quot;).</li>
          <li>Bước hiện tại aria-current=&quot;step&quot;; bước khác có chữ ẩn &quot;completed&quot;, &quot;not started&quot; hoặc &quot;error&quot;: màu và dấu tích không là tín hiệu duy nhất.</li>
          <li>Chỉ báo và đường nối aria-hidden; layout minimal giữ tiêu đề cho trình đọc màn hình.</li>
          <li>Bước không bấm được nên không nằm trong vòng Tab; cần quay lại bước trước thì đặt Link hoặc Button trong title.</li>
        </>
      }
      comparison={<ComparisonList current="steps" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="horizontal" title="Horizontal" note="icons-centered: icon trên, chữ canh giữa, các bước chia đều. Dưới 768 px tự xếp dọc như vertical.">
            <Steps current={1} aria-label="Đăng ký, ngang">
              {items()}
            </Steps>
          </Section>

          <Section level={3} id="number" title="Số" note="indicator number: bước xong hiện dấu tích, bước hiện tại số trên nền brand.">
            <Steps current={2} indicator="number" size="md" aria-label="Đăng ký, số">
              {items()}
            </Steps>
          </Section>

          <Section level={3} id="featured-icon" title="Featured icon" note="indicator icon: icon 20 trong khung 40 (md 24 trong 48); bước hiện tại nền utility-brand-100.">
            <Steps current={1} indicator="icon" aria-label="Đăng ký, icon">
              {items(true)}
            </Steps>
          </Section>

          <Section level={3} id="vertical" title="Vertical" note="icons-with-text: icon trái, đường nối dọc. children của bước hiện tại là nội dung form.">
            <Steps layout="vertical" current={1} aria-label="Đăng ký, dọc" className="max-w-100">
              <Step title="Thông tin của bạn" description="Tên và email" />
              <Step title="Thông tin công ty" description="Vài dòng về công ty">
                <div className="flex flex-col gap-xl">
                  <Field>
                    <FieldLabel>Tên công ty</FieldLabel>
                    <Input placeholder="Healing Studio" />
                  </Field>
                  <Button size="sm" className="self-start">
                    Tiếp tục
                  </Button>
                </div>
              </Step>
              <Step title="Mời đồng đội" description="Cùng làm việc với nhóm" />
            </Steps>
          </Section>

          <Section level={3} id="line" title="Line" note="text-with-line: thanh 4 px trên chữ; bước đã xong và hiện tại thanh brand.">
            <Steps layout="line" current={1} aria-label="Đăng ký, thanh">
              {items()}
            </Steps>
          </Section>

          <Section level={3} id="inline" title="Inline và minimal" note="inline (align-left): icon, tiêu đề, đường nối một hàng. minimal: chỉ icon, tiêu đề ẩn; connected={false} bỏ đường nối, thêm dòng &quot;Bước n trên tổng&quot; (Figma minimal-icons).">
            <div className="flex flex-col gap-4xl">
              <Steps layout="inline" current={1} aria-label="Đăng ký, một hàng">
                {items()}
              </Steps>
              <Steps layout="minimal" current={2} className="max-w-60" aria-label="Đăng ký, tối giản">
                {items()}
              </Steps>
              <Steps layout="minimal" connected={false} current={2} aria-label="Đăng ký, tối giản không nối">
                {items()}
              </Steps>
            </div>
          </Section>

          <Section level={3} id="error" title="Lỗi" note="status error: icon cảnh báo nền bg-error-solid, tiêu đề text-error-primary.">
            <Steps aria-label="Thanh toán">
              <Step status="complete" title="Giỏ hàng" description="2 sản phẩm" />
              <Step status="error" title="Thanh toán" description="Thẻ bị từ chối" />
              <Step title="Xác nhận" description="Kiểm tra đơn" />
            </Steps>
          </Section>
        </>
      }
      api={[
        { name: "Steps", rows: PROPS },
        { name: "Step", rows: PROPS_STEP },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Steps; tên theo Ant Design (Steps), tránh &quot;Stepper&quot; vì Apple HIG gọi nút tăng giảm số là Stepper.</li>
          <li>current tự tính trạng thái các bước như Ant; status ở Step để ghi đè (lỗi).</li>
        </>
      }
      shadcnMap={STEPS_SHADCN_MAP}
      figmaDiff={
        <>
          <li>layout của Figma đổi tên: icons-centered thành horizontal, icons-with-text thành vertical, text-with-line thành line, align-left thành inline, minimal-icons-connected thành minimal.</li>
          <li>type (icon, number, featured-icon, check) thành indicator (dot, number, icon); breakpoint tự theo màn hình.</li>
          <li>Bước hiện tại kiểu number-left: Figma để tiêu đề text-secondary, code dùng text-brand-secondary như mọi kiểu khác.</li>
          <li>minimal-icons (không nối) là layout minimal với connected=false, kèm chữ Bước n trên N (progressLabel).</li>
          <li>align-left (inline): đường nối dài 144 như Figma, khung hẹp hơn thì mọi đường nối ngắn lại đều nhau (tối thiểu 16).</li>
        </>
      }
    />
  )
}
