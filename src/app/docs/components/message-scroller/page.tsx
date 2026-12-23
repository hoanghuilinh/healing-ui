import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { MessageScrollerDemo } from "@/components/MessageScrollerDemos"
import { MESSAGE_SCROLLER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Message scroller" }

const PROVIDER = [
  ["initialScroll", "end (tin mới nhất) · start", "end"],
  ["autoScroll", "đi theo nội dung dài ra khi đang ở mép cuối", "true"],
  [
    "scrollPreviousItemPeek",
    "px của hàng trước còn thấy trên hàng neo mới",
    "64",
  ],
] as const
const VIEWPORT = [
  ["aria-label", "tên vùng cuộn (region, nhận Tab)", '"Conversation"'],
] as const
const ITEM = [
  ["messageId", "mã để scrollToItem nhảy tới", ""],
  ["scrollAnchor", "hàng mở đầu lượt: thêm mới thì đưa lên gần đỉnh", "false"],
] as const
const BUTTON = [
  ["direction", "end (về tin mới nhất) · start (về đầu)", "end"],
  ["accessibleLabel", "tên đọc", '"Scroll to end" · "Scroll to start"'],
] as const
const HOOK = [
  [
    "useMessageScroller()",
    "scrollToEnd, scrollToStart, scrollToItem(messageId), atEnd, atStart",
    "",
  ],
] as const

const CODE = `import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

<div className="h-[600px]">
  <MessageScrollerProvider>
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {messages.map((m) => (
            <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.role === "user"}>
              <Message sent={m.role === "user"} name={m.name}>{m.text}</Message>
            </MessageScrollerItem>
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  </MessageScrollerProvider>
</div>`

const COMPOSITION = `MessageScrollerProvider (initialScroll, autoScroll, scrollPreviousItemPeek)
└── MessageScroller
    ├── MessageScrollerViewport (region, cuộn)
    │   └── MessageScrollerContent (role=log)
    │       └── MessageScrollerItem (messageId, scrollAnchor): Message, Marker...
    └── MessageScrollerButton (direction)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "message-scroller",
    "khung cuộn của hội thoại: mở ở tin mới nhất, đi theo câu trả lời đang stream, neo lượt mới, nút về cuối.",
  ],
  [
    "scroll-area",
    "vùng cuộn chung có thanh cuộn tuỳ biến, không biết gì về tin nhắn.",
  ],
  ["message", "một tin nhắn; đặt trong MessageScrollerItem."],
]

export default function MessageScrollerPage() {
  return (
    <ComponentDoc
      slug="message-scroller"
      status="Stable"
      description={
        <p>
          Khung cuộn cho hội thoại chat: mở ở tin mới nhất, đi theo câu trả lời
          đang stream khi người đọc ở cuối, dừng khi họ cuộn lên, đưa lượt mới
          (tin của người dùng) lên gần đỉnh để câu trả lời mọc dần bên dưới, và
          có nút về tin mới nhất. Không có hình Figma; API theo shadcn, tự dựng
          không thêm thư viện.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Vùng cuộn là region có tên và nhận Tab để cuộn bằng phím mũi tên,
            PageUp, PageDown.
          </li>
          <li>
            Danh sách là role=&quot;log&quot; (aria-live polite, chỉ đọc hàng
            thêm mới): trình đọc màn hình báo tin mới mà không đọc lại cả hội
            thoại.
          </li>
          <li>
            Không kéo người đọc đi: cuộn, chạm, bấm phím, bấm chuột trong vùng
            là thôi đi theo; chỉ nút về cuối mới đi theo lại.
          </li>
          <li>
            Người dùng tắt chuyển động (prefers-reduced-motion) thì nhảy thẳng
            tới nơi, không cuộn êm.
          </li>
          <li>
            Nút về cuối có tên (Scroll to end); khi đã ở cuối thì ẩn và không
            nhận Tab.
          </li>
        </>
      }
      comparison={<ComparisonList current="message-scroller" items={COMPARE} />}
      examples={
        <Section
          level={3}
          id="streaming"
          title="Stream câu trả lời"
          note="Bấm Send: tin của bạn lên gần đỉnh (chừa 64 px của tin trước), câu trả lời mọc dần bên dưới; cuộn lên giữa chừng thì khung đứng yên, nút mũi tên đưa về cuối."
        >
          <MessageScrollerDemo />
        </Section>
      }
      api={[
        { name: "MessageScrollerProvider", rows: PROVIDER },
        { name: "MessageScrollerViewport", rows: VIEWPORT },
        { name: "MessageScrollerItem", rows: ITEM },
        { name: "MessageScrollerButton", rows: BUTTON },
        { name: "useMessageScroller", rows: HOOK },
      ]}
      shadcnMap={MESSAGE_SCROLLER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn dựa trên gói @shadcn/react; Healing tự dựng phần cốt lõi
            (không thêm thư viện): mở ở cuối, autoScroll, scrollAnchor có peek,
            nút cuộn, scrollToItem.
          </li>
          <li>
            Chưa có: giữ chỗ khi chèn tin cũ lên đầu (trình duyệt tự làm bằng
            overflow-anchor), theo dõi tin đã xem
            (useMessageScrollerVisibility).
          </li>
          <li>Nút cuộn là Icon button secondary tròn của Healing.</li>
        </>
      }
    />
  )
}
