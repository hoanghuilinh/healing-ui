"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"

import { useLabels } from "@/registry/healing/lib/labels"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { usePrintScroll } from "@/registry/healing/lib/print-scroll"
import {
  spotAt,
  topOfSpot,
  type Spot,
} from "@/registry/healing/lib/reading-spot"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Không có hình Figma: đây là hành vi cuộn của khung chat. API theo shadcn Message Scroller, tự dựng nên không cần gói
// @shadcn/react. Phần cốt lõi:
// - mở ở cuối hội thoại, ở đầu, ở lượt cuối hay ở một tin chỉ định (initialScroll);
// - autoScroll: đang ở mép cuối thì đi theo nội dung đang dài ra (stream); người đọc cuộn lên hay bôi đen chữ thì dừng;
// - scrollAnchor: hàng mới có scrollAnchor (thường tin của người dùng) được đưa lên gần đỉnh, chừa scrollPreviousItemPeek
//   của hàng trước để giữ ngữ cảnh; phần trống bên dưới là khoảng đệm tự co khi câu trả lời dài ra;
// - tải thêm tin cũ lên đầu thì hàng đang đọc đứng yên;
// - MessageScrollerButton: về cuối (hoặc đầu), ẩn khi đã ở đó;
// - useMessageScroller: scrollToEnd, scrollToStart, scrollToItem(messageId);
// - useMessageScrollerVisibility: đang đọc tới lượt nào, những tin nào đang thấy trên màn.

const LABELS = {
  viewport: "Conversation",
  toEnd: "Scroll to end",
  toStart: "Scroll to start",
}

// Cách mép chừng này vẫn tính là ở mép: vị trí cuộn bị làm tròn khi phóng to trang.
const EDGE = 2

type ScrollEdges = {
  atEnd: boolean
  atStart: boolean
  /** Đang cuộn theo lệnh tới đầu nào. */
  heading: "end" | "start" | null
}

type MessageScrollerVisibility = {
  /** messageId của lượt đang đọc: hàng scrollAnchor gần nhất ở phía trên. null khi chưa có lượt nào. */
  currentAnchorId: string | null
  /** messageId của các hàng đang thấy trên màn, theo thứ tự trong hội thoại. */
  visibleMessageIds: string[]
}

type ScrollToItemOptions = {
  /** Mặc định cuộn êm; người dùng tắt chuyển động thì nhảy thẳng. */
  behavior?: ScrollBehavior
  /** start: gần đỉnh, chừa scrollPreviousItemPeek (mặc định) · center: giữa khung. */
  align?: "start" | "center"
}

type Settings = {
  initialScroll: "end" | "start" | "last-anchor" | { messageId: string }
  autoScroll: boolean
  peek: number
}

/** Nơi đang cuộn tới. Tới một hàng rồi thì khung giữ hàng đó ở đúng chỗ, cho tới khi người đọc tự cuộn. */
type Goal = {
  to: HTMLElement | "end" | "start"
  /** turn: chỗ của lượt vừa gửi. */
  align: "start" | "center" | "turn"
  behavior: ScrollBehavior
  /** waiting: hàng mới gắn vào, qua khung hình đầu mới có chiều cao thật · moving: đang cuộn · held: đã tới. */
  state: "waiting" | "moving" | "held"
  /** Đang chạy êm thì còn cách bao xa ở khung hình này. */
  ahead?: number
}

const EDGES: ScrollEdges = { atEnd: true, atStart: true, heading: null }
const NOWHERE: MessageScrollerVisibility = {
  currentAnchorId: null,
  visibleMessageIds: [],
}

