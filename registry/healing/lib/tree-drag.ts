import { capturePointer } from "@/registry/healing/lib/hold-pointer"
import { isRtl } from "@/registry/healing/lib/rtl"
import type { TreeMove } from "@/registry/healing/lib/tree"

// Phần trong của Tree view: đọc cây trên màn hình (role treeitem, aria-level, data-value) và theo một lần kéo bằng chuột,
// bút hoặc ngón tay. Chỉ báo chỗ sẽ đặt, không vẽ gì và không đổi dữ liệu: Tree view và nơi dùng lo hai việc đó.

const ITEM = "[role=treeitem]"
const LIST = "[role=group], [role=tree]"

/** Các mục đang thấy, từ trên xuống. Nhánh đóng không render con nên thứ tự DOM là thứ tự nhìn thấy. */
export const treeItems = (tree: ParentNode) =>
  Array.from(tree.querySelectorAll<HTMLElement>(ITEM))
export const treeItem = (tree: ParentNode | null, value: string) =>
  tree ? treeItems(tree).find((el) => valueOf(el) === value) : undefined

export const valueOf = (el: HTMLElement) => el.dataset.value ?? ""
export const labelOf = (el: HTMLElement) => el.dataset.label ?? ""
export const levelOf = (el: HTMLElement) =>
  Number(el.getAttribute("aria-level"))
export const isOff = (el: HTMLElement | null | undefined) =>
  el?.getAttribute("aria-disabled") === "true"

/** Chỗ của một mục giữa các mục cùng cấp. */
export function placeOf(el: HTMLElement) {
  const list = el.parentElement!.closest<HTMLElement>(LIST)!
  const siblings = treeItems(list).filter(
    (item) => item.parentElement!.closest(LIST) === list
  )
  const index = siblings.indexOf(el)
  const parent = list.closest<HTMLElement>(ITEM)
  const prev: HTMLElement | undefined = siblings[index - 1]
  const next: HTMLElement | undefined = siblings[index + 1]
  return {
    index,
    count: siblings.length,
    prev,
    next,
    parent,
    /** Khác đi khi và chỉ khi mục sang chỗ khác. */
    key: `${index} ${parent ? valueOf(parent) : ""}`,
  }
}

export type TreeStep = "up" | "down" | "into" | "out"

/**
 * Chuyển một bước: up, down giữa các mục cùng cấp; into: vào mục ngay phía trên; out: ra khỏi nhánh, đứng ngay sau nhánh đó.
 * null khi không còn chỗ, ví dụ up ở mục đầu tiên.
 */
export function treeStep(el: HTMLElement, step: TreeStep): TreeMove | null {
  const { prev, next, parent } = placeOf(el)
  const target = step === "down" ? next : step === "out" ? parent : prev
  if (!target) return null
  return {
    value: valueOf(el),
    target: valueOf(target),
    position: step === "up" ? "before" : step === "into" ? "inside" : "after",
  }
}

/** Đi quá chừng này (px) mới là kéo, ít hơn là bấm. */
const SLOP = 4
/** Mỗi cấp của cây lùi 24 px. */
const INDENT = 24
/** Ra ngoài cây quá chừng này (px) thì không có chỗ đặt: thả là huỷ. */
const REACH = 48
/** Dừng trên một nhánh đang đóng chừng này (ms) thì nhánh mở ra. */
const OPEN_AFTER = 600

/** Chỗ sẽ đặt khi thả, kèm khung để vẽ nó: cả hàng (inside) hoặc vạch 2 px ở khe giữa hai hàng, tính trong khung của cây. */
export type TreeDrop = {
  move: TreeMove
  top: number
  left: number
  width: number
  height: number
}

/** Các khung cuộn chứa cây, từ trong ra ngoài, kể cả khung chưa đầy: nhánh mở ra giữa lúc kéo có thể làm nó dài thêm. */
function scrollersOf(tree: HTMLElement) {
  const found: Element[] = []
  for (
    let el: HTMLElement | null = tree;
    el && el !== document.body;
    el = el.parentElement
  ) {
    const { overflowY, position } = getComputedStyle(el)
    if (/auto|scroll/.test(overflowY)) found.push(el)
    // Khung nổi (Dialog, Drawer): không cuộn trang phía sau.
    if (position === "fixed") return found
  }
  if (document.scrollingElement) found.push(document.scrollingElement)
  return found
}

/** Phần đang thấy được của một khung cuộn. */
function viewOf(el: Element) {
  if (el === document.scrollingElement)
    return { top: 0, bottom: window.innerHeight }
  const top = el.getBoundingClientRect().top + el.clientTop
  return {
    top: Math.max(0, top),
    bottom: Math.min(window.innerHeight, top + el.clientHeight),
  }
}

