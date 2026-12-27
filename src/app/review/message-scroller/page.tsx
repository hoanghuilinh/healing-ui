"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerVisibility,
  type MessageScrollerProviderProps,
} from "@/registry/healing/ui/message-scroller"

// Trang chỉ để test Message scroller: những tình huống không có trong trang tài liệu.

type Row = { n: number; id: string; turn: boolean; lines: number }

/** Hàng số chẵn là câu hỏi (mở đầu một lượt). Số dòng khác nhau để các hàng cao thấp khác nhau. */
const row = (n: number, lines = 1 + ((n * 7) % 5), prefix = "r"): Row => ({
  n,
  id: `${prefix}${n}`,
  turn: n % 2 === 0,
  lines,
})
const rows = (from: number, to: number, prefix?: string) =>
  Array.from({ length: to - from }, (_, i) => row(from + i, undefined, prefix))

/** Trạng thái đọc từ hai hook, và các lệnh cuộn. */
function State({ send }: { send: () => void }) {
  const { atStart, atEnd, scrollToEnd, scrollToStart, scrollToItem } =
    useMessageScroller()
  const { currentAnchorId, visibleMessageIds } = useMessageScrollerVisibility()
  const [answer, setAnswer] = React.useState("")
  const jump = (id: string, align?: "center") =>
    setAnswer(String(scrollToItem(id, { align })))
  return (
    <>
      <output data-edges="">{`${atStart} ${atEnd}`}</output>
      <output data-current="">{String(currentAnchorId)}</output>
      <output data-visible="">{visibleMessageIds.join(" ")}</output>
      <output data-answer="">{answer}</output>
      <Control onClick={() => scrollToStart()}>Về đầu</Control>
      <Control onClick={() => scrollToEnd()}>Về cuối</Control>
      <Control onClick={() => jump("r104")}>Tới r104</Control>
      <Control onClick={() => jump("r107")}>Tới r107</Control>
      <Control onClick={() => jump("r107", "center")}>r107 vào giữa</Control>
      <Control onClick={() => jump("không có")}>Tới tin không có</Control>
      <Control
        onClick={() => {
          flushSync(send)
          scrollToEnd()
        }}
      >
        Gửi rồi về cuối
      </Control>
    </>
  )
}

/** Nút về cuối; đọc hết thì nơi dùng bỏ chữ đi, như số tin chưa đọc về 0. */
function Jump({ label }: { label?: string }) {
  const { atEnd } = useMessageScroller()
  return (
    <MessageScrollerButton>{atEnd ? undefined : label}</MessageScrollerButton>
  )
}

/** Nút về cuối đếm số tin còn nằm dưới màn: cuộn tới đâu số đổi tới đó, còn một tin thì bỏ chữ. */
function Count({ ids }: { ids: readonly string[] }) {
  const { visibleMessageIds } = useMessageScrollerVisibility()
  const seen = Math.max(...visibleMessageIds.map((id) => ids.indexOf(id)), -1)
  const below = ids.length - 1 - seen
  return (
    <MessageScrollerButton>
      {below > 1 ? `Còn ${below} tin` : undefined}
    </MessageScrollerButton>
  )
}

function Control(props: { onClick: () => void; children: string }) {
  return <Button size="xs" hierarchy="secondary" {...props} />
}

