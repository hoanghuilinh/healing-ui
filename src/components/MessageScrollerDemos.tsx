"use client"

import * as React from "react"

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
} from "@/registry/healing/ui/message-scroller"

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
          <MessageScroller>
            <MessageScrollerViewport aria-label="Checkout conversation">
              <MessageScrollerContent className="gap-2xl p-2xl">
                <MessageScrollerItem messageId="today">
                  <Marker variant="separator">
                    <MarkerContent>Today</MarkerContent>
                  </Marker>
                </MessageScrollerItem>
                {rows.map((row) => (
                  <MessageScrollerItem
                    key={row.id}
                    messageId={row.id}
                    scrollAnchor={row.sent}
                  >
                    <Message
                      sent={row.sent}
                      name={row.sent ? "You" : "Assistant"}
                      typing={!row.sent && row.text === ""}
                    >
                      {row.text}
                    </Message>
                  </MessageScrollerItem>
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
