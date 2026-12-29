"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { Marker, MarkerContent } from "@/registry/healing/ui/marker"
import { Message } from "@/registry/healing/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerVisibility,
} from "@/registry/healing/ui/message-scroller"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

type Row = { id: string; sent: boolean; text: string }

const SEED: Row[] = Array.from({ length: 8 }, (_, i) => ({
  id: `m${i + 1}`,
  sent: i % 2 === 0,
  text:
    i % 2 === 0
      ? `Question ${i / 2 + 1}: can you check the checkout form layout on mobile?`
      : "Sure. The summary card wraps under the form below 768 px, and the pay button stays sticky at the bottom so it is always reachable.",
}))

const REPLY =
  "Here is the plan. First, the order summary moves above the form on small screens. Second, the coupon field collapses into a link. Third, the pay button keeps its sticky position with a safe-area inset. Finally, errors scroll into view and receive focus."

/** memo: chữ đang chạy chỉ vẽ lại hàng của nó, các hàng khác đứng yên. */
const ChatRow = React.memo(function ChatRow({
  row: { id, sent, text },
}: {
  row: Row
}) {
  return (
    <MessageScrollerItem messageId={id} scrollAnchor={sent}>
      <Message
        sent={sent}
        name={sent ? "You" : "Assistant"}
        typing={!sent && text === ""}
      >
        {text}
      </Message>
    </MessageScrollerItem>
  )
})

function JumpToFirst() {
  const { scrollToItem } = useMessageScroller()
  return (
    <Button size="sm" hierarchy="tertiary" onClick={() => scrollToItem("m1")}>
      Jump to first message
    </Button>
  )
}