/** Con trỏ gần mép trên, mép dưới thì cuộn, càng sát mép càng nhanh. Khung trong hết chỗ cuộn thì tới khung ngoài. */
function scrollNear(scrollers: Element[], y: number, ms: number) {
  for (const el of scrollers) {
    const { top, bottom } = viewOf(el)
    const edge = Math.min(48, (bottom - top) / 4)
    const over =
      y < top + edge
        ? Math.max(y - top - edge, -edge)
        : y > bottom - edge
          ? Math.min(y - bottom + edge, edge)
          : 0
    if (!over) continue
    const before = el.scrollTop
    // Trang có scroll-behavior: smooth thì cuộn ở từng khung hình sẽ giật.
    el.scrollBy?.({ top: (over * ms) / 64, behavior: "instant" })
    if (el.scrollTop !== before) return
  }
}

/**
 * Chỗ đặt dưới con trỏ. Giữa một hàng: vào trong mục đó. Gần mép hàng: khe giữa hai hàng.
 * Một khe có thể thuộc nhiều cấp (dưới mục cuối của nhánh): giữ cấp của mục đang kéo, kéo ngang mỗi 24 px đổi một cấp.
 */
function findDrop(
  tree: HTMLElement,
  held: HTMLElement,
  scrollers: Element[],
  at: { x: number; y: number; dx: number },
  allowed: (move: TreeMove) => boolean
): TreeDrop | null {
  const box = tree.getBoundingClientRect()
  const views = scrollers.map(viewOf)
  const top = Math.max(box.top, ...views.map((view) => view.top))
  const bottom = Math.min(box.bottom, ...views.map((view) => view.bottom))
  if (at.x < box.left - REACH || at.x > box.right + REACH) return null
  if (at.y < top - REACH || at.y > bottom + REACH) return null
  const y = Math.min(Math.max(at.y, top + 1), bottom - 1)

  const rows = treeItems(tree).map((el) => ({
    el,
    rect: el.firstElementChild!.getBoundingClientRect(),
  }))
  // Mục đang kéo và các mục con của nó không phải chỗ đặt.
  const others = rows.filter(({ el }) => !held.contains(el))
  const value = valueOf(held)
  const own = placeOf(held)
  const drop = (move: TreeMove, area: Omit<TreeDrop, "move">) => ({
    move,
    top: area.top - box.top - tree.clientTop + tree.scrollTop,
    left: area.left - box.left - tree.clientLeft + tree.scrollLeft,
    width: area.width,
    height: area.height,
  })

  // Khe nằm ngay trước others[gap]. Con trỏ đang ở trên chính mục đó: khe tại chỗ của nó.
  const over = rows.find(({ rect }) => y < rect.bottom + 1) ?? rows.at(-1)!
  let gap = rows.findIndex(({ el }) => el === held)
  if (!held.contains(over.el)) {
    const part = (y - over.rect.top) / over.rect.height
    const move: TreeMove = {
      value,
      target: valueOf(over.el),
      position: "inside",
    }
    if (part > 0.25 && part < 0.75 && allowed(move))
      // Đã là mục cuối của chính nhánh đó: không có gì đổi.
      return over.el === own.parent && !own.next ? null : drop(move, over.rect)
    gap = others.indexOf(over) + (part < 0.5 ? 0 : 1)
  }

  const above = gap > 0 ? others[gap - 1] : undefined
  const next = others.at(gap)
  const near = above ?? next
  if (!near) return null
  // Cấp thấp nhất là cấp của hàng dưới, cao nhất là cấp của hàng trên (đang mở thì thêm một).
  const low = next ? levelOf(next.el) : 1
  const open = above?.el.getAttribute("aria-expanded") === "true"
  const high = above ? levelOf(above.el) + (open ? 1 : 0) : low
  const wanted = levelOf(held) + Math.round(at.dx / INDENT)
  const levels = Array.from({ length: high - low + 1 }, (_, i) => low + i)
  // Cấp muốn đặt nằm ngoài khoảng, hoặc không được phép, thì lấy cấp gần nhất.
  levels.sort((a, b) => Math.abs(a - wanted) - Math.abs(b - wanted))
  for (const level of levels) {
    // Cùng cấp với hàng dưới: ngay trước hàng dưới. Sâu hơn: ngay sau mục phía trên ở cấp đó.
    let el = level === low ? next?.el : undefined
    const position = el ? "before" : "after"
    if (!el) {
      el = above!.el
      while (levelOf(el) > level)
        el = el.parentElement!.closest<HTMLElement>(ITEM)!
    }
    // Vẫn là chỗ cũ: kể cả khi nhánh phía trên chỉ có đúng một mục là mục đang kéo.
    if (
      levelOf(el) < level ||
      el === (position === "after" ? own.prev : own.next)
    )
      return null
    const move: TreeMove = { value, target: valueOf(el), position }
    if (!allowed(move)) continue
    const indent = 8 + (level - 1) * INDENT
    // Đầu và cuối cây: vạch lùi vào trong 3 px, đủ cho chấm tròn đầu vạch, để không bị khung cuộn cắt hay làm khung dài thêm.
    const { top, bottom, left } = near.rect
    return drop(move, {
      top: !above ? top + 3 : next ? bottom : bottom - 5,
      left: isRtl(tree) ? left : left + indent,
      width: near.rect.width - indent,
      height: 2,
    })
  }
  return null
}

