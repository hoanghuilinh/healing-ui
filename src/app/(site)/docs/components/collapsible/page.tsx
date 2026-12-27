import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { COLLAPSIBLE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/healing/ui/collapsible"

export const metadata = docMetadata("/docs/components/collapsible")

const ROOT_PROPS = [
  ["defaultOpen", "boolean: mở sẵn (không điều khiển)", "false"],
  ["open, onOpenChange", "điều khiển từ ngoài", "không có"],
  ["disabled", "boolean: khoá nút mở", "false"],
] as const

const TRIGGER_PROPS = [
  ["render", "phần tử thay nút mặc định, thường là <Button />", "<button>"],
  ["children", "chữ, icon của nút; icon xoay bằng group-data-panel-open", "không có"],
] as const

const CONTENT_PROPS = [
  ["keepMounted", "boolean: giữ nội dung trong DOM khi đóng", "false"],
  ["hiddenUntilFound", "boolean: Ctrl F tìm thấy chữ trong phần đóng thì tự mở", "false"],
  ["className", "khoảng cách, nền của phần nội dung", "không có"],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger render={<Button hierarchy="tertiary" />}>
    Chi tiết
  </CollapsibleTrigger>
  <CollapsibleContent>Nội dung ẩn hiện.</CollapsibleContent>
</Collapsible>`

const COMPOSITION = `Collapsible
├── CollapsibleTrigger
└── CollapsibleContent`

const COMPARE: readonly ComparisonItem[] = [
  ["collapsible", "một vùng ẩn hiện bằng một nút."],
  ["accordion", "nhiều mục ẩn hiện xếp chồng, có tiêu đề và phím mũi tên giữa các mục."],
  ["popover", "nội dung nổi đè lên trang, không đẩy bố cục."],
]

const CHEVRON = "transition-transform duration-200 motion-reduce:transition-none group-data-panel-open:rotate-180"

export default function CollapsiblePage() {
  return (
    <ComponentDoc
      slug="collapsible"
      status="Stable"
      description={
        <p>
          Một nút mở, đóng một vùng nội dung ngay dưới nó (Disclosure theo APG). Là nền cho Accordion, Sidebar, Tree
          view.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>CollapsibleTrigger là button có aria-expanded và aria-controls trỏ tới nội dung (Base UI); Enter, Space mở đóng.</li>
          <li>Chữ nút nói rõ thứ được mở; icon mũi tên chỉ trang trí.</li>
          <li>Trượt chiều cao 200 ms; người dùng bật giảm chuyển động thì mở đóng ngay.</li>
          <li>hiddenUntilFound cho phép tìm chữ bằng Ctrl F trong phần đang đóng.</li>
        </>
      }
      comparison={<ComparisonList current="collapsible" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Nút là Button tertiary; mũi tên xoay khi mở.">
            <Collapsible className="flex max-w-(--width-md) flex-col gap-md">
              <CollapsibleTrigger
                className="group self-start"
                render={<Button hierarchy="tertiary" size="sm" iconTrailing={<ChevronDownIcon className={CHEVRON} />} />}
              >
                Điều khoản thanh toán
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="text-sm text-secondary">
                  Hoá đơn gửi ngày 1 hằng tháng, hạn thanh toán 14 ngày. Trả trễ không tính phí trong 3 ngày đầu.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </Section>

          <Section level={3} id="default-open" title="Mở sẵn" note="defaultOpen; nội dung là danh sách có khung.">
            <Collapsible defaultOpen className="flex max-w-(--width-md) flex-col gap-md">
              <div className="flex items-center justify-between gap-md">
                <span className="text-sm font-semibold text-primary">3 tệp đính kèm</span>
                <CollapsibleTrigger
                  className="group"
                  render={<Button hierarchy="secondary" size="sm" iconTrailing={<ChevronDownIcon className={CHEVRON} />} />}
                >
                  Tệp
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent>
                <ul className="flex flex-col gap-xs rounded-md border border-secondary p-lg text-sm text-secondary">
                  <li>hop-dong.pdf</li>
                  <li>bao-gia.xlsx</li>
                  <li>logo.svg</li>
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="disabled khoá nút mở.">
            <Collapsible disabled className="flex flex-col gap-md">
              <CollapsibleTrigger
                className="group self-start"
                render={<Button hierarchy="tertiary" size="sm" iconTrailing={<ChevronDownIcon className={CHEVRON} />} />}
              >
                Tuỳ chọn nâng cao
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="text-sm text-secondary">Không mở được.</p>
              </CollapsibleContent>
            </Collapsible>
          </Section>
        </>
      }
      api={[
        { name: "Collapsible", rows: ROOT_PROPS },
        { name: "CollapsibleTrigger", rows: TRIGGER_PROPS },
        { name: "CollapsibleContent", rows: CONTENT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Tên và phần con giống shadcn. CollapsibleContent có sẵn trượt chiều cao (shadcn để trống style).</li>
        </>
      }
      shadcnMap={COLLAPSIBLE_SHADCN_MAP}
    />
  )
}
