import BellIcon from "@healing-icons/react/outline/bell"
import GearIcon from "@healing-icons/react/outline/gear"
import LockIcon from "@healing-icons/react/outline/lock"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { ACCORDION_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionSize,
  type AccordionType,
} from "@/registry/healing/ui/accordion"
import { Link } from "@/registry/healing/ui/link"

export const metadata = docMetadata("/docs/components/accordion")

const TYPES: readonly AccordionType[] = ["divider", "card", "filled"]
const SIZES: readonly AccordionSize[] = ["sm", "md", "lg"]

const FAQ = [
  ["ship", "Bao lâu thì nhận được hàng?", "Đơn nội thành giao trong 24 giờ, tỉnh khác 2 đến 4 ngày làm việc."],
  ["return", "Đổi trả thế nào?", "Đổi trả miễn phí trong 30 ngày nếu sản phẩm còn nguyên tem."],
  ["pay", "Có trả góp không?", "Có, qua thẻ tín dụng của 12 ngân hàng, kỳ hạn 3 đến 12 tháng."],
] as const

const ROOT_PROPS = [
  ["type", "divider · card · filled", "divider"],
  ["size", "sm · md · lg (chữ Text sm, md, lg)", "sm"],
  ["multiple", "boolean: cho mở nhiều mục cùng lúc", "false"],
  ["defaultValue, value, onValueChange", "mục đang mở (mảng value của AccordionItem)", "[]"],
  ["hiddenUntilFound", "boolean: Ctrl F tìm thấy chữ trong mục đóng thì tự mở", "false"],
] as const

const ITEM_PROPS = [
  ["value", "khoá của mục", "tự sinh"],
  ["disabled", "boolean: khoá mục", "false"],
] as const

const TRIGGER_PROPS = [
  ["children", "tiêu đề; xuống dòng, không cắt", "không có"],
  ["icon", "icon đầu (trang trí); nội dung tự lùi thẳng cột tiêu đề", "không có"],
  ["headingLevel", "2 đến 6: cấp heading bọc nút", "3"],
] as const

const CONTENT_PROPS = [["children", "câu trả lời: chữ, Link, Button, danh sách", "không có"]] as const

const CODE = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

<Accordion type="card" size="md" defaultValue={["ship"]}>
  <AccordionItem value="ship">
    <AccordionTrigger>Bao lâu thì nhận được hàng?</AccordionTrigger>
    <AccordionContent>Đơn nội thành giao trong 24 giờ.</AccordionContent>
  </AccordionItem>
