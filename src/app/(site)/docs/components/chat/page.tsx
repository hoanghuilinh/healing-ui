import { ChatDemo } from "@/components/ai-elements/chat"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/chat")

const COMPOSITION = `khung cao cố định, xếp dọc
├── MessageScrollerProvider · MessageScroller
│   └── MessageScrollerItem (mỗi lượt) · AssistantMessage
└── PromptInput`

const COMPARE: readonly ComparisonItem[] = [
  ["message", "trò chuyện giữa người với người."],
  ["assistant-message", "chỉ một lượt hội thoại."],
  ["prompt-input", "chỉ ô nhập lời nhắc."],
]

const ROWS = [
  ["MessageScroller", "khung cuộn: neo lượt mới, nút về cuối", ""],
  ["AssistantMessage", 'một lượt; status="pending" khi chưa có chữ', ""],
  [
    "PromptInput",
    'ô nhập; PromptInputSubmit status="streaming" và onStop để dừng',
    "",
  ],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="chat"
      status="Stable"
      parts={["message-scroller", "assistant-message", "prompt-input"]}
      description={
        <p>
          Khung trò chuyện đủ phần với trợ lý: hội thoại cuộn theo câu trả lời
          đang viết, ô nhập có gửi và dừng.
        </p>
      }
      usage={demoSource("chat")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Vùng cuộn có tên, nhận focus và cuộn bằng phím; mỗi lượt là article
            có tên &quot;You said&quot;, &quot;Assistant said&quot;.
          </li>
          <li>
            Enter gửi, Shift và Enter xuống dòng; khi đang trả lời, nút Gửi
            thành nút Dừng.
          </li>
          <li>
            Khung cuộn tới lượt mới, nhưng không kéo người đang đọc phần cũ về
            cuối.
          </li>
        </>
      }
      comparison={<ComparisonList current="chat" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ChatDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          shadcn ghép Message Scroller, Message, Bubble và Input Group; Healing
          có sẵn Assistant message và Prompt input nên ghép ngắn hơn.
        </li>
      }
    />
  )
}
