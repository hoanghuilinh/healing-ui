import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  MessageScrollerDemo,
  MessageScrollerQuestionsDemo,
  MessageScrollerUnreadDemo,
} from "@/components/MessageScrollerDemos"
import { MESSAGE_SCROLLER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Message scroller" }

const PROVIDER = [
  [
    "initialScroll",
    "chỗ mở đầu tiên: end (tin mới nhất) · start (đầu hội thoại) · last-anchor (lượt cuối, đọc câu trả lời từ đầu) · { messageId } (một tin: liên kết tới tin, tin chưa đọc đầu tiên; không có tin đó thì mở ở cuối)",
    "end",
  ],
  ["autoScroll", "đi theo nội dung dài ra khi đang ở mép cuối", "true"],
  [
    "scrollPreviousItemPeek",
    "px của hàng trước còn thấy trên hàng neo mới",
    "64",
  ],
] as const
const FRAME = [
  [
    "className",
    "lấp đầy khung cha nên khung cha cần có chiều cao. Khung cha bo góc mà vùng cuộn nằm sát góc thì thêm rounded-[inherit] (hoặc góc tương ứng) để vòng focus không bị cắt",
    "",
  ],
] as const
const VIEWPORT = [
  ["aria-label", "tên vùng cuộn (region, nhận Tab)", '"Conversation"'],
] as const
const ITEM = [
  [
    "messageId",
    "mã của hàng, không đổi giữa các lần vẽ: để scrollToItem nhảy tới và để biết hàng nào đang thấy",
    "",
  ],
  ["scrollAnchor", "hàng mở đầu lượt: thêm mới thì đưa lên gần đỉnh", "false"],
] as const
const BUTTON = [
  ["direction", "end (về tin mới nhất) · start (về đầu)", "end"],
  [
    "children",
    'chữ trên nút, ví dụ "3 new messages": nút tròn thành nút có icon và chữ. Bấm rồi thì chữ giữ nguyên tới khi nút mờ hẳn',
    "",
  ],
  [
    "accessibleLabel",
    "tên đọc của nút tròn",
    '"Scroll to end" · "Scroll to start"',
  ],
] as const
const HOOK = [
  ["scrollToEnd(behavior)", "về tin mới nhất rồi đi theo", ""],
  ["scrollToStart(behavior)", "về đầu hội thoại", ""],
  [
    "scrollToItem(messageId, options)",
    "tới một tin; options là behavior, hoặc { align, behavior } với align start (gần đỉnh, chừa scrollPreviousItemPeek) · center (giữa khung). Trả về false khi không có tin đó",
    "align start",
  ],
  ["atEnd · atStart", "đang ở mép cuối, ở mép đầu", ""],
] as const
const VISIBILITY = [
  [
    "currentAnchorId",
    "messageId của lượt đang đọc (hàng scrollAnchor gần nhất ở phía trên); null khi chưa có lượt nào",
    "",
  ],
  [
    "visibleMessageIds",
    "messageId của các hàng đang thấy trên màn, theo thứ tự trong hội thoại",
    "",
  ],
] as const

const CODE = `import { Message } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const messages = [
  {
    id: "1",
    role: "user",
    name: "Bạn",
    text: "Tóm tắt giúp mình báo cáo tháng 12.",
  },
  {
    id: "2",
    role: "assistant",
    name: "Trợ lý",
    text: "Doanh thu tăng 12%, chủ yếu từ khách cũ.",
  },
]

<div className="h-[600px]">
  <MessageScrollerProvider>
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {messages.map((m) => (
            <MessageScrollerItem
              key={m.id}
              messageId={m.id}
              scrollAnchor={m.role === "user"}
            >
              <Message sent={m.role === "user"} name={m.name}>
                {m.text}
              </Message>
            </MessageScrollerItem>
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  </MessageScrollerProvider>
</div>`

const COMPOSITION = `MessageScrollerProvider (initialScroll, autoScroll, scrollPreviousItemPeek)
├── MessageScroller
│   ├── MessageScrollerViewport (region, cuộn)
│   │   └── MessageScrollerContent (role=log)
│   │       └── MessageScrollerItem (messageId, scrollAnchor): Message, Marker...
│   └── MessageScrollerButton (direction, chữ)
└── useMessageScroller(), useMessageScrollerVisibility(): dùng ở bất cứ đâu trong Provider`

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
          Khung cuộn cho hội thoại chat: mở ở tin mới nhất hoặc ở một tin chỉ
          định, đi theo câu trả lời đang stream khi người đọc ở cuối, dừng khi
          họ cuộn lên, đưa lượt mới (tin của người dùng) lên gần đỉnh để câu trả
          lời mọc dần bên dưới, giữ chỗ đang đọc khi tải tin cũ, và cho biết
          người đọc đang ở lượt nào. Không có hình Figma; API theo shadcn, tự
          dựng không thêm thư viện.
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
            Không kéo người đọc đi: cuộn lên bằng cách nào (lăn chuột, vuốt,
            phím, thanh cuộn, tìm trong trang) hay bôi đen chữ cũng là thôi đi
            theo; cuộn về cuối hoặc bấm nút về cuối thì đi theo lại.
          </li>
          <li>
            Đang giữ chuột thì chữ đứng yên dưới con trỏ. Lăn chuột, chạm hay
            bấm phím giữa lúc đang cuộn êm thì dừng ngay tại đó.
          </li>
          <li>
            Tin cũ chen vào trên: hàng đang đọc đứng yên, và tạm tắt aria-live
            để loạt tin đó không bị đọc lên như tin mới. Nút tải biến mất khi
            hết tin cũ thì đưa focus về vùng cuộn (Viewport nhận ref).
          </li>
          <li>
            Người dùng tắt chuyển động (prefers-reduced-motion) thì nhảy thẳng
            tới nơi, không cuộn êm.
          </li>
          <li>
            Nút về cuối có tên (Scroll to end, hoặc chữ trên nút); chữ hiện ra
            hay mất đi thì focus vẫn ở nút. Đã ở cuối thì nút ẩn, không nhận
            Tab, và đang có focus thì focus về vùng cuộn.
          </li>
        </>
      }
      comparison={<ComparisonList current="message-scroller" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="streaming"
            title="Stream câu trả lời"
            note="Bấm Send: tin của bạn lên gần đỉnh (chừa 64 px của tin trước), câu trả lời mọc dần bên dưới; cuộn lên giữa chừng thì khung đứng yên, nút mũi tên đưa về cuối."
          >
            <MessageScrollerDemo />
          </Section>
          <Section
            level={3}
            id="questions"
            title="Nhảy giữa các câu hỏi"
            note="useMessageScrollerVisibility cho biết đang đọc tới lượt nào, nên ô chọn tự đổi theo khi bạn cuộn. Chọn một câu thì scrollToItem đưa tới câu đó."
          >
            <MessageScrollerQuestionsDemo />
          </Section>
          <Section
            level={3}
            id="unread"
            title="Tin chưa đọc và tin cũ hơn"
            note="Mở ở tin chưa đọc đầu tiên; nút về cuối báo còn bao nhiêu tin, đọc tới đâu số giảm tới đó. Cuộn lên trên cùng bấm Load earlier messages: tin cũ chen vào mà hàng đang đọc đứng yên."
          >
            <MessageScrollerUnreadDemo />
          </Section>
        </>
      }
      api={[
        { name: "MessageScrollerProvider", rows: PROVIDER },
        { name: "MessageScroller", rows: FRAME },
        { name: "MessageScrollerViewport", rows: VIEWPORT },
        { name: "MessageScrollerItem", rows: ITEM },
        { name: "MessageScrollerButton", rows: BUTTON },
        { name: "useMessageScroller", rows: HOOK },
        { name: "useMessageScrollerVisibility", rows: VISIBILITY },
      ]}
      shadcnMap={MESSAGE_SCROLLER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn dựa trên gói @shadcn/react; Healing tự dựng, không thêm thư
            viện.
          </li>
          <li>
            Hai tên khác: initialScroll (shadcn: defaultScrollPosition) nhận
            thêm {"{ messageId }"}, scrollToItem (shadcn: scrollToMessage).
            autoScroll mặc định bật, shadcn mặc định tắt.
          </li>
          <li>
            Câu trả lời dài quá khung thì vẫn đứng yên ở câu hỏi để đọc từ đầu;
            shadcn (autoScroll bật) chuyển sang chạy theo đáy. Câu hỏi dài hơn
            nửa khung chỉ chiếm nửa trên, nên luôn thấy câu trả lời.
          </li>
          <li>
            Thôi đi theo khi cuộn lên bằng bất kỳ cách nào, khi bôi đen chữ;
            đang giữ chuột thì chờ thả.
          </li>
          <li>
            Không có useMessageScrollerScrollable: atStart, atEnd của
            useMessageScroller cho cùng thông tin. Không có scrollMargin,
            scrollEdgeThreshold.
          </li>
          <li>
            Nút cuộn là Icon button secondary tròn của Healing; có chữ thì thành
            Button có icon.
          </li>
        </>
      }
    />
  )
}
