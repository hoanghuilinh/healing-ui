"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import GridDotsIcon from "@healing-icons/react/outline/grid-dots"
import IndentDecreaseIcon from "@healing-icons/react/outline/indent-decrease"
import IndentIncreaseIcon from "@healing-icons/react/outline/indent-increase"
import MinusIcon from "@healing-icons/react/outline/minus"

import { asWritten, OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { flowKey, isRtl, usePortalDir } from "@/registry/healing/lib/rtl"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { tickTreeItem, treeTicks, type TreeBranch, type TreeMove } from "@/registry/healing/lib/tree"
import {
  isOff,
  labelOf,
  placeOf,
  startTreeDrag,
  treeItem,
  treeItems,
  treeStep,
  valueOf,
  type TreeDrop,
  type TreeStep,
} from "@/registry/healing/lib/tree-drag"
import { cn } from "@/registry/healing/lib/utils"
import { useIsApple } from "@/registry/healing/ui/kbd"
import { Menu, MenuContent, MenuItem, MenuShortcut, MenuTrigger } from "@/registry/healing/ui/menu"

// Tree view theo Figma Tree view 12451:566966, .Tree view item 12450:557173 và .Tree view connector 12450:557109
// (docs/mapping/tree-view.md). Base UI chưa có Tree: tự dựng theo APG Tree view.
// role tree, treeitem (aria-expanded, aria-selected hoặc aria-checked, aria-level), group; roving tabindex;
// phím ↑ ↓ → ← Home End, Enter, Space, gõ chữ. Nhánh đóng không render con, nên "mục đang thấy" lấy theo thứ tự DOM.
// Có onMove thì mỗi mục chuyển chỗ được bằng ba cách: kéo tay kéo, Alt cùng phím mũi tên, bấm tay kéo để mở menu
// (WCAG 2.5.7: không kéo được thì vẫn làm được bằng một ngón tay hoặc một nút chuột).

const LABELS = {
  /** Tên của tay kéo. */
  move: (name: string) => `Move ${name}`,
  up: "Move up",
  down: "Move down",
  /** Không có name: phía trên không có mục nào cùng cấp. */
  into: (name?: string) => (name ? `Move into ${name}` : "Move into item above"),
  /** Không có name: mục đang ở cấp ngoài cùng. */
  out: (name?: string) => (name ? `Move out of ${name}` : "Move out"),
  /** Báo cho trình đọc màn hình khi mục đã sang chỗ mới. */
  moved: (name: string, position: number, count: number, parent?: string) =>
    `${name} moved to ${position} of ${count}${parent ? ` in ${parent}` : ""}`,
  /** Báo khi không chuyển được. */
  blocked: (name: string) => `${name} can’t move there`,
}

type TreeViewLabels = typeof LABELS
type Size = "sm" | "md"
type SelectionMode = "single" | "multiple" | "none"

/** Phần của TreeView mà tay kéo cần. */
type Reorder = {
  /** Một menu dùng chung cho mọi tay kéo. */
  menu: MenuPrimitive.Handle<unknown>
  /** Mục đang được kéo. */
  dragging: string | null
  name: (label: string) => string
  /** Nhấn tay kéo: đi quá vài px là kéo, thả ngay tại chỗ là bấm (mở menu). */
  grab: (e: React.PointerEvent<HTMLElement>, icon: React.ReactNode) => void
  /** Cú click ngay sau khi kéo thì không phải là bấm. */
  wasDragged: (e: React.MouseEvent) => boolean
}

type TreeCtxValue = {
  size: Size
  mode: SelectionMode
  guides: boolean
  expanded: ReadonlySet<string>
  selected: ReadonlySet<string>
  /** Nhánh mới chọn một phần (chỉ khi multiple). */
  mixed: ReadonlySet<string>
  focused: string | null
  reorder: Reorder | null
  toggle: (value: string, open?: boolean) => void
  select: (value: string) => void
  setFocused: (value: string) => void
}

const TreeCtx = React.createContext<TreeCtxValue | null>(null)
const LevelCtx = React.createContext(1)

function useTree() {
  const ctx = React.useContext(TreeCtx)
  if (!ctx) throw new Error("TreeViewItem must be used inside <TreeView>.")
  return ctx
}

function useControlledList(value: string[] | undefined, defaultValue: string[], onChange?: (v: string[]) => void) {
  const [inner, setInner] = React.useState(defaultValue)
  const set = React.useCallback(
    (next: string[]) => {
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [value, onChange]
  )
  return [value ?? inner, set] as const
}

/**
 * Các mục đọc từ JSX con, kể cả trong nhánh đang đóng (chưa render): phần tử có value và label là một mục,
 * thứ khác (Fragment, component bọc) thì nhìn tiếp vào children của nó.
 */
function readBranches(nodes: React.ReactNode): TreeBranch[] {
  const found: TreeBranch[] = []
  React.Children.forEach(nodes, (child) => {
    if (!React.isValidElement<Partial<TreeViewItemProps>>(child)) return
    const { value, label, disabled, children } = child.props
    const inside = readBranches(children)
    if (typeof value === "string" && typeof label === "string") found.push({ value, disabled, children: inside })
    else found.push(...inside)
  })
  return found
}

const STEP_KEYS: Record<string, TreeStep> = { ArrowUp: "up", ArrowDown: "down", ArrowRight: "into", ArrowLeft: "out" }

const SIGN = { ArrowRight: "→", ArrowLeft: "←" }

/** Chỗ cần có bên cạnh tay kéo: menu thường rộng 216 tới 260, thêm khe 8. */
const MENU_WIDTH = 270

/** Menu của tay kéo đang nói về mục nào, lúc này chuyển được đi đâu. */
type MenuPlace = {
  value: string
  above?: string
  parent?: string
  can: Record<TreeStep, boolean>
  rtl: boolean
  /** Chỗ của tay kéo lúc mở: mục đi chỗ khác thì menu vẫn đứng yên, để bấm liền nhiều lần. */
  grip: DOMRect
}

function MoveMenu({ place, labels, onStep, ...props }: { place: MenuPlace; labels: TreeViewLabels; onStep: (step: TreeStep) => void } & Pick<React.ComponentProps<typeof MenuContent>, "finalFocus">) {
  const apple = useIsApple()
  const item = (step: TreeStep, icon: React.ReactNode, text: string, key: string, arrow: string) => (
    <MenuItem
      // Lên, xuống: menu ở lại để bấm tiếp. Vào, ra: mục đã sang nhánh khác, menu đóng.
      closeOnClick={step === "into" || step === "out"}
      disabled={!place.can[step]}
      aria-keyshortcuts={`Alt+${key}`}
      onClick={() => onStep(step)}
    >
      {icon}
      <span className="min-w-0 flex-1 truncate" onPointerEnter={titleWhenCut}>{text}</span>
      <MenuShortcut aria-hidden="true" className="pointer-coarse:hidden">
        {apple ? "⌥" : "Alt "}
        {arrow}
      </MenuShortcut>
    </MenuItem>
  )
  // Bên ngoài tay kéo thì không che mục nào. Hết chỗ (điện thoại, cây sát mép): mở dưới hàng, mục đang chuyển vẫn thấy được.
  const beside = place.rtl ? place.grip.left > MENU_WIDTH : place.grip.right + MENU_WIDTH < window.innerWidth
  const [into, out] = place.rtl ? (["ArrowLeft", "ArrowRight"] as const) : (["ArrowRight", "ArrowLeft"] as const)
  return (
    <MenuContent
      side={!beside ? "bottom" : place.rtl ? "left" : "right"}
      align={beside ? "start" : "end"}
      anchor={{ getBoundingClientRect: () => place.grip }}
      {...props}
    >
      {item("up", <ArrowUpIcon aria-hidden="true" />, labels.up, "ArrowUp", "↑")}
      {item("down", <ArrowDownIcon aria-hidden="true" />, labels.down, "ArrowDown", "↓")}
      {item("into", <IndentIncreaseIcon aria-hidden="true" className="rtl:-scale-x-100" />, labels.into(place.above), into, SIGN[into])}
      {item("out", <IndentDecreaseIcon aria-hidden="true" className="rtl:-scale-x-100" />, labels.out(place.parent), out, SIGN[out])}
    </MenuContent>
  )
}

/** Bản xem trước đi theo con trỏ; với ngón tay thì nằm phía trên ngón cho khỏi bị che. Luôn nằm trọn trong màn hình. */
function DragPreview({ at, children }: { at: PointerEvent; children: React.ReactNode }) {
  const own = React.useRef<HTMLDivElement>(null)
  const dir = usePortalDir()
  React.useLayoutEffect(() => {
    const el = own.current!
    const follow = (e: PointerEvent) => {
      if (e.pointerId !== at.pointerId) return
      const left = Math.min(e.clientX + 12, window.innerWidth - el.offsetWidth - 8)
      const below = Math.min(e.clientY + 12, window.innerHeight - el.offsetHeight - 8)
      const top = e.pointerType === "touch" ? e.clientY - el.offsetHeight - 32 : below
      el.style.translate = `${Math.max(8, left)}px ${Math.max(8, top)}px`
    }
    follow(at)
    window.addEventListener("pointermove", follow)
    return () => window.removeEventListener("pointermove", follow)
  }, [at])
  return createPortal(
    <div
      ref={own}
      dir={dir}
      aria-hidden="true"
      data-slot="tree-view-preview"
      className="pointer-events-none fixed top-0 z-50 flex max-w-60 items-center gap-sm rounded-sm bg-primary px-md py-sm text-sm font-semibold text-primary shadow-lg ring ring-(--color-border-secondary-alt)"
      // Dịch theo con trỏ, tính từ mép trái màn hình ở cả hai chiều viết.
      style={{ left: 0 }}
    >
      {children}
    </div>,
    document.body
  )
}

type TreeViewProps = Omit<React.ComponentProps<"ul">, "onSelect"> & {
  /** sm (mặc định) · md: mục cao 32, 36 px. */
  size?: Size
  /** single (mặc định) · multiple (ô chọn, aria-multiselectable) · none. */
  selectionMode?: SelectionMode
  /**
   * Khi multiple: chọn nhánh là chọn mọi mục bên trong, nhánh mới chọn một phần hiện dấu gạch. Mặc định true.
   * false: mỗi mục một ô chọn riêng. Mục nằm trong component tự viết thì cây không đọc được: truyền dữ liệu của cây vào đây.
   */
  cascade?: boolean | readonly TreeBranch[]
  /** Giá trị các nhánh đang mở (có điều khiển). */
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (value: string[]) => void
  /** Giá trị các mục đã chọn (có điều khiển). single chỉ giữ một. */
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (value: string[]) => void
  /**
   * Cho chuyển chỗ các mục: hiện tay kéo, nhận Alt cùng phím mũi tên. Cây chỉ báo chỗ mới,
   * nơi dùng đổi dữ liệu, thường bằng moveTreeItem của lib/tree.
   */
  onMove?: (move: TreeMove) => void
  /** Trả về false để cấm một chỗ đặt, ví dụ không cho đặt gì vào trong một tệp. */
  canMove?: (move: TreeMove) => boolean
  /** Đường nối các cấp (Figma Level connector). Mặc định true. */
  guides?: boolean
  /** Chữ có sẵn: tên tay kéo, menu chuyển chỗ, câu báo cho trình đọc màn hình. */
  labels?: Partial<TreeViewLabels>
}

/** Cây phân cấp mở, thu được (role tree). Cần tên: aria-label hoặc aria-labelledby. */
function TreeView({
  size = "sm",
  selectionMode = "single",
  cascade = true,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  onMove,
  canMove,
  guides = true,
  labels: labelsProp,
  className,
  children,
  onKeyDown,
  onFocus,
  onBlur,
  ref,
  ...props
}: TreeViewProps) {
  const labels = useLabels("tree-view", LABELS, labelsProp)
  const [expandedList, setExpanded] = useControlledList(expandedProp, defaultExpanded, onExpandedChange)
  const [selectedList, setSelected] = useControlledList(selectedProp, defaultSelected, onSelectedChange)
  const expanded = React.useMemo(() => new Set(expandedList), [expandedList])
  const branches = React.useMemo(() => {
    if (selectionMode !== "multiple" || !cascade) return []
    return cascade === true ? readBranches(children) : cascade
  }, [selectionMode, cascade, children])
  const ticks = React.useMemo(() => treeTicks(branches, selectedList), [branches, selectedList])
  const [focused, setFocused] = React.useState<string | null>(null)
  const own = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const typeahead = React.useRef({ text: "", at: 0 })
  /** Mục đang giữ focus và thứ tự của nó, để trả focus lại khi React cắm mục sang nhánh khác hoặc gỡ đi. */
  const holding = React.useRef<{ value: string; index: number } | null>(null)

  const toggle = React.useCallback(
    (value: string, open?: boolean) => {
      const isOpen = expanded.has(value)
      const next = open ?? !isOpen
      if (next === isOpen) return
      // Thu nhánh đang chứa điểm Tab: điểm Tab về nhánh đó, không mất khỏi cây.
      if (!next && focused && focused !== value && treeItem(treeItem(own.current, value) ?? null, focused)) setFocused(value)
      setExpanded(next ? [...expandedList, value] : expandedList.filter((v) => v !== value))
    },
    [expanded, expandedList, setExpanded, focused]
  )

  const select = React.useCallback(
    (value: string) => {
      if (selectionMode === "none") return
      setSelected(selectionMode === "single" ? [value] : tickTreeItem(branches, selectedList, value))
    },
    [selectionMode, branches, selectedList, setSelected]
  )

  function focusItem(target: HTMLElement | undefined | null) {
    if (!target) return
    setFocused(valueOf(target))
    target.focus()
  }

  // Chuyển chỗ: một menu cho mọi tay kéo, một lần kéo đang diễn ra, một lần chuyển đang chờ nơi dùng đổi dữ liệu.
  const [menu] = React.useState(() => MenuPrimitive.createHandle<unknown>())
  const [place, setPlace] = React.useState<MenuPlace | null>(null)
  const [drag, setDrag] = React.useState<{ value: string; label: string; icon: React.ReactNode; at: PointerEvent } | null>(null)
  const [drop, setDrop] = React.useState<TreeDrop | null>(null)
  /** focus: đưa focus về mục đó, có vẽ viền (phím) hay không (chuột); null: để yên. */
  const moved = React.useRef<{ value: string; from: string; focus: "key" | "pointer" | null } | null>(null)
  const dragged = React.useRef(false)
  const status = React.useRef<HTMLSpanElement>(null)

  function announce(text: string) {
    const el = status.current
    // Câu giống hệt câu trước thì trình đọc màn hình không đọc lại: thêm một khoảng trắng để nó thành câu mới.
    if (el) el.textContent = el.textContent === text ? `${text}\u00a0` : text
  }

  function allowed(move: TreeMove) {
    const el = treeItem(own.current, move.value)
    const target = treeItem(own.current, move.target)
    if (!el || !target) return false
    // Mục bị khoá không nhận thêm mục nào từ ngoài vào.
    const into = move.position === "inside" ? target : placeOf(target).parent
    if (isOff(into) && into !== placeOf(el).parent) return false
    return canMove?.(move) ?? true
  }

  function commit(move: TreeMove, focus: "key" | "pointer" | null) {
    const el = treeItem(own.current, move.value)
    if (!el) return
    moved.current = { value: move.value, from: placeOf(el).key, focus }
    onMove?.(move)
    // Vào một nhánh đang đóng: mở ra để thấy mục vừa tới.
    if (move.position === "inside") toggle(move.target, true)
  }

  function stepItem(value: string, step: TreeStep, focus: "key" | null) {
    const el = treeItem(own.current, value)
    if (!el) return
    const move = el.dataset.movable ? treeStep(el, step) : null
    if (move && allowed(move)) commit(move, focus)
    else announce(labels.blocked(labelOf(el)))
  }

  function describe(el: HTMLElement, grip: DOMRect): MenuPlace {
    const { prev, parent } = placeOf(el)
    const can = (step: TreeStep) => {
      const move = treeStep(el, step)
      return move !== null && allowed(move)
    }
    return {
      value: valueOf(el),
      above: prev && labelOf(prev),
      parent: parent ? labelOf(parent) : undefined,
      can: { up: can("up"), down: can("down"), into: can("into"), out: can("out") },
      rtl: isRtl(el),
      grip,
    }
  }

  // Lần kéo đang diễn ra luôn gọi hàm mới nhất: nơi dùng và cây có thể vẽ lại giữa chừng.
  const latest = React.useRef({ allowed, commit, toggle })
  React.useLayoutEffect(() => {
    latest.current = { allowed, commit, toggle }
  })

  const grab = React.useCallback((e: React.PointerEvent<HTMLElement>, icon: React.ReactNode) => {
    dragged.current = false
    const tree = own.current
    const held = e.currentTarget.closest<HTMLElement>("[role=treeitem]")
    if (!tree || !held || e.button !== 0 || !e.isPrimary) return
    const value = valueOf(held)
    setFocused(value)
    startTreeDrag(e, tree, held, {
      start(at) {
        dragged.current = true
        setDrag({ value, label: labelOf(held), icon, at })
      },
      aim: setDrop,
      open(target) {
        if (treeItem(tree, target)?.getAttribute("aria-expanded") === "false") latest.current.toggle(target, true)
      },
      end(move) {
        setDrag(null)
        setDrop(null)
        if (move) latest.current.commit(move, "pointer")
      },
      allowed: (move) => latest.current.allowed(move),
    })
  }, [])

  // Sau mỗi lần vẽ, vì dữ liệu là của nơi dùng: chỉ đọc DOM mới biết mục vừa chuyển đã tới chỗ mới, mục đang giữ focus còn không.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- cố ý không có danh sách phụ thuộc; setState chỉ khi DOM đã đổi
  React.useLayoutEffect(() => {
    const tree = own.current
    if (!tree) return
    // Mục giữ điểm Tab không còn nữa: cây nhận lại Tab. Đứng trước chỗ trả focus bên dưới, vì mục nhận focus sẽ thành điểm Tab.
    if (focused !== null && !treeItem(tree, focused)) setFocused(null)
    const wait = moved.current
    const el = wait && treeItem(tree, wait.value)
    if (el && placeOf(el).key !== wait.from) {
      moved.current = null
      const { index, count, parent } = placeOf(el)
      announce(labels.moved(labelOf(el), index + 1, count, parent ? labelOf(parent) : undefined))
      // Menu còn mở để bấm tiếp: các mục quanh nó đã khác.
      if (place) setPlace(describe(el, place.grip))
      const row = el.firstElementChild as HTMLElement
      row.animate?.([{ backgroundColor: "var(--color-bg-brand-secondary)", offset: 0 }], { duration: 800, easing: "ease-out" })
      // Luôn thấy mục ở chỗ mới, trừ khi người dùng đã sang chỗ khác trong lúc chờ dữ liệu.
      if (wait.focus || place) row.scrollIntoView?.({ block: "nearest" })
      // Thả bằng chuột thì không vẽ viền focus.
      if (wait.focus) el.focus({ preventScroll: true, focusVisible: wait.focus === "key" } as FocusOptions)
    }
    const { activeElement, body } = tree.ownerDocument
    if (holding.current && !tree.contains(activeElement)) {
      const { value, index } = holding.current
      holding.current = null
      if (!activeElement || activeElement === body) {
        const list = treeItems(tree)
        ;(treeItem(tree, value) ?? list[Math.min(index, list.length - 1)])?.focus()
      }
    }
  })

  function handleKeyDown(e: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(e)
    const current = e.target as HTMLElement
    // Chỉ khi chính mục đang giữ focus: phím bấm ở tay kéo, ở nút cuối hàng hay ở menu mở ra từ đó là của chúng.
    if (e.defaultPrevented || current.getAttribute("role") !== "treeitem" || !e.currentTarget.contains(current)) return
    const value = valueOf(current)
    // Viết từ phải sang trái: cây soi gương, nên ← là vào nhánh, → là ra.
    const key = flowKey(e)
    const step = STEP_KEYS[key]
    if (onMove && step && e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      // Kể cả khi không chuyển được: Alt cùng ← là Quay lại của trình duyệt.
      e.preventDefault()
      stepItem(value, step, "key")
      return
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const list = treeItems(e.currentTarget)
    const i = list.indexOf(current)
    const isParent = current.hasAttribute("aria-expanded")
    const isOpen = current.getAttribute("aria-expanded") === "true"
    let handled = true
    switch (key) {
      case "ArrowDown":
        focusItem(list[i + 1])
        break
      case "ArrowUp":
        focusItem(list[i - 1])
        break
      case "Home":
        focusItem(list[0])
        break
      case "End":
        focusItem(list[list.length - 1])
        break
      case "ArrowRight":
        if (isParent && !isOpen) toggle(value, true)
        else if (isOpen) focusItem(list[i + 1])
        break
      case "ArrowLeft":
        if (isOpen) toggle(value, false)
        else focusItem(placeOf(current).parent)
        break
      case "Enter":
      case " ":
        if (isOff(current)) break
        if (selectionMode === "none" && isParent) toggle(value)
        else select(value)
        break
      default:
        // Gõ chữ: tới mục kế tiếp có nhãn bắt đầu bằng chuỗi vừa gõ (ghép trong 500 ms).
        if (e.key.length === 1 && e.key !== "*") {
          const t = typeahead.current
          t.text = e.timeStamp - t.at < 500 ? t.text + e.key.toLowerCase() : e.key.toLowerCase()
          t.at = e.timeStamp
          const order = [...list.slice(i + (t.text.length > 1 ? 0 : 1)), ...list.slice(0, i + 1)]
          focusItem(order.find((el) => labelOf(el).toLowerCase().startsWith(t.text)))
        } else handled = false
    }
    if (handled) e.preventDefault()
  }

  const movable = onMove !== undefined
  const dragging = drag?.value ?? null
  const name = labels.move
  const reorder = React.useMemo<Reorder | null>(() => {
    if (!movable) return null
    // Phím Enter, Space trên tay kéo cũng là click, với detail 0.
    const wasDragged = (e: React.MouseEvent) => e.detail > 0 && dragged.current
    return { menu, dragging, name, grab, wasDragged }
  }, [movable, menu, dragging, name, grab])

  const ctx = React.useMemo<TreeCtxValue>(
    () => ({ size, mode: selectionMode, guides, expanded, selected: ticks.on, mixed: ticks.mixed, focused, reorder, toggle, select, setFocused }),
    [size, selectionMode, guides, expanded, ticks, focused, reorder, toggle, select]
  )

  return (
    <TreeCtx.Provider value={ctx}>
      <LevelCtx.Provider value={1}>
        <ul
          ref={own}
          role="tree"
          data-slot="tree-view"
          aria-multiselectable={selectionMode === "multiple" || undefined}
          // Chưa có điểm Tab: chính cây nhận Tab rồi chuyển vào mục đã chọn đầu tiên đang thấy, không có thì mục đầu.
          tabIndex={focused === null ? 0 : undefined}
          onFocus={(e) => {
            onFocus?.(e)
            const list = treeItems(e.currentTarget)
            if (e.target === e.currentTarget) {
              focusItem(list.find((el) => ticks.on.has(valueOf(el))) ?? list[0])
              return
            }
            const el = e.target.closest<HTMLElement>("[role=treeitem]")
            if (el && e.currentTarget.contains(el)) holding.current = { value: valueOf(el), index: list.indexOf(el) }
          }}
          onBlur={(e) => {
            onBlur?.(e)
            holding.current = null
            // Người dùng đã đi nơi khác trong lúc chờ dữ liệu đổi: vẫn báo, nhưng không kéo focus về.
            if (moved.current) moved.current.focus = null
          }}
          className={cn("relative flex flex-col gap-xxs outline-none", className)}
          onKeyDown={handleKeyDown}
          {...props}
        >
          {children}
          {drop && (
            <li
              role="presentation"
              aria-hidden="true"
              data-slot="tree-view-drop"
              data-position={drop.move.position}
              className={cn(
                "pointer-events-none absolute border-brand",
                drop.move.position === "inside"
                  ? "rounded-sm border-2 bg-(--color-border-brand)/10"
                  : "border-t-2 before:absolute before:-top-[5px] before:-start-xs before:size-2 before:rounded-full before:border-2 before:border-brand before:bg-primary"
              )}
              style={{ top: drop.top, left: drop.left, width: drop.width, height: drop.height }}
            />
          )}
        </ul>
      </LevelCtx.Provider>
      {movable && (
        <>
          <span ref={status} role="status" aria-live="polite" className="sr-only" />
          <Menu
            handle={menu}
            size={size}
            onOpenChange={(open, { trigger }) => {
              const el = trigger?.closest<HTMLElement>("[role=treeitem]")
              if (open && trigger && el) setPlace(describe(el, trigger.getBoundingClientRect()))
            }}
          >
            {place && (
              <MoveMenu
                place={place}
                labels={labels}
                onStep={(step) => stepItem(place.value, step, null)}
                // Mục đã sang nhánh khác thì tay kéo cũ không còn: focus về tay kéo mới của nó.
                finalFocus={() =>
                  focusIsFree() && (treeItem(own.current, place.value)?.querySelector<HTMLElement>("[data-slot=tree-view-handle]") ?? true)
                }
              />
            )}
          </Menu>
          {drag && (
            <DragPreview at={drag.at}>
              {drag.icon && <span className="shrink-0 text-fg-quaternary [&_svg]:size-4.5">{drag.icon}</span>}
              <span dir="auto" className="truncate">
                {drag.label}
              </span>
            </DragPreview>
          )}
        </>
      )}
    </TreeCtx.Provider>
  )
}

// Mục cao 32, 36 (đệm dọc 6, 8); mỗi cấp lùi 24 px. Khúc cong vào mục cuối của nhánh dài 10, 12 px.
const ROW = { sm: "min-h-8 py-sm", md: "min-h-9 py-md" } as const
const BEND = { sm: "before:w-2.5", md: "before:w-3" } as const

type TreeViewItemProps = Omit<React.ComponentProps<"li">, "value"> & {
  /** Khoá duy nhất trong cây (bắt buộc). */
  value: string
  /** Nhãn của mục; cũng dùng cho gõ chữ để tìm. */
  label: string
  /** Icon trước nhãn (Figma showIcon), ví dụ FolderIcon fill. */
  icon?: React.ReactNode
  /** Phần cuối hàng: số đếm, badge, icon trạng thái (Figma showCheck). */
  trailing?: React.ReactNode
  /** Không chọn, không chuyển chỗ được và không nhận thêm mục nào vào trong; vẫn nhận focus (APG). */
  disabled?: boolean
  /** false: giữ mục này ở yên khi cây có onMove. Mặc định true. */
  movable?: boolean
  /** Các TreeViewItem con: có thì mục là nhánh (aria-expanded). */
  children?: React.ReactNode
}

/** Một mục của cây (treeitem). Lồng TreeViewItem làm con để thành nhánh. */
function TreeViewItem({
  value,
  label,
  icon,
  trailing,
  disabled,
  movable = true,
  children,
  className,
  style,
  onClick,
  onFocus,
  ...props
}: TreeViewItemProps) {
  const tree = useTree()
  const level = React.useContext(LevelCtx)
  const id = React.useId()
  const isParent = React.Children.toArray(children).length > 0
  const open = isParent && tree.expanded.has(value)
  const on = tree.selected.has(value)
  const mixed = tree.mixed.has(value)
  // Nhánh mới chọn một phần cũng có nền và chữ của mục đã chọn, như Figma.
  const marked = on || mixed
  const reorder = movable && !disabled ? tree.reorder : null
  const inside = level > 1 && tree.guides

  return (
    <li
      role="treeitem"
      data-slot="tree-view-item"
      data-value={value}
      data-label={label}
      data-movable={reorder ? true : undefined}
      data-dragging={reorder?.dragging === value || undefined}
      // Tên của mục là chữ trong hàng. Có tay kéo thì phải ghi rõ, nếu không tên của tay kéo cũng thành tên của mục.
      aria-labelledby={reorder && !props["aria-label"] ? (trailing ? `${id}-label ${id}-trailing` : `${id}-label`) : undefined}
      aria-level={level}
      aria-expanded={isParent ? open : undefined}
      aria-selected={tree.mode === "single" ? on : undefined}
      aria-checked={tree.mode === "multiple" ? (mixed ? "mixed" : on) : undefined}
      aria-disabled={disabled ? true : undefined}
      tabIndex={tree.focused === value ? 0 : -1}
      className={cn(
        "relative outline-none data-dragging:*:opacity-50",
        // Focus bằng phím: viền trong 2 px ở hàng của chính mục (không lan xuống con), nằm trên đường nối.
        "[&:focus-visible>[data-slot=tree-view-row]]:after:inset-ring-2 [&:focus-visible>[data-slot=tree-view-row]]:after:inset-ring-(--color-focus-ring)",
        // Tay kéo hiện khi mục đang giữ focus.
        "[&:focus>[data-slot=tree-view-row]_[data-slot=tree-view-handle]]:opacity-100",
        // Đường nối (Figma Level connector): mục nào chưa phải mục cuối thì kẻ dọc từ đáy hàng trên tới đáy của nhánh mình,
        // chạy qua cả các mục con; mục cuối thì cong vào (vẽ ở hàng).
        inside &&
          "after:pointer-events-none after:absolute after:-top-[5px] after:bottom-[3px] after:start-[calc(var(--tree-depth)*24px-8.5px)] after:border-s after:border-primary last:after:hidden",
        className
      )}
      style={{ "--tree-depth": level - 1, ...style } as React.CSSProperties}
      onFocus={(e) => {
        onFocus?.(e)
        if (e.target === e.currentTarget) tree.setFocused(value)
      }}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        e.stopPropagation()
        const target = e.target as Element
        // Nút, link ở cuối hàng, hoặc menu mở ra từ đó (portal): việc của chúng, không phải bấm vào mục.
        if (target.closest("[role=treeitem], a, button, input, select, textarea") !== e.currentTarget) return
        const onBox = target.closest("[data-slot=tree-view-box]") !== null
        const onArrow = isParent && target.closest("[data-slot=tree-view-arrow]") !== null
        tree.setFocused(value)
        if (isParent && !onBox) tree.toggle(value)
        // Chọn nhiều: bấm hàng của nhánh chỉ mở, thu; bấm ô chọn mới chọn cả nhánh.
        if (!disabled && !onArrow && (onBox || !isParent || tree.mode !== "multiple")) tree.select(value)
      }}
      {...props}
    >
      <div
        data-slot="tree-view-row"
        className={cn(
          "group/tree-row relative flex cursor-pointer items-center gap-md rounded-sm pe-md ps-[calc(var(--tree-depth)*24px+8px)] text-sm transition-colors duration-100 motion-reduce:transition-none",
          "after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-sm",
          ROW[tree.size],
          inside && [
            "before:pointer-events-none before:absolute before:-top-[5px] before:bottom-[calc(50%-0.5px)] before:start-[calc(var(--tree-depth)*24px-8.5px)] before:rounded-es-md before:border-b before:border-s before:border-primary [li:not(:last-child)>&]:before:hidden",
            BEND[tree.size],
          ],
          // Tương phản cao: chọn một thì tô cả hàng; chọn nhiều thì ô chọn đã tô, hàng chỉ có viền.
          marked && ["bg-secondary", tree.mode === "single" ? "forced-highlight" : "forced-edge"],
          disabled ? "cursor-not-allowed opacity-50" : marked ? "hover:bg-secondary-hover" : "hover:bg-primary-hover"
        )}
      >
        {isParent ? (
          <span
            aria-hidden="true"
            data-slot="tree-view-arrow"
            className="relative shrink-0 text-fg-quaternary after:absolute after:-inset-xs"
          >
            <ChevronRightIcon
              className={cn("size-4 transition-transform duration-150 motion-reduce:transition-none rtl:-scale-x-100", open && "rotate-90 rtl:-rotate-90")}
            />
          </span>
        ) : (
          <span aria-hidden="true" className="size-4 shrink-0" />
        )}
        {tree.mode === "multiple" && (
          <span
            aria-hidden="true"
            data-slot="tree-view-box"
            className={cn(
              "relative inline-flex size-4 shrink-0 items-center justify-center rounded-xs after:absolute after:-inset-x-xs after:-inset-y-md",
              marked
                ? "bg-brand-control text-fg-on-brand-control shadow-xs-skeuomorphic forced-highlight"
                : "bg-primary inset-ring inset-ring-(--color-border-control)"
            )}
          >
            {mixed ? <MinusIcon strokeWidth={2.5} className="size-3" /> : on ? <CheckIcon strokeWidth={2.5} className="size-3" /> : null}
          </span>
        )}
        <span className={cn("flex min-w-0 flex-1 items-center", tree.size === "md" ? "gap-md" : "gap-sm")}>
          {icon && (
            <span aria-hidden="true" className="shrink-0 text-fg-quaternary [&_svg]:size-4.5">
              {icon}
            </span>
          )}
          <span
            id={`${id}-label`}
            dir="auto"
            className={cn(OWN_NAME, "min-w-0 flex-1 font-semibold", marked ? "text-primary" : "text-tertiary")}
            onPointerEnter={titleWhenCut}
          >
            {label}
          </span>
          {reorder && (
            <MenuTrigger
              handle={reorder.menu}
              data-slot="tree-view-handle"
              // Trong Drawer: kéo ở đây là chuyển mục, không phải kéo ngăn.
              data-base-ui-swipe-ignore=""
              aria-label={reorder.name(label)}
              tabIndex={tree.focused === value ? 0 : -1}
              onPointerDown={(e) => {
                // Base UI mở menu ngay khi nhấn chuột: để dành, vì nhấn rồi đi là kéo. Thả tại chỗ thì click mở menu.
                e.preventBaseUIHandler()
                reorder.grab(e, icon)
              }}
              onMouseDown={(e) => e.preventBaseUIHandler()}
              onClick={(e) => {
                e.stopPropagation()
                if (reorder.wasDragged(e)) e.preventBaseUIHandler()
              }}
              className={cn(
                "relative -m-xs flex size-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-xs text-fg-quaternary outline-none select-none hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring active:cursor-grabbing",
                // Chỉ hiện khi cần: đang trỏ vào hàng, mục đã chọn, đang dùng. Màn hình chạm không có trỏ nên luôn hiện.
                !marked && "opacity-0 group-hover/tree-row:opacity-100 focus-visible:opacity-100 data-popup-open:opacity-100 pointer-coarse:opacity-100",
                // Ngón tay: vùng chạm 40 px, cao hết hàng.
                "pointer-coarse:after:absolute pointer-coarse:after:-inset-y-xs pointer-coarse:after:-end-xs pointer-coarse:after:-start-xl"
              )}
            >
              <GridDotsIcon aria-hidden="true" className="size-4" />
            </MenuTrigger>
          )}
          {trailing && (
            <span id={`${id}-trailing`} className="shrink-0 text-tertiary">
              {asWritten(trailing)}
            </span>
          )}
        </span>
      </div>
      {open && (
        <LevelCtx.Provider value={level + 1}>
          <ul role="group" className="mt-xxs flex flex-col gap-xxs">
            {children}
          </ul>
        </LevelCtx.Provider>
      )}
    </li>
  )
}

export { TreeView, TreeViewItem }
export type { TreeViewItemProps, TreeViewLabels, TreeViewProps }