/** Một giá trị nhiều nơi cùng đọc; chỉ báo khi đổi thật, nên cuộn không làm vẽ lại hội thoại. */
function createStore<T>(first: T, same: (a: T, b: T) => boolean) {
  let value = first
  const listeners = new Set<() => void>()
  return {
    get: () => value,
    set(next: T) {
      if (same(value, next)) return
      value = next
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    used: () => listeners.size > 0,
  }
}

const isTurn = (row: HTMLElement) => row.hasAttribute("data-scroll-anchor")
/** Hàng của MessageScrollerItem. Danh sách ảo thì con của danh sách là một khối bọc, tự chỉnh chỗ cuộn liên tục. */
const isItem = (row?: HTMLElement): row is HTMLElement =>
  row?.dataset.slot === "message-scroller-item"

/** Bộ điều khiển của một hội thoại. Không vẽ gì: đọc, ghi thẳng vị trí cuộn và báo hai kho edges, reading. */
function createScroller(settings: Settings) {
  const edges = createStore(
    EDGES,
    (a, b) =>
      a.atEnd === b.atEnd && a.atStart === b.atStart && a.heading === b.heading
  )
  const reading = createStore(
    NOWHERE,
    (a, b) =>
      a.currentAnchorId === b.currentAnchorId &&
      a.visibleMessageIds.join("\n") === b.visibleMessageIds.join("\n")
  )
  let view: HTMLElement | null = null
  let list: HTMLElement | null = null
  let spacer: HTMLElement | null = null
  let rows: HTMLElement[] = []
  let opened = false
  let following = false
  let goal: Goal | null = null
  // Lượt vừa gửi: khoảng đệm dưới cùng đủ để hàng này lên được gần đỉnh.
  let turn: HTMLElement | null = null
  // Lần đo gần nhất: các hàng đang thấy, chỗ của chúng trong hội thoại, vị trí cuộn, vị trí của đáy, chiều cao khung, bề rộng
  // danh sách.
  let places: { row: HTMLElement; top: number }[] = []
  // Mép trên khung cắt ngang hàng đầu tiên trong số đó: chữ đang nằm ở mép và khoảng cách từ mép tới chữ.
  let line: { spot: Spot; gap: number } | undefined
  let placedAt = 0
  let bottom = 0
  let lastTop = 0
  let height = 0
  let width = 0
  // Vừa lăn chuột, bấm phím để cuộn lên: hẹn giờ chờ trình duyệt bắt đầu cuộn.
  let leaving = 0
  let mutation: MutationObserver | undefined
  let disconnect: (() => void) | undefined

  const isRow = (row: HTMLElement) => row.parentElement === list
  /** Mép trên của hàng trong vùng cuộn. */
  const topOfRow = (row: HTMLElement) => list!.offsetTop + row.offsetTop
  const max = () => view!.scrollHeight - view!.clientHeight
  const atBottom = () => max() - view!.scrollTop <= EDGE
  /**
   * Nội dung ngắn lại, chỗ cũ không còn nên trình duyệt kéo xuống cuối: không phải người đọc cuộn. So với lần đo trước chứ không
   * với sự kiện trước: Firefox, Safari báo "cuộn" cả khi khung chưa kịp đo lại.
   */
  const pulled = () => placedAt > max() + 1 && atBottom()
  /**
   * Danh sách vừa đổi bề rộng, chữ xuống dòng khác đi làm dòng đang đọc dời chỗ (đang chạy êm tới một nơi thì không cần biết dòng
   * nào). Đang giữ một hàng gần đỉnh thì tính theo hàng đó, còn danh sách ảo tự lo lấy.
   */
  const wrapped = () =>
    list!.clientWidth !== width &&
    goal?.state !== "held" &&
    isItem(places[0]?.row) &&
    (goal?.ahead !== undefined || shift() !== 0)

  /** Đang đi theo mép cuối. */
  const tracking = () => following && settings.autoScroll
  /** Đang giữ chuột (sắp bôi đen chữ, kéo thanh cuộn) thì chờ thả: chữ không chạy khỏi con trỏ. Vừa lăn chuột lên cũng vậy. */
  const holding = () => tracking() && (leaving > 0 || view!.matches(":active"))

  /** Tới ngay, kể cả khi nơi dùng đặt scroll-behavior: smooth lên khung. */
  const put = (top: number) => {
    view!.scrollTo?.({ top, behavior: "instant" })
    lastTop = view!.scrollTop
  }

  /** Chỗ của lượt vừa gửi: gần đỉnh. Câu hỏi dài (dán cả trang chữ) thì chỉ chiếm nửa trên, luôn thấy câu trả lời. */
  const turnTop = (row: HTMLElement) =>
    Math.max(
      0,
      topOfRow(row) - settings.peek,
      topOfRow(row) + row.offsetHeight - view!.clientHeight / 2
    )

  function topOf({ to, align }: Goal) {
    if (to === "end") return max()
    if (to === "start") return 0
    if (align === "turn") return Math.min(turnTop(to), max())
    const room = view!.clientHeight - to.offsetHeight
    const above = align === "center" && room > 0 ? room / 2 : settings.peek
    return Math.min(Math.max(0, topOfRow(to) - above), max())
  }

  const arrived = () =>
    !goal ||
    (goal.state !== "waiting" && Math.abs(view!.scrollTop - topOf(goal)) <= 1)

  /** Hàng cuối cùng bắt đầu ở y hoặc phía trên. Hàng xếp từ trên xuống nên tìm nhị phân: vài nghìn tin vẫn nhẹ. */
  function rowAt(y: number) {
    let low = 0
    let high = rows.length
    while (low < high) {
      const mid = (low + high) >> 1
      if (topOfRow(rows[mid]!) <= y) low = mid + 1
      else high = mid
    }
    return low - 1
  }

  /** Lượt gần nhất từ y trở lên. */
  function turnAt(y: number) {
    for (let i = rowAt(y); i >= 0; i--) {
      const row = rows[i]!
      if (isTurn(row) && row.dataset.messageId) return row
    }
    return undefined
  }

  function visible() {
    const top = view!.scrollTop
    const from = Math.max(0, rowAt(top))
    const to = rowAt(top + view!.clientHeight - 1)
    return rows
      .slice(from, to + 1)
      .filter((row) => topOfRow(row) + row.offsetHeight > top + 1)
  }

  function read(seen: HTMLElement[]): MessageScrollerVisibility {
    const top = view!.scrollTop
    // Vạch đọc nằm dưới đỉnh một chút; gần cuối thì hạ dần xuống đáy, để lượt cuối dù ngắn cũng có lúc là lượt đang đọc.
    const line = Math.max(settings.peek, view!.clientHeight - (max() - top))
    // Vừa nhảy tới một hàng thì lượt của hàng đó là lượt đang đọc, dù nằm ở đâu trên màn.
    const target =
      goal && typeof goal.to !== "string"
        ? turnAt(topOfRow(goal.to))
        : undefined
    const current =
      target ??
      turnAt(top + line + 1) ??
      seen.find((row) => isTurn(row) && row.dataset.messageId)
    return {
      currentAnchorId: current?.dataset.messageId ?? null,
      visibleMessageIds: seen.flatMap((row) => row.dataset.messageId ?? []),
    }
  }

  /** Đọc lại vị trí: hai mép, các hàng đang thấy. */
  function measure() {
    if (!view?.clientHeight) return
    const there = arrived()
    edges.set({
      atStart: view.scrollTop <= EDGE,
      // Đang cuộn tới một nơi, hay chờ thả chuột để đi theo tiếp, thì chưa đổi: nút về cuối không nháy.
      atEnd: there && !holding() ? atBottom() : edges.get().atEnd,
      heading: goal && typeof goal.to === "string" ? goal.to : null,
    })
    bottom = max()
    const seen = visible()
    note(seen)
    if (reading.used()) reading.set(read(seen))
    if (there && goal?.state === "moving") reach()
  }

  /** Đứng yên một nhịp mới tính là tới: hàng vừa lộ ra còn có thể đổi chiều cao. */
  function reach() {
    const current = goal!
    window.setTimeout(() => {
      if (goal !== current || !arrived()) return
      goal =
        typeof current.to === "string" ? null : { ...current, state: "held" }
      measure()
    }, 100)
  }

  /** Lâu quá mà chưa tới: đang chạy dở (sang thẻ khác, khung hình ngừng chạy) thì tới thẳng, còn không tới được thì thôi. */
  function expire() {
    const current = goal!
    window.setTimeout(() => {
      if (goal !== current) return
      if (current.ahead) {
        current.ahead = 0
        settle()
        return
      }
      goal = null
      measure()
    }, 1500)
  }

  /** Ghi lại chỗ của các hàng đang đọc. Chưa ai cuộn thì vẫn là những hàng cũ: tin vừa chen vào còn đổi chiều cao. */
  function note(seen: HTMLElement[]) {
    const top = view!.scrollTop
    const still = !goal && !tracking() && Math.abs(top - placedAt) <= 1
    const held = still ? places.map(({ row }) => row).filter(isRow) : []
    // Hàng không có messageId (nút tải tin cũ, dòng đang tải) nằm trên cùng thì không lấy làm mốc.
    const named = seen.filter((row) => row.dataset.messageId)
    places =
      [held, named, seen]
        .find((marks) => marks.length)
        ?.map((row) => ({ row, top: topOfRow(row) })) ?? []
    width = list?.clientWidth ?? 0
    line = readLine(top)
    placedAt = top
  }

  /** Chữ đang cách mép trên của khung bao nhiêu, tính bằng px của chỗ cuộn. Chữ không còn hiện ra thì không có. */
  function gapOf(spot?: Spot) {
    const top = spot && topOfSpot(spot)
    if (top === undefined) return undefined
    // Cả khung bị thu nhỏ, phóng to (transform, zoom) thì px trên màn hình khác px của chỗ cuộn. offsetHeight là số nguyên nên tỉ
    // lệ phải làm tròn.
    const box = view!.getBoundingClientRect()
    const scale = Math.round((box.height / view!.offsetHeight) * 100) / 100
    return (top - box.top) / (scale || 1)
  }

  /**
   * Chữ ở mép trên khung, khi đang cuộn tới top. Chỗ cuộn không nhích chút nào từ lần trước thì vẫn là chữ cũ với khoảng cách cũ:
   * kéo tay nắm cho khung đổi bề rộng cả trăm lần cũng không cộng dồn sai số làm tròn.
   */
  function readLine(top: number): typeof line {
    const first = places[0]
    if (goal || tracking() || !first || !isItem(first.row)) return undefined
    if (top === placedAt && gapOf(line?.spot) !== undefined) return line
    if (first.top >= top) return undefined
    const spot = spotAt(first.row, view!.getBoundingClientRect().top + 1)
    const gap = gapOf(spot)
    return spot && gap !== undefined ? { spot, gap } : undefined
  }

  /**
   * Chỗ đang đọc đã xê dịch bao nhiêu trong hội thoại kể từ lần đo trước. Tính theo đúng dòng chữ ở mép trên: câu trả lời dài mấy
   * màn hình thì phần phía trên dòng đó, ngay trong hàng, cũng giãn ra, co lại (xoay điện thoại, ảnh vừa hiện). Chưa tới 1 px là số
   * lẻ của phép tính. Không có chữ nào ở đó thì tính theo hàng.
   */
  function shift() {
    const gap = gapOf(line?.spot)
    if (gap !== undefined) {
      const by = gap - line!.gap + view!.scrollTop - placedAt
      return Math.abs(by) < 1 ? 0 : by
    }
    const place = places.find(({ row }) => isRow(row))
    return place ? topOfRow(place.row) - place.top : 0
  }

  /** Hàng vẫn nằm đúng chỗ trên màn như lần đo trước. */
  const isStill = ({ row, top }: (typeof places)[number]) =>
    isRow(row) &&
    Math.abs(topOfRow(row) - top - (view!.scrollTop - placedAt)) <= 1

  /**
   * Đang chạy êm mà chỗ cuộn nhảy hẳn đi nơi khác (tìm trong trang, chuyển focus, nơi dùng tự cuộn): theo nơi đó. Lệch ít là quán
   * tính của cú vuốt trước lúc bấm nút, còn danh sách ảo thì tự chỉnh chỗ cuộn liên tục: không tính.
   */
  const jumped = () =>
    goal?.ahead !== undefined &&
    Math.abs(view!.scrollTop - lastTop) > view!.clientHeight / 4 &&
    isItem(places[0]?.row)

  /**
   * Chạy êm tới nơi đang nhắm, tự đặt vị trí từng khung hình. Không giao cho cuộn êm của trình duyệt: hàng ở xa lúc hiện ra mới
   * có chiều cao thật nên nơi phải tới cứ xê dịch, mà mỗi lần gọi lại là trình duyệt chạy lại từ đầu, hội thoại dài thì bò mãi
   * không tới. Xa hơn ba khung thì nhảy tới gần rồi mới chạy: hàng nghìn tin ở giữa không phải vẽ.
   */
  function glide(to: Goal) {
    const far = view!.clientHeight * 3
    const way = Math.min(Math.max(topOf(to) - view!.scrollTop, -far), far)
    // Lâu như cuộn êm của Chrome: đường càng dài càng lâu, nhiều nhất 0,75 giây. Vào nhanh, chậm dần tới nơi.
    const time = Math.min(Math.sqrt(Math.abs(way)), 45) * (1000 / 60)
    let start = 0
    to.ahead = way
    lastTop = view!.scrollTop
    const step = (now: number) => {
      if (goal !== to) return
      // Khung vừa bị gỡ, lúc gắn lại thì chạy từ đầu.
      if (!view) {
        to.ahead = undefined
        return
      }
      start ||= now
      const left = Math.max(0, 1 - (now - start) / time)
      // Chỗ cuộn vừa nhảy ngay trong khung hình này: chưa ghi đè. Cũng chưa đo lại, để update so với lần đo trước mà biết là
      // trình duyệt tự dời; còn bị chen ngang thì sự kiện scroll tới ở khung hình sau sẽ dừng hẳn.
      if (jumped()) {
        requestAnimationFrame(step)
        return
      }
      to.ahead = way * left ** 2
      put(topOf(to) - to.ahead)
      if (left) requestAnimationFrame(step)
      measure()
    }
    requestAnimationFrame(step)
  }

  /** Cuộn tiếp tới nơi đang nhắm, hoặc đi theo mép cuối. */
  function settle() {
    if (!view?.clientHeight) return
    if (goal) {
      if (goal.state === "held") put(topOf(goal))
      else if (goal.state === "moving") {
        // Hàng vừa đổi chiều cao: giữ đúng quãng đường còn lại của khung hình này, không để lọt một khung hình lạc chỗ.
        if (goal.ahead !== undefined) {
          if (!jumped()) put(topOf(goal) - goal.ahead)
        } else if (!arrived()) {
          if (goal.behavior === "smooth") glide(goal)
          else {
            view.scrollTo?.({ top: topOf(goal), behavior: goal.behavior })
            lastTop = view.scrollTop
          }
        }
      }
    } else if (tracking() && !holding()) put(max())
    measure()
  }

  /**
   * Phía trên dài ra (tải tin cũ, ảnh hiện ra) thì dòng đang đọc vẫn đứng yên. Trình duyệt mới cũng tự giữ nhưng không phải lúc nào
   * cũng giữ, nên ở đâu cũng so lại; trình duyệt đã dời chỗ cuộn rồi thì thôi, không giành chỗ với người đang cuộn.
   */
  function keep() {
    if (goal || tracking() || !view!.clientHeight) return
    const { atEnd } = edges.get()
    const grown = shift()
    const moved = view!.scrollTop - placedAt
    // Khung đổi bề rộng (xoay điện thoại): trình duyệt chỉ giữ theo cả đoạn văn, có khi theo nhầm thứ khác. Nội dung ngắn lại tới
    // mức chỗ cũ không còn thì trình duyệt kéo xuống cuối. Cả hai lần đều tự đưa về đúng dòng đang đọc.
    const reset = wrapped() || (pulled() && !atEnd)
    if (!reset && Math.abs(moved) >= Math.abs(moved - grown)) return
    const to = (reset ? placedAt : view!.scrollTop) + grown
    put(to)
    // Safari bỏ phần lẻ của chỗ cuộn chứ không làm tròn: 99,999 thành 99.
    if (to - lastTop > 0.5) put(Math.ceil(to))
    placedAt = lastTop
    // Dòng đó nay nằm ở đoạn cuối: đang thấy đáy như người tự cuộn tới.
    if (reset && !atEnd) following = atBottom()
  }

  function go(
    to: Goal["to"],
    options: { align?: Goal["align"]; behavior?: ScrollBehavior } = {}
  ) {
    const { align = "start", behavior = smoothScroll() } = options
    following = to === "end"
    goal = { to, align, behavior, state: "moving" }
    expire()
    settle()
  }

  const rowOf = (messageId: string) =>
    rows.find((row) => row.dataset.messageId === messageId)

  /** Đặt vị trí mở của hội thoại. up: chỗ người đọc đã cuộn tới trước khi trang chạy xong, tính từ đáy lên. */
  function open(up = 0) {
    if (!view?.clientHeight) return
    height = view.clientHeight
    if (!rows.length) {
      measure()
      return
    }
    opened = true
    turn = null
    goal = null
    spacer!.style.height = "0px"
    const at = settings.initialScroll
    const turns = rows.filter(isTurn)
    const row =
      typeof at === "object"
        ? rowOf(at.messageId)
        : at === "last-anchor"
          ? turns.at(-1)
          : undefined
    if (row)
      go(row, {
        align: at === "last-anchor" ? "turn" : "start",
        behavior: "instant",
      })
    else if (at === "start" || up > EDGE) {
      following = false
      put(at === "start" ? -up : max() - up)
      settle()
    } else if (turns.length === 1 && max() <= EDGE) {
      // Vừa gửi câu hỏi đầu tiên: đứng yên để đọc câu trả lời từ đầu, như mọi lượt sau.
      following = false
      settle()
    } else go("end", { behavior: "instant" })
  }

  /** Nội dung hoặc khung đổi cỡ. */
  function update() {
    if (!view?.clientHeight || !list || !spacer) return
    if (!opened) {
      open()
      return
    }
    // Ô soạn cao lên, bàn phím ảo hiện ra: đang thấy đoạn cuối thì vẫn thấy.
    const stay =
      view.clientHeight !== height &&
      edges.get().atEnd &&
      (!goal || goal.state === "held")
    height = view.clientHeight
    // Trình duyệt vừa tự dời chỗ cuộn, vì nội dung ngắn lại, khung đổi bề rộng hoặc đang chạy êm thì hàng vừa hiện ra đổi chiều
    // cao: không phải ai cuộn.
    if (
      pulled() ||
      wrapped() ||
      (goal?.ahead !== undefined && places.some(isStill))
    )
      lastTop = view.scrollTop
    // Khoảng đệm nằm dưới cùng nên chỗ bắt đầu của nó là chỗ hết nội dung, tính cả đệm đặt trên vùng cuộn.
    const under = parseFloat(getComputedStyle(view).paddingBottom) || 0
    const content = spacer.offsetTop + under
    const room =
      turn && isRow(turn)
        ? Math.max(0, Math.ceil(turnTop(turn) + height - content))
        : 0
    if (room !== spacer.offsetHeight) {
      // Câu trả lời vừa ngắn lại (trả lời lại từ đầu) kéo chỗ cuộn lên theo: trả về chỗ cũ khi khoảng đệm đã đủ.
      const cut = atBottom() && view.scrollTop < placedAt
      spacer.style.height = `${room}px`
      if (cut) put(placedAt)
    }
    // Lượt vừa gửi còn chờ để chạy: các hàng đang thấy đứng yên.
    if (goal?.state === "waiting") put(placedAt + shift())
    keep()
    if (stay) {
      goal = null
      put(max())
    }
    settle()
  }

  /** Thêm, bớt hàng: mở hội thoại, giữ chỗ khi tin cũ chen lên trên, đưa lượt mới lên gần đỉnh. */
  function changed() {
    if (!view || !list) return
    const before = new Set(rows)
    rows = Array.from(list.children) as HTMLElement[]
    const last = rows.map((row) => before.has(row)).lastIndexOf(true)
    if (!opened || last < 0) {
      opened = false
      open()
      return
    }
    if (goal && typeof goal.to !== "string" && !isRow(goal.to)) goal = null
    const mark = places.find(({ row }) => isRow(row))
    const from = mark ? rows.indexOf(mark.row) : last
    const isNew = (row: HTMLElement) => !before.has(row)
    // Một lượt mới ở dưới chỗ đang đọc. Nhiều lượt cùng lúc là tải thêm một trang tin, không phải vừa gửi.
    const turns = rows.slice(from).filter((row) => isNew(row) && isTurn(row))
    if (turns.length === 1) arrive(turns[0]!)
    else keep()
    if (rows.slice(0, from).some(isNew)) hush()
    settle()
  }

  function arrive(row: HTMLElement) {
    following = false
    turn = row
    const next: Goal = {
      to: row,
      align: "turn",
      behavior: smoothScroll(),
      state: "waiting",
    }
    goal = next
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (goal !== next) return
        update()
        next.state = "moving"
        expire()
        settle()
      })
    )
  }

  /** Tin cũ vừa tải thêm không phải tin mới: trình đọc màn hình không đọc lên. */
  function hush() {
    const el = list!
    const live = el.getAttribute("aria-live")
    if (live === "off") return
    el.setAttribute("aria-live", "off")
    window.setTimeout(() => {
      if (live === null) el.removeAttribute("aria-live")
      else el.setAttribute("aria-live", live)
    }, 500)
  }

  /** Bôi đen chữ là đang đọc kỹ chỗ đó: thôi đi theo, cho tới khi về cuối lại. */
  function selected() {
    const selection = document.getSelection()
    if (
      !selection?.isCollapsed &&
      view?.contains(selection?.anchorNode ?? null)
    )
      following = false
  }

  function connect() {
    disconnect?.()
    disconnect = undefined
    if (!view || !list) return
    // Trước khi trang chạy, khung xếp ngược (flex-col-reverse) để mở sẵn ở tin cuối: vị trí cuộn là số âm tính từ đáy.
    const up = -view.scrollTop
    view.removeAttribute("data-opening")
    const stop = watchSize(update, [view, list])
    mutation = new MutationObserver(changed)
    mutation.observe(list, { childList: true })
    document.addEventListener("selectionchange", selected)
    disconnect = () => {
      stop()
      mutation?.disconnect()
      document.removeEventListener("selectionchange", selected)
    }
    if (opened) changed()
    else {
      rows = Array.from(list.children) as HTMLElement[]
      open(up)
    }
  }

  /** Hàng vừa thêm trong cùng một lệnh (flushSync rồi cuộn): nhận trước, rồi mới cuộn theo lệnh. */
  function flush() {
    if (mutation?.takeRecords().length) changed()
  }

  return {
    edges,
    reading,
    /** Khung do máy chủ gửi: end mở sẵn ở tin cuối; row thì chờ trang chạy mới biết chỗ. */
    opening:
      settings.initialScroll === "start"
        ? undefined
        : settings.initialScroll === "end"
          ? "end"
          : "row",
    set(next: Settings) {
      settings = next
    },
    setView(el: HTMLElement, room: HTMLElement) {
      view = el
      spacer = room
      connect()
      return () => {
        view = null
        spacer = null
        connect()
      }
    },
    setList(el: HTMLElement) {
      list = el
      connect()
      return () => {
        list = null
        connect()
      }
    },
    /** Người đọc lăn chuột, chạm, bấm phím giữa lúc đang cuộn tới một nơi thì dừng ngay tại đó. up: cú lăn, phím đó cuộn lên. */
    release(up = false) {
      // Cú cuộn êm của trình duyệt bắt đầu bằng vài px. Chữ đang chạy mà kéo về cuối đúng lúc đó thì Firefox bỏ luôn cú cuộn,
      // người đọc không rời đi được: chờ một nhịp, không ai cuộn đi thì mới đi theo tiếp.
      if (up) {
        window.clearTimeout(leaving)
        // Máy bận thì người đọc đã cuộn đi mà sự kiện scroll chưa tới: chờ sang khung hình sau, sự kiện đó tới trước hàm này.
        const mine = window.setTimeout(
          () =>
            requestAnimationFrame(() => {
              if (leaving !== mine) return
              leaving = 0
              settle()
            }),
          200
        )
        leaving = mine
      }
      if (!view || !goal || goal.state === "held") return
      goal = null
      put(view.scrollTop)
      following = atBottom()
      measure()
    },
    scrolled() {
      if (!view?.clientHeight) return
      const top = view.scrollTop
      // Nội dung vừa ngắn lại, khung vừa đổi bề rộng làm dòng đang đọc dời chỗ mà trình duyệt báo cuộn trước khi khung kịp đo lại:
      // không phải người đọc cuộn.
      if (list && (pulled() || wrapped())) {
        update()
        return
      }
      // Trình duyệt tự dời chỗ cuộn để hàng đang đọc đứng yên (xoay ngang điện thoại, ảnh hiện ra phía trên): không phải người
      // đọc cuộn, nơi đang nhắm và việc đi theo mép cuối vẫn còn.
      const grown = list ? shift() : 0
      const kept = grown !== 0 && Math.abs(top - placedAt - grown) <= 1
      if (kept || (goal && goal.state !== "held" && !jumped())) lastTop = top
      else if (Math.abs(top - lastTop) > 1) {
        goal = null
        // Tới cuối là đi theo tin mới, cuộn lên là thôi; lăn chuột, vuốt, phím, kéo thanh cuộn, tìm trong trang đều như nhau.
        // Chữ chạy nhanh thì lúc nhận sự kiện đáy đã xuống thêm một dòng: so với đáy của lần đo trước.
        const end = Math.min(bottom, max())
        following = top >= end - EDGE || (following && top > lastTop)
        lastTop = top
      }
      // Nội dung vừa đổi chiều cao mà khung chưa kịp đo lại (Firefox báo cuộn trước): về đúng nơi đang nhắm rồi mới báo tin nào
      // đang thấy.
      if (goal) settle()
      else measure()
    },
    /** Thả chuột: nội dung dài ra trong lúc giữ thì đi theo tiếp. */
    lifted() {
      requestAnimationFrame(settle)
    },
    scrollToEnd: (behavior?: ScrollBehavior) => {
      flush()
      if (view) go("end", { behavior })
    },
    scrollToStart: (behavior?: ScrollBehavior) => {
      flush()
      if (view) go("start", { behavior })
    },
    scrollToItem: (
      messageId: string,
      options?: ScrollBehavior | ScrollToItemOptions
    ) => {
      flush()
      const row = rowOf(messageId)
      if (!view || !row) return false
      go(row, typeof options === "string" ? { behavior: options } : options)
      return true
    },
    subscribeReading: (listener: () => void) => {
      const stop = reading.subscribe(listener)
      measure()
      return stop
    },
    focus() {
      view?.focus({ preventScroll: true })
    },
  }
}

