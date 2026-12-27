import { ReasoningDemo } from "@/components/ai-elements/reasoning"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/reasoning")

const COMPOSITION = `Trace
└── TraceCollapsible open={open ?? thinking}
    ├── TraceCollapsibleTrigger · TraceLine
    └── TraceCollapsibleContent (các đoạn suy nghĩ)`

const COMPARE: readonly ComparisonItem[] = [
  ["chain-of-thought", "các bước rời nhau, mỗi bước một kết quả."],
  ["assistant-message", 'chỉ báo "Thinking…", không cho xem nội dung.'],
]

const ROWS = [
  [
    "running",
    'đang chạy: chữ text-secondary, viết thì hiện tại ("Running pnpm test")',
    "",
  ],
  [
    "(không đặt)",
    'đã xong: chữ text-tertiary, viết thì quá khứ ("Ran pnpm test")',
    "",
  ],
  ["error", 'hỏng: chữ text-error-primary ("Failed to run pnpm test")', ""],
  ["pending", 'chưa tới lượt: icon mờ ("Waiting to run pnpm test")', ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="reasoning"
      status="Stable"
      parts={["trace"]}
      description={
        <p>
          Phần suy nghĩ của trợ lý: tự mở khi đang nghĩ, tự thu khi trả lời;
          người dùng đã bấm thì giữ theo ý người dùng.
        </p>
      }
      usage={demoSource("reasoning")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dòng mở được là nút có aria-expanded; Enter, Space mở và đóng, focus
            ở lại trên nút.
          </li>
          <li>
            Icon trang trí (aria-hidden): trạng thái nằm trong câu chữ
            (&quot;Running…&quot;, &quot;Failed to…&quot;), không chỉ ở màu.
          </li>
          <li>
            Phần suy nghĩ không nằm trong vùng aria-live: trình đọc màn hình chỉ
            đọc câu trả lời.
          </li>
        </>
      }
      comparison={<ComparisonList current="reasoning" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ReasoningDemo />
            </div>
          </Section>
        </>
      }
      api={[
        {
          name: "TraceLine status",
          heads: ["status", "Khi nào và cách viết"],
          rows: ROWS,
        },
      ]}
      shadcnDiff={
        <li>
          Không có hiệu ứng ánh sáng chạy trên chữ như shadcn: dòng đang chạy
          đậm hơn, độ tương phản giữ nguyên.
        </li>
      }
    />
  )
}