export function MessageScrollerDemo() {
  const [rows, setRows] = React.useState<Row[]>(SEED)
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<number | null>(null)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current)
    },
    []
  )

  const send = () => {
    const n = rows.length + 1
    const words = REPLY.split(" ")
    setRows((r) => [
      ...r,
      { id: `m${n}`, sent: true, text: "Can you summarize the plan?" },
      { id: `m${n + 1}`, sent: false, text: "" },
    ])
    setStreaming(true)
    let i = 0
    timer.current = window.setInterval(() => {
      i += 1
      setRows((r) =>
        r.map((row) =>
          row.id === `m${n + 1}`
            ? { ...row, text: words.slice(0, i).join(" ") }
            : row
        )
      )
      if (i >= words.length && timer.current) {
        window.clearInterval(timer.current)
        setStreaming(false)
      }
    }, 80)
  }

  return (
    <MessageScrollerProvider>
      <div className="flex w-full max-w-160 flex-col gap-xl">
        <div className="h-100 overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)">
          <MessageScroller className="rounded-[inherit]">
            <MessageScrollerViewport aria-label="Checkout conversation">
              <MessageScrollerContent className="gap-2xl p-2xl">
                <MessageScrollerItem messageId="today">
                  <Marker variant="separator">
                    <MarkerContent>Today</MarkerContent>
                  </Marker>
                </MessageScrollerItem>
                {rows.map((row) => (
                  <ChatRow key={row.id} row={row} />
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </div>
        <div className="flex flex-wrap gap-xl">
          <Button size="sm" onClick={send} disabled={streaming}>
            Send a message
          </Button>
          <JumpToFirst />
        </div>
      </div>
    </MessageScrollerProvider>
  )
}

const TURNS = [
  {
    id: "plan",
    question: "Can you plan a weekend in Da Nang?",
    answer: [
      "Spend day one in the city. Start with the Cham Museum in the morning, have lunch by the river, then stay at My Khe beach until sunset. The Dragon Bridge breathes fire at 9 pm on weekends, so book dinner nearby.",
      "On day two, climb the Marble Mountains before 9 am, while it is still cool. After lunch take a car to Hoi An, about 40 minutes away, and stay for the lanterns.",
    ],
  },
  {
    id: "stay",
    question: "Where should we stay?",
    answer: [
      "Stay on the beach side, between the Dragon Bridge and My Khe. You can walk to the sea in the morning and to the river in the evening.",
      "If you prefer quiet streets, look at Son Tra. It is greener, but you will need a car or a motorbike for every meal.",
    ],
  },
  {
    id: "rain",
    question: "What if it rains?",
    answer: [
      "Swap the beach for the Cham Museum and Han Market, then try a cooking class. Rain usually comes in short showers in the afternoon, so keep the mornings for outdoor plans.",
    ],
  },
  {
    id: "cost",
    question: "How much will it cost for two?",
    answer: [
      "Plan for about 6 million dong without flights: 2.4 million for two nights, 2 million for food, 900,000 for cars, and the rest for tickets and coffee.",
      "The car to Hoi An is the largest single cost. Share it with another pair, or take the evening shuttle, and you save about 300,000.",
    ],
  },
  {
    id: "pack",
    question: "What should we pack?",
    answer: [
      "Light clothes, sunscreen, a thin rain jacket, and shoes with grip for the Marble Mountains. Bring a small dry bag for the beach.",
    ],
  },
]

const QUESTIONS = TURNS.map(({ id, question }) => ({
  value: id,
  label: question,
}))

/** Ô chọn luôn là câu hỏi đang đọc; chọn câu khác thì cuộn tới câu đó. */
function QuestionPicker() {
  const { scrollToItem } = useMessageScroller()
  const { currentAnchorId } = useMessageScrollerVisibility()
  return (
    <Select
      size="sm"
      items={QUESTIONS}
      value={currentAnchorId}
      onValueChange={(id) => id && scrollToItem(id)}
    >
      <SelectTrigger aria-label="Go to question" className="w-full">
        <SelectValue placeholder="Questions" />
      </SelectTrigger>
      <SelectContent>
        {QUESTIONS.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function MessageScrollerQuestionsDemo() {
  return (
    <MessageScrollerProvider>
      <div className="flex print-frame h-120 w-full max-w-160 flex-col overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)">
        <div className="shrink-0 border-b border-secondary p-xl">
          <QuestionPicker />
        </div>
        <MessageScroller className="flex-1 rounded-b-xl">
          <MessageScrollerViewport aria-label="Weekend in Da Nang">
            <MessageScrollerContent className="gap-2xl p-2xl">
              {TURNS.map(({ id, question, answer }) => (
                <React.Fragment key={id}>
                  <MessageScrollerItem messageId={id} scrollAnchor>
                    <Message sent name="You">
                      {question}
                    </Message>
                  </MessageScrollerItem>
                  <MessageScrollerItem messageId={`${id}-answer`}>
                    <Message name="Assistant">
                      {answer.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </Message>
                  </MessageScrollerItem>
                </React.Fragment>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </div>
    </MessageScrollerProvider>
  )
}

type Note = { id: string; from: string; time: string; text: string }

const note = (id: number, from: string, time: string, text: string): Note => ({
  id: `n${id}`,
  from,
  time,
  text,
})

const HISTORY = [
  note(1, "Mia Chen", "08:32", "Morning! Is the lunch still on for Friday?"),
  note(2, "You", "08:35", "Yes, 12:30. I will book a table today."),
  note(3, "Noah Patel", "08:41", "Count me in. No peanuts for me, please."),
  note(4, "Mia Chen", "08:44", "Same place as last time?"),
  note(5, "You", "08:47", "They are closed this week. I have two other ideas."),
  note(6, "Noah Patel", "08:52", "Anything close to the office works for me."),
  note(7, "You", "09:03", "Option one: the noodle bar, five minutes on foot."),
  note(8, "You", "09:04", "Option two: the rooftop, but it needs a deposit."),
  note(
    9,
    "Mia Chen",
    "09:10",
    "Let me check who else is coming, then we vote."
  ),
]

const UNREAD = [
  note(10, "Mia Chen", "10:26", "Leo and Sara are coming too, so we are five."),
  note(
    11,
    "Noah Patel",
    "10:27",
    "Noodle bar gets my vote. The deposit is a lot."
  ),
  note(12, "Mia Chen", "10:31", "Mine too. It also has a table in the garden."),
  note(13, "Noah Patel", "10:33", "Can they do one dish without peanuts?"),
  note(14, "Mia Chen", "10:40", "I called them: yes, just tell the waiter."),
  note(15, "Mia Chen", "10:41", "They can hold a table for five until 3 pm."),
  note(16, "Noah Patel", "10:44", "Perfect. Could someone confirm it?"),
]

/** Tin chưa đọc đầu tiên. */
const FIRST_UNREAD = "n10"

const NEXT = [
  "The table is ours, 12:30 on Friday.",
  "I will bring the birthday card for Sara.",
  "See you in the lobby at 12:20.",
]

/** Nút về cuối kèm số tin chưa đọc. Đã đọc tới đâu: tin xa nhất từng hiện trên màn. */
function UnreadButton({ notes }: { notes: readonly Note[] }) {
  const { visibleMessageIds } = useMessageScrollerVisibility()
  const [read, setRead] = React.useState(FIRST_UNREAD)
  const ids = notes.map(({ id }) => id)
  const last = Math.max(
    ...[read, ...visibleMessageIds].map((id) => ids.indexOf(id))
  )
  const furthest = ids[last]
  if (furthest && furthest !== read) setRead(furthest)
  const unread = notes.length - 1 - last
  return (
    <MessageScrollerButton>
      {unread > 0
        ? `${unread} new ${unread === 1 ? "message" : "messages"}`
        : undefined}
    </MessageScrollerButton>
  )
}

export function MessageScrollerUnreadDemo() {
  const [older, setOlder] = React.useState(3)
  const [incoming, setIncoming] = React.useState<Note[]>([])
  const viewport = React.useRef<HTMLDivElement>(null)
  const notes = [...HISTORY.slice(-older), ...UNREAD, ...incoming]

  const loadEarlier = () => {
    const next = older + 3
    setOlder(next)
    // Hết tin cũ thì nút này biến mất: đưa focus về vùng cuộn.
    if (next >= HISTORY.length) viewport.current?.focus({ preventScroll: true })
  }
  const receive = () =>
    setIncoming((list) => [
      ...list,
      note(
        17 + list.length,
        "Mia Chen",
        "10:52",
        NEXT[list.length % NEXT.length]!
      ),
    ])

  return (
    <MessageScrollerProvider initialScroll={{ messageId: FIRST_UNREAD }}>
      <div className="flex w-full max-w-160 flex-col gap-xl">
        <div className="h-100 overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)">
          <MessageScroller className="rounded-[inherit]">
            <MessageScrollerViewport ref={viewport} aria-label="Team lunch">
              <MessageScrollerContent className="gap-2xl p-2xl">
                <MessageScrollerItem className="flex justify-center">
                  {older < HISTORY.length ? (
                    <Button
                      size="sm"
                      hierarchy="secondary"
                      onClick={loadEarlier}
                    >
                      Load earlier messages
                    </Button>
                  ) : (
                    <Marker variant="separator">
                      <MarkerContent>Start of the conversation</MarkerContent>
                    </Marker>
                  )}
                </MessageScrollerItem>
                {notes.map(({ id, from, time, text }) => (
                  <React.Fragment key={id}>
                    {id === FIRST_UNREAD && (
                      <MessageScrollerItem>
                        <Marker variant="separator">
                          <MarkerContent>New messages</MarkerContent>
                        </Marker>
                      </MessageScrollerItem>
                    )}
                    <MessageScrollerItem messageId={id}>
                      <Message
                        sent={from === "You"}
                        name={from}
                        time={time}
                        avatar={
                          <Avatar size="md">
                            <AvatarFallback>
                              {from.replace(/[^A-Z]/g, "")}
                            </AvatarFallback>
                          </Avatar>
                        }
                      >
                        {text}
                      </Message>
                    </MessageScrollerItem>
                  </React.Fragment>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <UnreadButton notes={notes} />
          </MessageScroller>
        </div>
        <Button size="sm" className="self-start" onClick={receive}>
          Receive a message
        </Button>
      </div>
    </MessageScrollerProvider>
  )
}