type Scroller = ReturnType<typeof createScroller>

const ScrollerCtx = React.createContext<Scroller | null>(null)

function useScroller(part: string) {
  const scroller = React.useContext(ScrollerCtx)
  if (!scroller)
    throw new Error(`${part} must be used inside <MessageScrollerProvider>.`)
  return scroller
}

const useEdges = ({ edges }: Scroller) =>
  React.useSyncExternalStore(edges.subscribe, edges.get, () => EDGES)

type MessageScrollerProviderProps = {
  /**
   * Vị trí khi mở: end (tin mới nhất, mặc định) · start (đầu hội thoại) · last-anchor (lượt cuối, đọc câu trả lời từ đầu) ·
   * { messageId } (một tin: liên kết tới tin, tin chưa đọc đầu tiên).
   */
  initialScroll?: "end" | "start" | "last-anchor" | { messageId: string }
  /** Đi theo nội dung dài ra khi người đọc đang ở mép cuối. Mặc định true. */
  autoScroll?: boolean
  /** Số px của hàng trước còn thấy phía trên hàng neo mới. Mặc định 64. */
  scrollPreviousItemPeek?: number
  children?: React.ReactNode
}

/** Giữ trạng thái cuộn của một hội thoại. Bọc MessageScroller và các nút điều khiển. */
function MessageScrollerProvider({
  initialScroll = "end",
  autoScroll = true,
  scrollPreviousItemPeek: peek = 64,
  children,
}: MessageScrollerProviderProps) {
  const [scroller] = React.useState(() =>
    createScroller({ initialScroll, autoScroll, peek })
  )
  React.useLayoutEffect(() => scroller.set({ initialScroll, autoScroll, peek }))
  return (
    <ScrollerCtx.Provider value={scroller}>{children}</ScrollerCtx.Provider>
  )
}