function Thread({
  name,
  start,
  ids = true,
  loader = false,
  label,
  count = false,
  viewClass,
  listClass,
  ...settings
}: Omit<MessageScrollerProviderProps, "children"> & {
  name: string
  start: readonly Row[]
  /** Hàng có messageId hay không (chat-01 không có). */
  ids?: boolean
  /** Hàng đầu tiên là nút tải thêm, không có messageId. */
  loader?: boolean
  /** Chữ trên nút về cuối. */
  label?: string
  /** Nút về cuối đếm số tin còn nằm dưới màn. */
  count?: boolean
  /** Class nơi dùng đặt lên vùng cuộn, lên danh sách. */
  viewClass?: string
  listClass?: string
}) {
  const [all, setAll] = React.useState(start)
  const [short, setShort] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)
  const [gone, setGone] = React.useState(false)
  const [follow, setFollow] = React.useState(settings.autoScroll)
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearInterval(timer.current), [])

  const older = (count: number) =>
    setAll((list) => [...rows(list[0].n - count, list[0].n), ...list])
  const newer = (...lines: (number | undefined)[]) =>
    setAll((list) => {
      const next = (list.at(-1)?.n ?? 99) + 1
      return [...list, ...lines.map((k, i) => row(next + i, k))]
    })
  // Tin của phía bên kia: không mở lượt mới.
  const receive = () =>
    setAll((list) => [
      ...list,
      { ...row((list.at(-1)?.n ?? 99) + 1, 3), turn: false },
    ])
  const last = (change: (lines: number) => number) =>
    setAll((list) =>
      list.map((item, i) =>
        i === list.length - 1 ? { ...item, lines: change(item.lines) } : item
      )
    )
  const run = (every: number) => {
    window.clearInterval(timer.current)
    timer.current = window.setInterval(() => last((k) => k + 1), every)
  }

  return (
    <section
      data-case={name}
      aria-label={name}
      className="flex flex-col gap-md"
    >
      <h2 className="text-sm font-medium text-secondary">{name}</h2>
      <MessageScrollerProvider {...settings} autoScroll={follow}>
        <div className="flex flex-wrap items-center gap-xs text-xs text-tertiary">
          <State send={() => newer(1, 1)} />
          <Control onClick={() => older(4)}>Tải tin cũ</Control>
          <Control onClick={() => older(2)}>Tải một lượt cũ</Control>
          <Control onClick={() => newer(undefined, 9, undefined, 9)}>
            Tải trang tin mới
          </Control>
          <Control onClick={receive}>Nhận tin</Control>
          <Control onClick={() => newer(1, 1)}>Gửi</Control>
          <Control onClick={() => newer(40, 1)}>Gửi câu dài</Control>
          <Control onClick={() => last((k) => k + 1)}>Thêm dòng</Control>
          <Control onClick={() => last((k) => k + 12)}>Thêm đoạn</Control>
          <Control onClick={() => run(40)}>Chạy chữ</Control>
          <Control onClick={() => window.clearInterval(timer.current)}>
            Dừng
          </Control>
          <Control onClick={() => last(() => 1)}>Trả lời lại</Control>
          <Control onClick={() => setAll(rows(100, 120, "s"))}>
            Đổi hội thoại
          </Control>
          <Control onClick={() => setAll(rows(100, 120))}>Tải xong</Control>
          <Control onClick={() => setAll((list) => list.slice(4))}>
            Xoá bốn tin đầu
          </Control>
          <Control onClick={() => setShort(!short)}>Đổi chiều cao</Control>
          <Control onClick={() => setHidden(!hidden)}>Ẩn hiện</Control>
          <Control onClick={() => setGone(!gone)}>Gỡ khung</Control>
          <Control onClick={() => setFollow(follow === false)}>
            Bật tắt đi theo
          </Control>
        </div>
        <div
          hidden={hidden}
          className={short ? "h-60 w-100 max-w-full" : "h-100 w-100 max-w-full"}
        >
          {!gone && (
            <MessageScroller className="rounded-lg border border-secondary">
              <MessageScrollerViewport
                aria-label={`Khung ${name}`}
                className={viewClass}
              >
                <MessageScrollerContent
                  className={cn("gap-xl px-xl", listClass)}
                >
                  {loader && (
                    <MessageScrollerItem>
                      <Control onClick={() => older(4)}>Tin cũ hơn</Control>
                    </MessageScrollerItem>
                  )}
                  {all.map(({ id, turn, lines }) => (
                    <MessageScrollerItem
                      key={id}
                      messageId={ids ? id : undefined}
                      scrollAnchor={turn}
                      data-row={id}
                      className={turn ? "bg-secondary" : undefined}
                    >
                      {Array.from({ length: lines }, (_, i) => (
                        <p key={i} className="text-sm">
                          {`${id} dòng ${i + 1}`}
                        </p>
                      ))}
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton direction="start" />
              {count ? (
                <Count ids={all.map(({ id }) => id)} />
              ) : (
                <Jump label={label} />
              )}
            </MessageScroller>
          )}
        </div>
      </MessageScrollerProvider>
    </section>
  )
}

/** Chiều cao thật của một hàng trong danh sách ảo, chỉ biết được khi đã vẽ. */
const realHeight = (i: number) => 40 + ((i * 37) % 160)
const GUESS = 96

/**
 * Danh sách ảo thu nhỏ, làm như các thư viện: chỉ vẽ những hàng quanh chỗ đang thấy, chiều cao đoán trước rồi đo lại, hàng nằm phía
 * trên đổi chiều cao thì tự dời chỗ cuộn theo.
 */
function VirtualThread({ count }: { count: number }) {
  const view = React.useRef<HTMLDivElement>(null)
  const [sizes, setSizes] = React.useState<Record<number, number>>({})
  const [top, setTop] = React.useState(0)
  const shown: { i: number; y: number }[] = []
  let height = 0
  for (let i = 0; i < count; i++) {
    const size = sizes[i] ?? GUESS
    if (height + size > top - 100 && height < top + 500)
      shown.push({ i, y: height })
    height += size
  }
  const measure = (i: number, y: number) => (el: HTMLElement | null) => {
    if (!el || sizes[i]) return
    // Lần vẽ đầu, hàng gắn vào trang trước vùng cuộn.
    const box = view.current
    if (box && y < box.scrollTop) box.scrollTop += el.offsetHeight - GUESS
    setSizes((all) => ({ ...all, [i]: el.offsetHeight }))
  }
  return (
    <section data-case="danh sách ảo" aria-label="danh sách ảo">
      <MessageScrollerProvider>
        <Edges />
        <div className="h-100 w-100 max-w-full">
          <MessageScroller>
            <MessageScrollerViewport
              ref={view}
              aria-label="Khung danh sách ảo"
              onScroll={() => setTop(view.current!.scrollTop)}
            >
              <MessageScrollerContent>
                <div className="relative" style={{ height }}>
                  {shown.map(({ i, y }) => (
                    <div
                      key={i}
                      ref={measure(i, y)}
                      data-row={i}
                      className="absolute inset-x-0 top-0 bg-secondary text-sm"
                      style={{
                        height: realHeight(i),
                        transform: `translateY(${y}px)`,
                      }}
                    >
                      {`Hàng ${i}`}
                    </div>
                  ))}
                </div>
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </div>
      </MessageScrollerProvider>
    </section>
  )
}

function Edges() {
  const { atStart, atEnd, scrollToEnd, scrollToStart } = useMessageScroller()
  return (
    <div className="flex flex-wrap items-center gap-xs text-xs text-tertiary">
      <output data-edges="">{`${atStart} ${atEnd}`}</output>
      <Control onClick={() => scrollToStart()}>Về đầu</Control>
      <Control onClick={() => scrollToEnd()}>Về cuối</Control>
    </div>
  )
}

const SEED = rows(100, 120)

export default function Page() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      <Thread name="mặc định" start={SEED} />
      <Thread name="nút tải" start={SEED} loader />
      <Thread name="không id" start={SEED} ids={false} />
      <Thread name="từ đầu" start={SEED} initialScroll="start" />
      <Thread
        name="lượt cuối dài"
        start={[...rows(100, 107), row(107, 60)]}
        initialScroll="last-anchor"
      />
      <Thread
        name="lượt cuối ngắn"
        start={[...rows(100, 107), row(107, 1)]}
        initialScroll="last-anchor"
      />
      <Thread
        name="một tin"
        start={SEED}
        initialScroll={{ messageId: "r104" }}
      />
      <Thread name="trống" start={[]} />
      <Thread name="một lượt" start={[row(100, 1), row(101, 1)]} />
      <Thread name="không đi theo" start={SEED} autoScroll={false} />
      <Thread name="có chữ" start={SEED} label="3 tin mới" />
      <Thread name="đếm tin" start={SEED} count />
      <Thread name="có đệm" start={SEED} viewClass="scroll-smooth py-4xl" />
      <Thread name="canh giữa" start={SEED} listClass="mx-auto max-w-80" />
      <Thread name="dài" start={rows(100, 500)} />
      <VirtualThread count={3000} />
    </div>
  )
}
