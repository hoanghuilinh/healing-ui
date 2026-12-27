import Link from "next/link"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { ConversationDemo, StatesDemo } from "@/components/AssistantMessageDemos"
import { docMetadata } from "@/lib/page-metadata"
import { ASSISTANT_MESSAGE_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/assistant-message")

const MESSAGE_PROPS = [
  ["from", "user (bong bóng canh phải, rộng tối đa 560) · assistant (chữ trần rộng hết cột)", ""],
  ["status", "default · pending (đang gửi, đang nghĩ) · streaming (chữ đang chạy tới, chưa hiện hàng hành động) · error", "default"],
  ["children", "chữ và nội dung tuỳ ý (Code block, danh sách, ảnh)", ""],
  ["actions", "hàng hành động (AssistantMessageActions)", ""],
  ["branch", "AssistantMessageBranch, đứng trước hàng hành động", ""],
  ["sendingText, thinkingText, errorText", "chữ trạng thái", '"Sending…", "Thinking…", "Something went wrong."'],
  ["onRetry, retryLabel", "nút Retry khi error", '"Retry"'],
  ["label", "tên ẩn của lượt", '"You said", "Assistant said"'],
] as const
const BRANCH_PROPS = [
  ["current, count", "phiên bản đang xem (từ 1) và tổng số", ""],
  ["onPrevious, onNext", "nút trước, sau; tự khoá ở đầu, cuối", ""],
  ["previousLabel, nextLabel, formatLabel", "tên đọc", '"Previous response", "Next response", "Response 1 of 3"'],
] as const
const OTHER_PROPS = [
  ["AssistantConversation", "khung hội thoại role log, aria-live polite (chỉ phần thêm vào)", ""],
  ["AssistantMessageActions", "role toolbar, tên \"Message actions\"; Tab vào một lần, ← → đi giữa các nút", ""],
  ["AssistantMessageAction", "Button utility xs tertiary (icon, accessibleLabel)", ""],
] as const

const CODE = `import CopyIcon from "@healing-icons/react/outline/copy"
import {
  AssistantConversation,
  AssistantMessage,
  AssistantMessageAction,
  AssistantMessageActions,
} from "@/components/ui/assistant-message"

<AssistantConversation>
  <AssistantMessage from="user">Healing UI là gì?</AssistantMessage>
  <AssistantMessage
    from="assistant"
    actions={
      <AssistantMessageActions>
        <AssistantMessageAction icon={<CopyIcon />} accessibleLabel="Copy" />
      </AssistantMessageActions>
    }
  >
    <p>Healing UI là thư viện component…</p>
  </AssistantMessage>
</AssistantConversation>`

const COMPOSITION = `AssistantConversation (role log)
└── AssistantMessage (article: from, status)
    ├── nội dung (bong bóng user · chữ trần assistant) · Thinking…
    ├── dòng trạng thái (Sending… · lỗi + Retry)
    └── toolbar
        ├── AssistantMessageBranch (group: ‹ 1/3 ›)
        └── AssistantMessageActions (toolbar: AssistantMessageAction, Toggle)`

const COMPARE: readonly ComparisonItem[] = [
  ["assistant-message", "khung chat với trợ lý AI: câu trả lời tạo lại, đánh giá được."],
  ["message", "nhắn tin giữa người với người: avatar, tên, giờ, cảm xúc."],
  ["prompt-input", "ô nhập lời nhắc phía dưới hội thoại."],
]

export default function AssistantMessagePage() {
  return (
    <ComponentDoc
      slug="assistant-message"
      status="Stable"
      figmaNodeId="18368-1931"
      description={<p>Một lượt trong hội thoại với trợ lý AI: lời nhắc của người dùng (bong bóng) hoặc câu trả lời của trợ lý (chữ trần), kèm hàng hành động và chuyển phiên bản trả lời.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung hội thoại role log (aria-live polite, aria-relevant additions); mỗi lượt là article có tên ẩn &quot;You said&quot;, &quot;Assistant said&quot;.</li>
          <li>pending, streaming: aria-busy trên lượt đó để trình đọc màn hình không đọc từng chữ. Trả lời xong thì báo một câu ngắn trong vùng role status đặt ngoài khung hội thoại, như block Assistant 01.</li>
          <li>Thích, không thích là Toggle (aria-pressed); các nút chỉ icon có tên và tooltip.</li>
          <li>Hàng hành động luôn hiện, là role=&quot;toolbar&quot;: Tab vào nút đầu, ← → đi giữa các nút (hết hàng thì quay vòng), Home, End tới hai đầu, Tab lần nữa là rời hàng.</li>
          <li>Lỗi có icon và chữ (role alert), nút Retry có tên rõ.</li>
          <li>Đổi phiên bản: nhóm &quot;Response versions&quot;, đọc &quot;Response 2 of 3&quot; khi đổi; nút đầu, cuối bị khoá.</li>
          <li>Câu truyền thẳng vào đọc và canh theo ngôn ngữ của chính nó, mỗi đoạn một chiều. Nội dung Markdown thì đặt <code>dir=&quot;auto&quot;</code> ở từng đoạn, xem <Link href="/docs/rtl#own" className="text-brand-secondary underline underline-offset-2">Right to left</Link>.</li>
        </>
      }
      comparison={<ComparisonList current="assistant-message" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="conversation" title="Hội thoại" note="Bấm Regenerate để có phiên bản 2/2, rồi chuyển qua lại.">
            <ConversationDemo />
          </Section>
          <Section level={3} id="states" title="Trạng thái" note="user: Sending…, lỗi chữ xs; assistant: Thinking… icon sparkle, lỗi chữ sm.">
            <StatesDemo />
          </Section>
        </>
      }
      api={[
        { name: "AssistantMessage", rows: MESSAGE_PROPS },
        { name: "AssistantMessageBranch", rows: BRANCH_PROPS },
        { name: "Phần con khác", rows: OTHER_PROPS },
      ]}
      shadcnMap={ASSISTANT_MESSAGE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn ghép lượt trò chuyện với trợ lý từ Message, Bubble, Button (mẫu Message của AI Elements). Healing làm sẵn thành một component theo Figma: from, status (đang chờ, đang viết, lỗi), nút thử lại.</li>
          <li>Tên là Assistant message vì Message của Healing dành cho chat người với người.</li>
          <li>Chuyển phiên bản trả lời: mẫu của shadcn không có. AssistantMessageBranch chỉ là thanh chuyển (current, count), nơi dùng tự chọn nội dung.</li>
        </>
      }
      figmaDiff={
        <>
          <li>role là from (tránh trùng thuộc tính role của HTML). showActions, showBranch, showContent: truyền actions, branch, children.</li>
          <li>Thêm AssistantConversation (role log) theo ghi chú A11y của Figma.</li>
          <li>status streaming là phần thêm trong code: Figma chỉ vẽ lúc đang nghĩ và lúc trả lời xong.</li>
          <li>Icon Thích, Không thích là 20 như các nút cùng hàng (Figma vẽ 16 vì Toggle xs dùng icon 16).</li>
        </>
      }
    />
  )
}