/**
 * Khung có kiểu: lấp đầy cha (đặt trong vùng có chiều cao), chứa Viewport và nút cuộn. Cha bo góc mà khung nằm sát góc thì
 * thêm rounded-[inherit] (hoặc góc tương ứng), không thì vòng focus bị cắt ở góc.
 */
function MessageScroller({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex print-frame size-full min-h-0 flex-col overflow-hidden print:overflow-clip",
        // Trang chứa khung không lấy một dòng tin làm mốc giữ chỗ: dòng đó đổi cao hay khung cuộn đi thì Chrome đẩy cả trang theo vài trăm px.
        // Vùng cuộn bên trong vẫn tự giữ chỗ đọc của nó.
        "[overflow-anchor:none]",
        className
      )}
      {...props}
    />
  )
}

type MessageScrollerViewportProps = React.ComponentProps<"div"> & {
  /** Tên vùng cuộn (cho phím Tab và trình đọc màn hình). Mặc định "Conversation". */
  "aria-label"?: string
}

/** Vùng cuộn: nhận focus để cuộn bằng phím; cuộn lên hay bôi đen chữ thì thôi đi theo tin mới. */
function MessageScrollerViewport({
  ref,
  className,
  onScroll,
  onWheel,
  onKeyDown,
  onPointerDown,
  onPointerUp,
  "aria-label": ariaLabel,
  children,
  ...props
}: MessageScrollerViewportProps) {
  const labels = useLabels("message-scroller", LABELS)
  const scroller = useScroller("MessageScrollerViewport")
  const { atEnd } = useEdges(scroller)
  const own = React.useRef<HTMLDivElement>(null)
  const spacer = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  React.useLayoutEffect(
    () => scroller.setView(own.current!, spacer.current!),
    [scroller]
  )
  usePrintScroll(own)
  return (
    <div
      ref={own}
      data-slot="message-scroller-viewport"
      data-opening={scroller.opening}
      role="region"
      aria-label={ariaLabel ?? labels.viewport}
      tabIndex={0}
      className={cn(
        "relative isolate print-frame-body size-full min-h-0 min-w-0 [scrollbar-gutter:stable] overflow-y-auto overscroll-contain rounded-[inherit] outline-none",
        // Vòng focus vẽ phía trong vì khung ngoài cắt phần tràn ra. Danh sách tin nằm lớp dưới (-z-1) nên không che vòng này.
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
        // Đang ở cuối thì component tự giữ vị trí; để trình duyệt giữ thêm thì mỗi dòng mới giật một khung hình.
        atEnd && "[overflow-anchor:none]",
        // HTML của máy chủ: xếp ngược thì trình duyệt tự mở ở đáy, không phải chờ JavaScript rồi mới nhảy xuống.
        "data-[opening=end]:flex data-[opening=end]:flex-col-reverse",
        // Mở ở một tin giữa chừng thì phải chờ trang chạy mới biết chỗ: ẩn tới lúc đó, chờ lâu quá 3 giây thì vẫn hiện.
        // transition-none: bỏ data-opening đi là hiện ngay, trình duyệt không chạy nốt 3 giây.
        "transition-none data-[opening=row]:transition-[visibility] data-[opening=row]:[transition-delay:3s] data-[opening=row]:duration-0 [@media(scripting:enabled)]:data-[opening=row]:starting:invisible",
        className
      )}
      onScroll={(e) => {
        scroller.scrolled()
        onScroll?.(e)
      }}
      onWheel={(e) => {
        scroller.release(e.deltaY < 0)
        onWheel?.(e)
      }}
      onKeyDown={(e) => {
        scroller.release(
          ["ArrowUp", "PageUp", "Home"].includes(e.key) ||
            (e.key === " " && e.shiftKey)
        )
        onKeyDown?.(e)
      }}
      onPointerDown={(e) => {
        scroller.release()
        onPointerDown?.(e)
      }}
      onPointerUp={(e) => {
        scroller.lifted()
        onPointerUp?.(e)
      }}
      {...props}
    >
      {children}
      <div ref={spacer} aria-hidden data-slot="message-scroller-slack" />
    </div>
  )
}

