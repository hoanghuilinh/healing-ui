import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TraceDemo, TraceNested, TraceStates } from "@/components/TraceDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TRACE_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/trace")

const LINE = [
  ["status", "không đặt (đã xong) · running · error · pending", "đã xong"],
  ["...props", "thuộc tính của span", ""],
] as const
const COLLAPSIBLE = [
  ["open, defaultOpen, onOpenChange", "như Collapsible", "đóng"],
  ["disabled", "khoá, dòng không mở được", "false"],
] as const
const CONTENT = [
  [
    "keepMounted",
    "giữ nội dung khi đóng: dòng con giữ trạng thái mở, tìm trong trang vẫn thấy",
    "false",
  ],
] as const
const OTHER = [
  ["Trace", "khung xếp dọc; lồng được trong TraceCollapsibleContent", ""],
  ["TraceIcon", "ô 16, aria-hidden", ""],
  ["TraceTitle", "câu mô tả; dài thì cắt một dòng", ""],
  [
    "TraceDescription",
    "thông tin phụ: thời gian, số tệp; không bao giờ bị cắt",
    "",
  ],
  ["TraceCollapsibleTrigger", "bọc TraceLine thành nút, tự thêm mũi tên", ""],
] as const

const CODE = `import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import SquareTerminalIcon from "@healing-icons/react/outline/square-terminal"
import { CodeBlock } from "@/components/ui/code-block"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

<Trace>
  <TraceLine>
    <TraceIcon>
      <MagnifierIcon />
    </TraceIcon>
    <TraceTitle>Searched the code for cacheKey</TraceTitle>
    <TraceDescription>4 results</TraceDescription>
  </TraceLine>
  <TraceCollapsible defaultOpen>
    <TraceCollapsibleTrigger>
      <TraceLine>
        <TraceIcon>
          <SquareTerminalIcon />
        </TraceIcon>
        <TraceTitle>Ran pnpm test cache</TraceTitle>
      </TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>
      <CodeBlock size="sm" wrap language="terminal" code="12 passed (1.8s)" />
    </TraceCollapsibleContent>
  </TraceCollapsible>
</Trace>`

const COMPOSITION = `Trace
├── TraceLine (status)
│   ├── TraceIcon
│   ├── TraceTitle
│   └── TraceDescription
└── TraceCollapsible
    ├── TraceCollapsibleTrigger
    │   └── TraceLine
    └── TraceCollapsibleContent
        └── nội dung bất kỳ, hoặc Trace lồng nhau`

const COMPARE: readonly ComparisonItem[] = [
  ["timeline", "lịch sử sự kiện cho người đọc, có ngày giờ."],
  ["steps", "quy trình người dùng tự đi qua."],
  ["marker", "nhãn ngăn hoặc trạng thái giữa hội thoại, không mở ra chi tiết."],
  [
    "accordion",
    "nội dung chính của trang chia thành mục, ví dụ câu hỏi thường gặp.",
  ],
]

export default function TracePage() {
  return (
    <ComponentDoc
      slug="trace"
      status="Stable"
      description={
        <p>
          Các dòng ngắn kể việc trợ lý AI đã làm: tìm, đọc, chạy lệnh. Dòng có
          chi tiết thì mở ra tại chỗ. Là nền của các mẫu Reasoning, Task, Tool,
          Terminal và những mẫu khác trong nhóm AI Elements.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded và aria-controls; Enter, Space
            mở và đóng, focus ở lại trên nút.
          </li>
          <li>
            Icon trang trí (aria-hidden): trạng thái phải nằm trong câu chữ.
            Đang chạy viết &quot;Running…&quot;, đã xong viết &quot;Ran…&quot;,
            hỏng viết &quot;Failed to…&quot;.
          </li>
          <li>
            Dòng là liên kết: bọc TraceLine trong thẻ a, Trace tự thêm vòng
            focus và màu khi rê chuột.
          </li>
          <li>
            Trace không tự đọc thay đổi. Danh sách cập nhật ít thì đặt
            aria-live=&quot;polite&quot;; đừng đặt khi mỗi giây đổi nhiều lần.
          </li>
          <li>
            Mũi tên và màu chỉ chuyển động khi người dùng không bật giảm chuyển
            động.
          </li>
        </>
      }
      comparison={<ComparisonList current="trace" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <TraceDemo />
            </div>
          </Section>
          <Section
            level={3}
            id="states"
            title="Trạng thái"
            note="Màu đổi theo status; câu chữ đổi theo thì."
          >
            <div className="w-full max-w-(--width-xl)">
              <TraceStates />
            </div>
          </Section>
          <Section
            level={3}
            id="nested"
            title="Lồng nhau"
            note="Trace trong phần mở ra của một dòng khác. Câu dài bị cắt bằng dấu ba chấm."
          >
            <div className="w-full max-w-(--width-xs)">
              <TraceNested />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "TraceLine", rows: LINE },
        { name: "TraceCollapsible", rows: COLLAPSIBLE },
        { name: "TraceCollapsibleContent", rows: CONTENT },
        { name: "Các phần khác", rows: OTHER },
      ]}
      shadcnMap={TRACE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>Cùng tên phần và props.</li>
          <li>
            Dòng đang chạy không có ánh sáng chạy trên chữ: chữ đậm màu hơn và
            thường đi với Spinner, độ tương phản giữ nguyên.
          </li>
        </>
      }
    />
  )
}