/** Theo một lần kéo: từ lúc nhấn tay kéo tới lúc thả hoặc huỷ (Escape, rời cửa sổ, mục bị gỡ khỏi cây). */
export function startTreeDrag(
  press: { currentTarget: HTMLElement; pointerId: number } & Pick<
    PointerEvent,
    "clientX" | "clientY"
  >,
  tree: HTMLElement,
  held: HTMLElement,
  on: {
    /** Con trỏ đã đi đủ xa để là kéo. */
    start: (e: PointerEvent) => void
    /** Chỗ sẽ đặt vừa đổi. */
    aim: (drop: TreeDrop | null) => void
    /** Đang dừng trên một nhánh đóng. */
    open: (value: string) => void
    /** null: huỷ, hoặc thả ở chỗ không đặt được. */
    end: (move: TreeMove | null) => void
    allowed: (move: TreeMove) => boolean
  }
) {
  const { currentTarget: grip, pointerId, clientX: startX } = press
  const startY = press.clientY
  const listening = new AbortController()
  const scrollers = scrollersOf(tree)
  // Viết từ phải sang trái: kéo sang trái mới là vào sâu thêm.
  const turn = isRtl(tree) ? -1 : 1
  // Mỗi chỗ chỉ hỏi một lần, không hỏi lại ở từng khung hình.
  const answers = new Map<string, boolean>()
  let x = startX
  let y = startY
  let dragging = false
  let drop: TreeDrop | null = null
  let frame = 0
  let last = 0
  let rest = { value: "", since: 0 }

  function allowed(move: TreeMove) {
    const key = `${move.position} ${move.target}`
    const answer = answers.get(key) ?? on.allowed(move)
    answers.set(key, answer)
    return answer
  }

  function aim() {
    const next = findDrop(
      tree,
      held,
      scrollers,
      { x, y, dx: (x - startX) * turn },
      allowed
    )
    if (JSON.stringify(next) === JSON.stringify(drop)) return
    drop = next
    on.aim(next)
  }

  function finish(place: boolean) {
    listening.abort()
    cancelAnimationFrame(frame)
    if (!dragging) return
    if (place) aim()
    on.end(place && drop ? drop.move : null)
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    if (!grip.isConnected) return finish(false)
    scrollNear(scrollers, y, last ? now - last : 0)
    last = now
    aim()
    const over = drop?.move.position === "inside" ? drop.move.target : ""
    if (over !== rest.value) rest = { value: over, since: now }
    else if (over && now - rest.since > OPEN_AFTER) {
      rest.since = Infinity
      on.open(over)
    }
  }

  function listen<K extends "pointermove" | "pointerup" | "pointercancel">(
    type: K,
    run: (e: PointerEvent) => void
  ) {
    window.addEventListener(type, (e) => e.pointerId === pointerId && run(e), {
      signal: listening.signal,
    })
  }

  capturePointer(grip, pointerId)
  listen("pointermove", (e) => {
    x = e.clientX
    y = e.clientY
    if (dragging || Math.hypot(x - startX, y - startY) < SLOP) return
    dragging = true
    on.start(e)
    frame = requestAnimationFrame(tick)
  })
  listen("pointerup", (e) => {
    x = e.clientX
    y = e.clientY
    finish(true)
  })
  listen("pointercancel", () => finish(false))
  window.addEventListener("blur", () => finish(false), {
    signal: listening.signal,
  })
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape" || !dragging) return
      // Chỉ huỷ lần kéo, không đóng Dialog, Drawer đang chứa cây.
      e.preventDefault()
      e.stopImmediatePropagation()
      finish(false)
    },
    { signal: listening.signal, capture: true }
  )
}