/** Danh sách hàng (role="log": trình đọc màn hình đọc hàng mới thêm, lịch sự). */
function MessageScrollerContent({
  ref,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const scroller = useScroller("MessageScrollerContent")
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  React.useLayoutEffect(() => scroller.setList(own.current!), [scroller])
  return (
    <div
      ref={own}
      data-slot="message-scroller-content"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      className={cn(
        "relative -z-1 print-frame-body flex h-max min-h-full shrink-0 flex-col gap-5xl",
        // Trước khi trang chạy, khung là flex: danh sách canh giữa bằng mx-auto vẫn rộng như lúc sau.
        "in-data-[opening=end]:w-full",
        className
      )}
      {...props}
    />
  )
}

type MessageScrollerItemProps = React.ComponentProps<"div"> & {
  /** Mã của hàng, không đổi giữa các lần vẽ: để scrollToItem nhảy tới, để biết hàng nào đang hiện và giữ chỗ khi tải tin cũ. */
  messageId?: string
  /** Hàng mở đầu một lượt (thường tin của người dùng): khi thêm mới thì đưa lên gần đỉnh. */
  scrollAnchor?: boolean
}

/** Một hàng của hội thoại (tin nhắn, Marker, dòng đang soạn). Bọc mọi con trực tiếp của Content. */
function MessageScrollerItem({
  className,
  messageId,
  scrollAnchor = false,
  ...props
}: MessageScrollerItemProps) {
  return (
    <div
      data-slot="message-scroller-item"
      data-message-id={messageId}
      data-scroll-anchor={scrollAnchor || undefined}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [overflow-clip-margin:1rem]",
        // Chrome, Edge: hàng ở xa không phải vẽ, hội thoại nghìn tin mở nhanh gấp đôi. Cách này cắt phần tràn ra ngoài hàng (vòng
        // focus, bóng), overflow-clip-margin chừa lại 16 px. Firefox, Safari thì vẽ đủ mọi hàng: hai trình duyệt đó chờ hàng lộ
        // ra mới vẽ, nên cuộn ngược lên là mỗi hàng lại đổi chiều cao, đẩy chỗ đang đọc đi.
        "supports-[(overflow-clip-margin:1rem)_and_(not_(-moz-appearance:none))_and_(not_(font:-apple-system-body))]:[content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

type MessageScrollerButtonProps = {
  /** end (về tin mới nhất, mặc định) · start (về đầu). */
  direction?: "end" | "start"
  /** Chữ trên nút, ví dụ "3 tin mới": nút tròn thành nút có icon và chữ. */
  children?: React.ReactNode
  /** Tên đọc của nút tròn. Mặc định "Scroll to end" hoặc "Scroll to start". */
  accessibleLabel?: string
  className?: string
}

/** Nút nổi giữa đáy (hoặc đỉnh): hiện khi còn nội dung theo hướng đó, bấm thì cuộn tới và đi theo tin mới. */
function MessageScrollerButton({
  direction = "end",
  children,
  accessibleLabel,
  className,
}: MessageScrollerButtonProps) {
  const labels = useLabels("message-scroller", LABELS)
  const scroller = useScroller("MessageScrollerButton")
  const { atEnd, atStart, heading } = useEdges(scroller)
  const active = direction === "end" ? !atEnd : !atStart
  // Bấm rồi thì trên đường cuộn đã thấy hết tin mới, nơi dùng bỏ chữ đi: giữ chữ cũ cho tới khi nút mờ hẳn, không co lại
  // giữa chừng.
  const frozen = !active || heading === direction
  const [text, setText] = React.useState(children)
  if (!frozen && text !== children) setText(children)
  const label = frozen ? text : children
  const own = React.useRef<HTMLButtonElement>(null)
  const focused = React.useRef(false)
  const labelled = Boolean(label)
  // Có chữ hay không là hai nút khác nhau: focus theo sang nút mới. Nút ẩn đi thì focus về vùng cuộn.
  React.useLayoutEffect(() => {
    if (!focused.current) return
    if (active) own.current?.focus({ preventScroll: true })
    else scroller.focus()
  }, [active, labelled, scroller])
  const icon = (
    <ArrowDownIcon
      className={direction === "start" ? "rotate-180" : undefined}
    />
  )
  const shared = {
    ref: own,
    size: "sm",
    hierarchy: "secondary",
    "data-slot": "message-scroller-button",
    "data-direction": direction,
    "data-active": active,
    // 0 chứ không bỏ trống: Safari chỉ đưa focus vào nút vừa chạm khi nút có tabindex, focus có vào nút thì mới về được vùng cuộn.
    tabIndex: active ? 0 : -1,
    "aria-hidden": active ? undefined : true,
    onFocus: () => {
      focused.current = true
    },
    onBlur: () => {
      focused.current = false
    },
    onClick: () =>
      direction === "end" ? scroller.scrollToEnd() : scroller.scrollToStart(),
    className: cn(
      "absolute left-1/2 z-10 -translate-x-1/2 rounded-full shadow-md transition-[translate,scale,opacity] duration-200 motion-reduce:transition-none print:hidden",
      direction === "end" ? "bottom-2xl" : "top-2xl",
      active
        ? "translate-y-0 scale-100 opacity-100"
        : cn(
            "pointer-events-none scale-95 opacity-0",
            direction === "end" ? "translate-y-full" : "-translate-y-full"
          ),
      className
    ),
  } as const
  if (labelled)
    return (
      <Button {...shared} iconLeading={icon} aria-label={accessibleLabel}>
        {label}
      </Button>
    )
  return (
    <IconButton
      {...shared}
      icon={icon}
      accessibleLabel={
        accessibleLabel ?? (direction === "end" ? labels.toEnd : labels.toStart)
      }
    />
  )
}

/** Điều khiển cuộn từ ngoài: scrollToEnd, scrollToStart, scrollToItem(messageId, { align, behavior }); atEnd, atStart. */
function useMessageScroller() {
  const scroller = useScroller("useMessageScroller")
  const { atEnd, atStart } = useEdges(scroller)
  const { scrollToEnd, scrollToStart, scrollToItem } = scroller
  return { scrollToEnd, scrollToStart, scrollToItem, atEnd, atStart }
}

/** Người đọc đang ở đâu: lượt đang đọc và các hàng đang thấy. Chỉ vẽ lại nơi dùng, và chỉ khi kết quả đổi. */
function useMessageScrollerVisibility(): MessageScrollerVisibility {
  const { reading, subscribeReading } = useScroller(
    "useMessageScrollerVisibility"
  )
  return React.useSyncExternalStore(
    subscribeReading,
    reading.get,
    () => NOWHERE
  )
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerVisibility,
}
export type {
  MessageScrollerProviderProps,
  MessageScrollerItemProps,
  MessageScrollerButtonProps,
  MessageScrollerVisibility,
}