</Accordion>`

const COMPOSITION = `Accordion
└── AccordionItem
    ├── AccordionTrigger
    └── AccordionContent`

const COMPARE: readonly ComparisonItem[] = [
  ["accordion", "nhiều mục mở, đóng xếp dọc có tiêu đề (FAQ trong app, cài đặt dài)."],
  ["collapsible", "một vùng ẩn hiện bằng một nút, không có tiêu đề nhóm."],
  ["tabs", "các view ngang hàng, chỉ thấy một view mỗi lúc."],
]

function Faq({ type, size, label }: { type: AccordionType; size: AccordionSize; label?: string }) {
  return (
    <Accordion type={type} size={size} defaultValue={["ship"]} aria-label={label}>
      {FAQ.map(([v, q, a]) => (
        <AccordionItem key={v} value={v}>
          <AccordionTrigger>{q}</AccordionTrigger>
          <AccordionContent>{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default function AccordionPage() {
  return (
    <ComponentDoc
      slug="accordion"
      status="Stable"
      figmaNodeId="18842-532"
      description={
        <p>
          Nhóm mục xếp dọc, mỗi mục có tiêu đề mở, đóng phần nội dung bên dưới. Dùng cho FAQ trong app, nhóm cài đặt dài.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mỗi tiêu đề là heading (mặc định h3, cùng cấp trong nhóm) chứa button có aria-expanded, aria-controls; Enter, Space mở đóng.</li>
          <li>Tab đi qua các tiêu đề và nội dung đang mở. Base UI bản hiện tại bỏ phím mũi tên giữa tiêu đề (APG ghi là tuỳ chọn).</li>
          <li>Nội dung có role region và aria-labelledby trỏ về tiêu đề. Icon đầu và mũi tên là trang trí.</li>
          <li>Trượt chiều cao 200 ms; giảm chuyển động thì mở đóng ngay. Không lồng accordion trong nội dung.</li>
        </>
      }
      comparison={<ComparisonList current="accordion" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="type" title="Type" note="divider: mục liền nhau, ngăn bằng viền dưới. card: thẻ viền nền bg-primary. filled: thẻ nền bg-secondary, chỉ đặt trên nền bg-primary. card, filled cách nhau 8.">
            <div className="flex max-w-(--width-xl) flex-col gap-3xl">
              {TYPES.map((t) => (
                <div key={t} className="flex flex-col gap-md">
                  <span className="font-mono text-xs text-tertiary">{t}</span>
                  <Faq type={t} size="sm" />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm: Text sm, icon 16, padding 8. md: Text md, icon 20, padding 12. lg: Text lg, icon 24, padding 16, thẻ bo radius-2xl.">
            <div className="flex max-w-(--width-xl) flex-col gap-3xl">
              {SIZES.map((z) => (
                <div key={z} className="flex flex-col gap-md">
                  <span className="font-mono text-xs text-tertiary">{z}</span>
                  <Faq type="card" size={z} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="icon" title="Icon đầu và hành động" note="icon ở AccordionTrigger; nội dung tự lùi thẳng cột tiêu đề. Nội dung có thể chứa Link, Button. multiple cho mở nhiều mục.">
            <div className="max-w-(--width-xl)">
              <Accordion type="divider" size="md" multiple defaultValue={["general", "security"]}>
                <AccordionItem value="general">
                  <AccordionTrigger icon={<GearIcon />}>Chung · 4 mục</AccordionTrigger>
                  <AccordionContent>Ngôn ngữ, múi giờ, định dạng ngày và đơn vị tiền tệ.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="security">
                  <AccordionTrigger icon={<LockIcon />}>Bảo mật · 2 mục</AccordionTrigger>
                  <AccordionContent>
                    Xác thực hai lớp đang tắt. <Link href="#icon">Bật ngay</Link>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="notify">
                  <AccordionTrigger icon={<BellIcon />}>Thông báo · 6 mục</AccordionTrigger>
                  <AccordionContent>Email, đẩy trên điện thoại và tin trong app.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="disabled ở AccordionItem khoá mục đó.">
            <div className="max-w-(--width-xl)">
              <Accordion type="filled" size="sm">
                <AccordionItem value="a">
                  <AccordionTrigger>Gói hiện tại</AccordionTrigger>
                  <AccordionContent>Pro, gia hạn ngày 1 hằng tháng.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="b" disabled>
                  <AccordionTrigger>Hoá đơn doanh nghiệp</AccordionTrigger>
                  <AccordionContent>Chỉ có ở gói Business.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Accordion", rows: ROOT_PROPS },
        { name: "AccordionItem", rows: ITEM_PROPS },
        { name: "AccordionTrigger", rows: TRIGGER_PROPS },
        { name: "AccordionContent", rows: CONTENT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Có type (divider, card, filled) và size theo Figma ở Accordion; mục lấy theo nhóm.</li>
          <li>AccordionTrigger có icon và headingLevel; shadcn cố định h3, không icon đầu.</li>
          <li>Mũi tên ở bên phải xoay 180 độ khi mở như shadcn; nội dung lùi theo icon đầu và chevron như Figma.</li>
        </>
      }
      shadcnMap={ACCORDION_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma có hai set (Accordion, Accordion item); code một file với phần con, type và size đặt ở Accordion.</li>
          <li>state hover, focused, disabled là trạng thái thật của trình duyệt, không thành prop.</li>
          <li>Mũi tên dùng chevron-down (bộ icon chưa có chevron-down-small) xoay khi mở.</li>
        </>
      }
    />
  )
}
