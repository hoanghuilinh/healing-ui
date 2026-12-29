import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { CodeBlock, Section } from "@/components/DocSection"
import {
  MessageScrollerDemo,
  MessageScrollerQuestionsDemo,
  MessageScrollerUnreadDemo,
} from "@/components/MessageScrollerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { MESSAGE_SCROLLER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/message-scroller")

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
    "lấp đầy khung cha nên khung cha cần có chiều cao; thêm print:h-auto cho khung cha để in được cả cuộc trò chuyện. Khung cha bo góc mà vùng cuộn nằm sát góc thì thêm rounded-[inherit] (hoặc góc tương ứng) để vòng focus không bị cắt",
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

const LONG = `"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Message } from "@/components/ui/message"
import { MessageScrollerItem } from "@/components/ui/message-scroller"

type ChatMessage = { id: string; sent: boolean; name: string; text: string }

// Một hàng trong MessageScrollerContent. memo: tin không đổi thì React bỏ qua,
// chữ đang chạy chỉ vẽ lại tin của nó.
export const ChatRow = React.memo(function ChatRow({
  message: { id, sent, name, text },
}: {
  message: ChatMessage
}) {
  return (
    <MessageScrollerItem messageId={id} scrollAnchor={sent}>
      <Message sent={sent} name={name}>
        {text}
      </Message>
    </MessageScrollerItem>
  )
})

// Ô soạn tự giữ chữ đang gõ: gõ một phím không vẽ lại hội thoại.
export function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = React.useState("")
  return (
    <form
      className="flex gap-md"
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) onSend(text)
        setText("")
      }}
    >
      <Input
        aria-label="Tin nhắn"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <Button type="submit">Gửi</Button>
    </form>
  )
}`

const VIRTUAL = `"use client"

import * as React from "react"
import { useVirtualizer } from "@tanstack/react-virtual"

import { Message } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

type ChatMessage = { id: string; sent: boolean; name: string; text: string }

export function LongChat({ messages }: { messages: ChatMessage[] }) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: messages.length,
    getScrollElement: () => viewport.current,
    getItemKey: (index) => messages[index]?.id ?? index,
    estimateSize: () => 96,
    gap: 24,
    overscan: 8,
    // Tin cũ chen vào trên thì tin đang đọc đứng yên.
    anchorTo: "end",
  })
  const last = messages.at(-1)

  return (
    <MessageScrollerProvider>
      <MessageScroller>
        <MessageScrollerViewport ref={viewport}>
          {/* Cuộn tới đâu hàng mới gắn vào tới đó: không đọc các hàng ấy lên. */}
          <MessageScrollerContent aria-live="off">
            <div
              className="relative"
              style={{ height: virtualizer.getTotalSize() }}
            >
              {virtualizer.getVirtualItems().map(({ index, key, start }) => {
                const message = messages[index]
                return message ? (
                  <div
                    key={key}
                    ref={virtualizer.measureElement}
                    data-index={index}
                    className="absolute inset-x-0 top-0"
                    style={{ transform: \`translateY(\${start}px)\` }}
                  >
                    <Message sent={message.sent} name={message.name}>
                      {message.text}
                    </Message>
                  </div>
                ) : null
              })}
            </div>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
      {/* Trình đọc màn hình đọc tin mới ở đây. Tin đang chạy chữ thì chờ xong. */}
      <p role="status" className="sr-only">
        {last && !last.sent ? \`\${last.name}: \${last.text}\` : null}
      </p>
    </MessageScrollerProvider>
  )
}`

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
          <Section
            level={3}
            id="long"
            title="Hội thoại dài"
            note="Chrome và Edge bỏ qua hàng ngoài khung (content-visibility) mà vẫn tìm, chép và đọc được. Phần của nơi dùng: bọc mỗi hàng bằng React.memo, và để chữ đang gõ trong chính ô soạn. Đo trên Chrome với 1.000 tin có khối mã, danh sách và nút: hiện ra trong khoảng nửa giây, sau đó cuộn và chữ đang chạy đủ 60 hình mỗi giây; không có memo thì mỗi chữ mới mất hơn 0,2 giây. Firefox và Safari vẽ đủ mọi hàng để chỗ đang đọc đứng yên lúc cuộn ngược, nên nặng hơn (Firefox mất khoảng 1,3 giây để hiện ngần ấy tin): từ vài trăm tin thì tải tin cũ từng trang như ví dụ trên."
          >
            <CodeBlock code={LONG} />
          </Section>
          <Section
            level={3}
            id="virtual"
            title="Hàng chục nghìn tin: danh sách ảo"
            note="Đặt danh sách ảo (@tanstack/react-virtual, cài riêng) vào trong khung: mở ở cuối, đi theo tin mới, giữ chỗ đang đọc và nút về cuối vẫn chạy, đã thử với 20.000 tin. Đổi lại, trên trang chỉ có vài chục hàng quanh chỗ đang đọc: Ctrl F không thấy tin ở xa, HTML từ máy chủ không có tin nào, scrollAnchor, scrollToItem và useMessageScrollerVisibility không dùng được (nhảy tới một tin bằng virtualizer.scrollToIndex). Chỉ dùng khi một hội thoại thật sự dài tới mức đó."
          >
            <CodeBlock code={VIRTUAL} />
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
            Cuộn êm do component tự chạy từng khung hình; shadcn dùng cuộn êm
            của trình duyệt. Trong hội thoại dài, hàng nào lần đầu hiện ra cũng
            đổi chiều cao và làm chuyển động của trình duyệt bắt đầu lại từ đầu,
            nên khung bò chậm rồi nhảy cóc. Nơi cần tới ở xa hơn ba khung thì
            nhảy tới gần rồi chạy êm nốt, không quá 0,75 giây.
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
