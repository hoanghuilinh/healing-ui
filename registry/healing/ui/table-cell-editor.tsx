"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"

import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import {
  Table,
  TableCell,
  TableContext,
  type TableCellProps,
  type TableProps,
  type TableSize,
} from "@/registry/healing/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"

// Table cell editor theo Figma 13806:22078 (docs/mapping/table-cell-editor.md): sửa ngay tại ô của Table.
// type edit-text-ring, edit-text-shadow là TableCellInput. select-dropdown, badges-multiple, badge-duo là TableCellEditor bọc
// Select, Combobox hoặc Popover; hai loại sau dùng TableCellTrigger làm nút phủ kín ô.
// TableGrid là Table đi được bằng phím mũi tên như bảng tính (mẫu grid của WAI-ARIA). shadcn, Base UI không có phần này.

const LABELS = {
  edit: (column: string, row: string) =>
    [column ? `Edit ${column}` : "Edit cell", row && `row ${row}`]
      .filter(Boolean)
      .join(", "),
  empty: "Empty",
}

type Cell = HTMLTableCellElement

/** Phần tử canh Base UI đặt cạnh nút mở lúc menu, popover của ô đang mở: không phải một nút của ô. */
const GUARD = "[data-base-ui-focus-guard]"
/** Phần tử bấm được trong ô. */
const WIDGET = `a[href], button, input, select, textarea, [tabindex]:not(td, th, ${GUARD})`
/** Phần tử tự dùng phím mũi tên: đang ở trong đó thì bảng không di chuyển. */
const TYPING =
  "input:not([type=checkbox], [type=radio]), textarea, select, [contenteditable=true], [role=slider]"
/** Số hàng nhảy bằng Page Up, Page Down. */
const PAGE = 10

/** Cột của ô, tính cả ô gộp cột đứng trước. */
function columnOf(cell: Cell) {
  const row = cell.parentElement as HTMLTableRowElement
  return Array.from(row.cells)
    .slice(0, cell.cellIndex)
    .reduce((sum, before) => sum + before.colSpan, 0)
}

function cellAt(row: HTMLTableRowElement | undefined, column: number) {
  let end = 0
  return Array.from(row?.cells ?? []).find(
    (cell) => (end += cell.colSpan) > column
  )
}

/**
 * Cả bảng là một điểm dừng của phím Tab, phím mũi tên đi từng ô. Ô có nút, checkbox, ô chọn thì focus vào đúng phần tử đó
 * (trình đọc đọc được loại nút); ô chỉ có chữ thì focus vào ô. Làm thẳng trên DOM vì nội dung ô do nơi dùng đặt.
 */
function createGridFocus(table: HTMLTableElement) {
  // Phần tử vốn nhận phím Tab: nhớ lại vì sau đó tabindex do bảng đặt.
  const widgets = new WeakSet<Element>()
  let active: { cell: Cell; index: number } | undefined
  let row = 0
  let column = 0
  // Điểm dừng vừa tới bằng phím Tab từ một ô đang sửa: bấm Tab tiếp vẫn đi trong bảng.
  let tabbed: Element | undefined
  // Điểm dừng đang dùng: bị xoá cùng hàng của nó thì focus sang hàng thế chỗ, không rơi về đầu trang.
  let focused: Element | undefined
  // Nơi focus vừa ở: một điểm dừng, hoặc thứ nằm trong danh sách, menu, hộp mở ra từ ô.
  let last: Element | undefined

  const visible = (el: Element) => el.getClientRects().length > 0
  const widgetsIn = (cell: Cell) =>
    Array.from(cell.querySelectorAll<HTMLElement>(WIDGET)).filter(
      (el) => widgets.has(el) && !el.matches(":disabled")
    )
  /** Các điểm dừng trong một ô. Tiêu đề cột chỉ có chữ thì không có: trình đọc đọc tên cột khi đi qua ô dữ liệu. */
  const stopsIn = (cell: Cell | undefined): HTMLElement[] => {
    if (!cell || !visible(cell)) return []
    const inside = widgetsIn(cell).filter(visible)
    if (inside.length > 0) return inside
    return cell.closest("thead") ? [] : [cell]
  }
  const rows = () => Array.from(table.rows)
  const stopsOf = (line: HTMLTableRowElement) =>
    Array.from(line.cells).flatMap((cell) => stopsIn(cell))
  const allStops = () => rows().flatMap(stopsOf)

  /** Điểm dừng hiện tại. Hàng của nó đã bị xoá thì lấy ô cùng cột ở hàng thế chỗ. */
  const current = (): HTMLElement | undefined => {
    if (!active) return allStops()[0]
    const all = rows()
    const cell = active.cell.isConnected
      ? active.cell
      : cellAt(all[Math.min(row, all.length - 1)], column)
    const stops = stopsIn(cell)
    return stops[Math.min(active.index, stops.length - 1)] ?? allStops()[0]
  }

  const setTab = (el: Element, on: boolean) => {
    const value = on ? "0" : "-1"
    if (el.getAttribute("tabindex") !== value)
      el.setAttribute("tabindex", value)
  }

  /** Đặt lại tabindex cho mọi ô: lúc đầu, khi thêm bớt hàng, khi nút hiện ra hoặc bị khoá. */
  const sync = () => {
    for (const el of table.querySelectorAll<HTMLElement>(WIDGET))
      if (el.tabIndex >= 0) widgets.add(el)
    const stop = current()
    for (const cell of rows().flatMap((line) => Array.from(line.cells))) {
      for (const el of widgetsIn(cell)) setTab(el, el === stop)
      if (stopsIn(cell)[0] === cell) setTab(cell, cell === stop)
      else cell.removeAttribute("tabindex")
    }
    if (!focused || focused.isConnected) return
    focused = undefined
    if (document.activeElement === document.body) stop?.focus()
  }

  /** from: nơi vừa mất focus. */
  const enter = (target: HTMLElement, from: EventTarget | null) => {
    // Hộp của ô đóng lại thì gỡ khỏi trang trước rồi focus mới về ô.
    const inside = from === last || last?.isConnected === false
    last = target
    // Trong danh sách, menu, hộp mở ra từ ô (sự kiện tới đây theo cây React): vẫn tính là đang ở ô đó.
    if (!table.contains(target) || target.matches(GUARD)) {
      focused = current()
      return
    }
    const cell = target.closest<Cell>("td, th")
    if (!cell) return
    if (target !== cell) widgets.add(target)
    // Từ ngoài bảng vào, hoặc tới bằng cách khác: Tab lại ra khỏi bảng như thường.
    if (!inside || target !== tabbed) tabbed = undefined
    focused = target
    const before = current()
    active = { cell, index: Math.max(0, stopsIn(cell).indexOf(target)) }
    row = (cell.parentElement as HTMLTableRowElement).rowIndex
    column = columnOf(cell)
    const stop = current()
    if (before && before !== stop) setTab(before, false)
    if (stop) setTab(stop, true)
  }

  /** React không báo blur của phần tử nó đang xoá, nên tới đây là người dùng rời đi thật. Sang chỗ khác của bảng thì enter chạy ngay sau. */
  const leave = () => {
    focused = undefined
  }

  /** Phím di chuyển. Trả về true khi phím thuộc về bảng, kể cả lúc đã ở mép. */
  const move = (event: React.KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (!active?.cell.contains(target) || target.matches(TYPING)) return false
    if (event.altKey || event.shiftKey) return false
    const { index, cell } = active
    const far = event.ctrlKey || event.metaKey
    const line = cell.parentElement as HTMLTableRowElement
    const all = rows()

    const sideways = (step: 1 | -1) => {
      const stops = stopsOf(line)
      return stops[stops.indexOf(target) + step]
    }
    const vertical = (step: 1 | -1, count: number) => {
      let found: HTMLElement | undefined
      let left = count
      for (let at = line.rowIndex + step; left > 0; at += step) {
        const row = all[at]
        // Nhảy trang thì ở lại trong thân bảng, không lên hàng tiêu đề.
        if (!row || (count > 1 && row.parentElement !== line.parentElement))
          break
        const stops = stopsIn(cellAt(row, column))
        if (stops.length === 0) continue
        found = stops[Math.min(index, stops.length - 1)]
        left -= 1
      }
      return found
    }

    let next: HTMLElement | undefined
    const keep = column
    const rtl = getComputedStyle(table).direction === "rtl"
    switch (event.key) {
      case "ArrowRight":
      case "ArrowLeft":
        if (far) return false
        next = sideways((event.key === "ArrowRight") === rtl ? -1 : 1)
        break
      case "ArrowDown":
      case "ArrowUp":
        if (far) return false
        next = vertical(event.key === "ArrowDown" ? 1 : -1, 1)
        break
      case "PageDown":
      case "PageUp":
        next = vertical(event.key === "PageDown" ? 1 : -1, PAGE)
        break
      case "Home":
        next = (far ? allStops() : stopsOf(line))[0]
        break
      case "End":
        next = (far ? allStops() : stopsOf(line)).at(-1)
        break
      case "Escape":
        tabbed = undefined
        return false
      default:
        return false
    }
    event.preventDefault()
    next?.focus()
    // Đi dọc qua hàng gộp cột thì vẫn nhớ cột cũ.
    if (/^(Arrow(Up|Down)|Page)/.test(event.key)) column = keep
    return true
  }

  /** Tab từ ô đang sửa sang ô kế; hết bảng thì trình duyệt đưa focus ra ngoài. */
  const tab = (event: React.KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (!target.matches(TYPING) && target !== tabbed) return
    const stop = current()
    const stops = allStops()
    const next = stop && stops[stops.indexOf(stop) + (event.shiftKey ? -1 : 1)]
    if (!next) return
    event.preventDefault()
    tabbed = next
    next.focus()
    if (next.hasAttribute("data-cell-input")) next.click()
  }

  return { sync, enter, leave, move, tab }
}

/** true: trong TableGrid (role=grid), nơi ô được có aria-readonly. */
const GridContext = React.createContext(false)
/** true: trong TableCellEditor, nơi nút phủ được kín ô. */
const EditorContext = React.createContext(false)

// Ô chỉ có chữ, không sửa được: cùng hình với ô sửa khi focus. Góc dưới của khung bo theo khung, vòng focus không bị cắt.
const GRID = [
  "[&_td:focus]:rounded-xs [&_td:focus]:bg-brand-primary-alt [&_td:focus]:outline-2 [&_td:focus]:-outline-offset-2 [&_td:focus]:outline-(--color-border-brand) [&_td:focus]:outline-solid",
  "[&_tbody_th:focus]:rounded-xs [&_tbody_th:focus]:bg-brand-primary-alt [&_tbody_th:focus]:outline-2 [&_tbody_th:focus]:-outline-offset-2 [&_tbody_th:focus]:outline-(--color-border-brand) [&_tbody_th:focus]:outline-solid",
]
const GRID_CORNERS =
  "[&_tbody:last-child_tr:last-child>:first-child]:rounded-es-xl [&_tbody:last-child_tr:last-child>:last-child]:rounded-ee-xl"

/**
 * Table đi được bằng phím mũi tên (role grid): dùng khi có ô sửa tại chỗ hoặc nhiều nút trong bảng. Cần aria-label hoặc TableCaption.
 * Phím Tab vào ô đang đứng rồi ra khỏi bảng; mũi tên, Home, End, Page Up, Page Down, Ctrl + Home, Ctrl + End đi giữa các ô.
 */
function TableGrid({
  ref,
  framed = true,
  className,
  onKeyDown,
  onKeyDownCapture,
  onFocus,
  onBlur,
  ...props
}: TableProps) {
  const own = React.useRef<HTMLTableElement>(null)
  const grid = React.useRef<ReturnType<typeof createGridFocus>>(null)
  React.useImperativeHandle(ref, () => own.current!, [])

  React.useEffect(() => {
    const table = own.current
    if (!table) return
    // Giữ một bộ cho cả đời của bảng: trang ẩn rồi hiện lại thì effect chạy lại, lúc đó tabindex đã do bảng đặt.
    const focus = (grid.current ??= createGridFocus(table))
    focus.sync()
    if (table.contains(document.activeElement))
      focus.enter(document.activeElement as HTMLElement, null)
    const observer = new MutationObserver(focus.sync)
    observer.observe(table, {
      childList: true,
      subtree: true,
      attributeFilter: ["tabindex", "disabled", "href"],
    })
    // Cột ẩn hiện theo bề rộng màn hình.
    window.addEventListener("resize", focus.sync)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", focus.sync)
    }
  }, [])

  return (
    <GridContext.Provider value={true}>
      <Table
        ref={own}
        role="grid"
        framed={framed}
        className={cn(GRID, framed && GRID_CORNERS, className)}
        onKeyDownCapture={(event) => {
          onKeyDownCapture?.(event)
          const target = event.target as HTMLElement
          // Select, Combobox, Menu tự mở bằng mũi tên lên xuống. Trong bảng, mũi tên để sang ô khác; mở bằng Enter, Space hoặc Alt + mũi tên.
          if (event.defaultPrevented) return
          if (target.getAttribute("aria-expanded") !== "false") return
          if (own.current?.contains(target) && grid.current?.move(event))
            event.stopPropagation()
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          const target = event.target as HTMLElement
          if (event.defaultPrevented) return
          // Phím bấm trong danh sách, hộp mở ra từ ô cũng tới đây theo cây React. Ô nhập vừa lưu đã rời DOM thì vẫn tính.
          if (target.isConnected && !own.current?.contains(target)) return
          if (event.key === "Tab") grid.current?.tab(event)
          else grid.current?.move(event)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          grid.current?.enter(event.target, event.relatedTarget)
        }}
        onBlur={(event) => {
          onBlur?.(event)
          grid.current?.leave()
        }}
        {...props}
      />
    </GridContext.Provider>
  )
}

// Nền và bóng vẽ ở ::before, dưới chữ và trên nền hàng: không đụng kẻ dưới, nền hàng đang chọn của Table.
const EDITOR = [
  "relative isolate before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit]",
  // Nút phủ kín ô đang có focus hoặc đang mở bảng sửa: vòng vuông theo ô.
  "has-[[data-cell-trigger]:is(:focus-visible,[data-popup-open])]:outline-2 has-[[data-cell-trigger]:is(:focus-visible,[data-popup-open])]:-outline-offset-2 has-[[data-cell-trigger]:is(:focus-visible,[data-popup-open])]:outline-(--color-border-brand) has-[[data-cell-trigger]:is(:focus-visible,[data-popup-open])]:outline-solid",
  "has-[[data-cell-trigger]:focus-visible]:before:bg-primary",
  // Danh sách hoặc bảng sửa của ô đang mở (Figma typing): cả ô nổi lên trên các hàng.
  "has-data-popup-open:z-10 has-data-popup-open:before:bg-primary has-data-popup-open:before:shadow-lg",
]

/** Ô có phần sửa bên trong: Select (select-dropdown), hoặc Combobox, Popover có nút là TableCellTrigger (badges-multiple, badge-duo). */
function TableCellEditor({ className, children, ...props }: TableCellProps) {
  return (
    <TableCell
      data-slot="table-cell-editor"
      className={cn(EDITOR, className)}
      {...props}
    >
      <EditorContext.Provider value={true}>{children}</EditorContext.Provider>
    </TableCell>
  )
}

/** Nút của một ô: vùng bấm phủ kín ô, F2 như Enter. */
function CellButton({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-cell-trigger=""
      className={cn(
        "min-w-0 cursor-pointer [text-align:inherit] outline-none after:absolute after:inset-0 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== "F2") return
        event.preventDefault()
        event.currentTarget.click()
      }}
      {...props}
    />
  )
}

// Nút lấn ra hết lề của TableCell để hộp mở ra canh theo mép ô, không theo chữ. Bớt đúng phần lề đó bằng margin âm.
const TRIGGER_BOX: Record<TableSize, string> = {
  xs: "-my-xs min-h-12 py-xs",
  sm: "-my-xl min-h-16 py-xl",
  md: "-my-2xl min-h-18 py-2xl",
}

/**
 * Nút phủ kín ô, nội dung là giá trị đang có: đặt vào render của ComboboxTrigger, PopoverTrigger. Bấm đâu trong ô cũng mở;
 * phím: Enter, Space, F2. Tên nút là chữ bên trong; ComboboxTrigger có role combobox nên đặt thêm aria-label.
 */
function TableCellTrigger({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { size } = React.useContext(TableContext)
  if (!React.useContext(EditorContext))
    throw new Error("TableCellTrigger must be used inside <TableCellEditor>.")
  return (
    <CellButton
      data-slot="table-cell-trigger"
      className={cn(
        "-mx-2xl flex w-[calc(100%+2*var(--spacing-2xl))] items-center gap-xs px-2xl",
        TRIGGER_BOX[size],
        className
      )}
      {...props}
    />
  )
}

type TableCellInputVariant = "ring" | "shadow"

// Figma edit-text-ring: bo 4, focus nền bg-brand-primary_alt, gõ nền bg-primary, viền brand.
// Figma edit-text-shadow: bo 6, focus nền bg-primary viền brand, gõ viền border-primary và bóng lg.
const INPUT_FOCUSED: Record<TableCellInputVariant, string> = {
  ring: "has-focus-visible:rounded-xs has-[[data-cell-trigger]:focus-visible]:before:bg-brand-primary-alt",
  shadow: "has-focus-visible:rounded-sm",
}
const INPUT_EDITING: Record<TableCellInputVariant, string> = {
  ring: "rounded-xs outline-(--color-border-brand)",
  shadow: "z-10 rounded-sm outline-(--color-border-primary) before:shadow-lg",
}

/**
 * Chép, dán bằng phím khi focus đang ở một nút. Trình duyệt gửi hai sự kiện này tới nơi có chữ đang bôi đen; không bôi đen gì thì
 * Firefox gửi tới body chứ không tới nút. Nên nghe ở document, chỉ trong lúc nút có focus.
 */
function useClipboard(value: string, onPaste: (text: string) => void) {
  const latest = React.useRef({ value, onPaste })
  React.useLayoutEffect(() => {
    latest.current = { value, onPaste }
  })
  const stop = React.useRef<() => void>(undefined)
  React.useEffect(() => () => stop.current?.(), [])

  const onFocus = (focus: React.FocusEvent<HTMLElement>) => {
    const button = focus.currentTarget
    const handle = (event: Event) => {
      if (event.defaultPrevented || document.activeElement !== button) return
      const isCopy = event.type.endsWith("copy")
      // Đang bôi đen chữ trên trang thì trình duyệt chép chữ đó.
      if (isCopy && getSelection()?.isCollapsed === false) return
      // Hai sự kiện before…: Safari chỉ cho chép, dán khi có nơi nhận.
      event.preventDefault()
      const { clipboardData } = event as ClipboardEvent
      if (event.type === "copy")
        clipboardData?.setData("text/plain", latest.current.value)
      else if (event.type === "paste")
        latest.current.onPaste(clipboardData?.getData("text/plain") ?? "")
    }
    stop.current?.()
    const types = ["beforecopy", "copy", "beforepaste", "paste"]
    for (const type of types) document.addEventListener(type, handle)
    stop.current = () => {
      for (const type of types) document.removeEventListener(type, handle)
    }
  }
  return { onFocus, onBlur: () => stop.current?.() }
}

/** Tên cột và tên hàng của một ô, để đặt tên cho ô nhập. Tên hàng: ô rowHeader, không có thì ô đầu tiên có chữ. */
function namesOf(cell: Cell): [column: string, row: string] {
  const text = (el: Element | undefined | null) =>
    (el?.querySelector("[data-cell-trigger]") ?? el)?.textContent?.trim() ?? ""
  const line = cell.parentElement as HTMLTableRowElement
  const head = cell.closest("table")?.tHead?.rows
  const cells = Array.from(line.cells)
  const title =
    cells.find((item) => item.tagName === "TH") ??
    cells.find((item) => text(item) !== "")
  return [text(cellAt(head?.[head.length - 1], columnOf(cell))), text(title)]
}

type TableCellInputProps = Omit<TableCellProps, "children"> & {
  /** Giá trị đã lưu. */
  value: string
  /** Gọi khi lưu (Enter, Tab, rời ô, dán) với giá trị đã cắt khoảng trắng hai đầu; không gọi khi không đổi. */
  onValueChange?: (value: string) => void
  /** Cách hiện giá trị khi không sửa, ví dụ tiền tệ. Khi sửa vẫn là value. */
  format?: (value: string) => React.ReactNode
  /** Kiểm tra trước khi lưu: trả về câu lỗi thì ô ở lại chế độ sửa và hiện câu đó. */
  validate?: (value: string) => string | undefined
  /** Dòng phụ dưới giá trị, không sửa được (Figma supportingText). */
  description?: React.ReactNode
  /** Avatar, icon trước chữ. Chỉ để nhìn: checkbox chọn hàng đặt ở cột riêng. */
  leading?: React.ReactNode
  /** Hình khi sửa: ring (mặc định, viền brand) · shadow (nổi lên, viền xám). */
  variant?: TableCellInputVariant
  /** Chữ mờ khi ô trống. */
  placeholder?: string
  /** Tên của ô nhập. Mặc định ghép từ tiêu đề cột và tên hàng: "Edit Name, row Olivia Rhye". */
  label?: string
  /** Chỉ xem: ô như TableCell thường. */
  readOnly?: boolean
  /** Thuộc tính của ô nhập: type, inputMode, maxLength, autoComplete... */
  inputProps?: Omit<
    React.ComponentProps<"input">,
    "value" | "defaultValue" | "onChange"
  >
}

/**
 * Ô chữ sửa tại chỗ. Bấm, Enter, F2 để sửa; gõ luôn thì thay giá trị cũ; Enter hoặc rời ô để lưu, Esc để huỷ, Tab lưu rồi sang ô kế.
 * Không sửa thì chép, dán được cả giá trị. Dùng trong TableGrid, hoặc trong Table khi chỉ một, hai cột sửa được.
 */
function TableCellInput({
  value,
  onValueChange,
  format,
  validate,
  description,
  leading,
  variant = "ring",
  placeholder,
  label,
  readOnly = false,
  inputProps,
  className,
  ...props
}: TableCellInputProps) {
  const labels = useLabels("table-cell-editor", LABELS)
  const inGrid = React.useContext(GridContext)
  const id = React.useId()
  const trigger = React.useRef<HTMLButtonElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  // Ô nhập đang mở. Lúc đóng, ô nhập rời DOM có thể bắn thêm blur: không lưu lần hai.
  const open = React.useRef(false)
  const [draft, setDraft] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string>()
  const [name, setName] = React.useState("")
  const editing = draft !== null

  const check = (text: string) =>
    text === value ? undefined : validate?.(text)

  const start = (caret: "all" | "end", text = value, message?: string) => {
    const cell = trigger.current?.closest<Cell>("td, th")
    if (!cell) return
    const title = labels.edit(...namesOf(cell))
    open.current = true
    // Dựng ô nhập ngay trong lúc xử lý phím: ký tự vừa gõ rơi thẳng vào ô nhập, kể cả khi dùng bộ gõ tiếng Việt, tiếng Nhật.
    flushSync(() => {
      setName(title)
      setDraft(text)
      setError(message)
    })
    const field = input.current
    field?.focus()
    // Loại email, number không cho đặt con trỏ: chọn hết chữ.
    if (caret === "all" || field?.selectionEnd === null) field?.select()
    else field?.setSelectionRange(text.length, text.length)
  }

  /** Lưu rồi đóng. false: chưa hợp lệ, ô ở lại chế độ sửa. */
  const save = (text: string) => {
    const next = text.trim()
    const message = check(next)
    setError(message)
    if (message) return false
    open.current = false
    setDraft(null)
    if (next !== value) onValueChange?.(next)
    return true
  }
  const cancel = () => {
    open.current = false
    setError(undefined)
    setDraft(null)
    return true
  }
  /** Đóng bằng phím: focus về lại ô, không rơi ra ngoài trang. */
  const finish = (action: () => boolean) => {
    let closed = false
    flushSync(() => {
      closed = action()
    })
    if (closed) trigger.current?.focus()
    return closed
  }

  const clipboard = useClipboard(value, (pasted) => {
    const text = pasted.replace(/\s+/g, " ").trim()
    const message = check(text)
    // Chưa hợp lệ: mở ô nhập với chữ vừa dán để sửa tiếp.
    if (message) start("end", text, message)
    else if (text) save(text)
  })

  const shown =
    value === "" ? (
      <span className="font-normal text-placeholder">
        {asWritten(placeholder) ?? (
          <>
            <span className="sr-only">{labels.empty}</span>
            {"\u00a0"}
          </>
        )}
      </span>
    ) : (
      asWritten(format?.(value) ?? value)
    )
  const body = (main: React.ReactNode) => (
    <div className="flex min-w-0 items-center gap-lg">
      {leading ? <span className="flex shrink-0">{leading}</span> : null}
      <div className="min-w-0 flex-1">
        {main}
        {description ? (
          <span
            id={`${id}-description`}
            data-slot="table-cell-description"
            className="block truncate font-normal text-tertiary"
            onPointerEnter={titleWhenCut}
          >
            {asWritten(description)}
          </span>
        ) : null}
      </div>
    </div>
  )

  if (readOnly)
    return (
      <TableCell
        aria-readonly={inGrid || undefined}
        className={cn("font-medium", className)}
        {...props}
      >
        {body(
          <span className="block truncate" onPointerEnter={titleWhenCut}>
            {shown}
          </span>
        )}
      </TableCell>
    )

  return (
    <TableCellEditor
      data-slot="table-cell-input"
      data-variant={variant}
      data-editing={editing || undefined}
      data-invalid={error !== undefined || undefined}
      className={cn(
        "font-medium",
        editing
          ? "outline-2 -outline-offset-2 outline-solid before:bg-primary"
          : INPUT_FOCUSED[variant],
        editing && INPUT_EDITING[variant],
        error && "outline-(--color-border-error)",
        className
      )}
      {...props}
    >
      {body(
        editing ? (
          <span className="relative block">
            {/* Chữ cũ giữ chỗ để cột không co giãn trong lúc gõ. */}
            <span aria-hidden="true" className="invisible block truncate">
              {shown}
            </span>
            <input
              ref={input}
              data-slot="table-cell-field"
              value={draft}
              aria-label={label ?? name}
              aria-invalid={error !== undefined || undefined}
              aria-describedby={
                error
                  ? `${id}-error`
                  : description
                    ? `${id}-description`
                    : undefined
              }
              placeholder={placeholder}
              {...inputProps}
              className={cn(
                "absolute inset-0 w-full min-w-0 bg-transparent [text-align:inherit] text-primary caret-(--color-border-brand) outline-none placeholder:font-normal placeholder:text-placeholder",
                inputProps?.className
              )}
              onChange={(event) => {
                setDraft(event.target.value)
                setError(undefined)
              }}
              onKeyDown={(event) => {
                inputProps?.onKeyDown?.(event)
                // Phím của bộ gõ: Enter lúc này là chốt chữ. Safari báo bằng keyCode 229, không phải isComposing.
                if (event.nativeEvent.isComposing || event.keyCode === 229)
                  return
                if (event.defaultPrevented) return
                if (event.key === "Enter" || event.key === "F2") {
                  event.preventDefault()
                  finish(() => save(draft))
                } else if (event.key === "Escape") {
                  event.preventDefault()
                  // Esc chỉ huỷ sửa, không đóng hộp thoại đang chứa bảng: hộp thoại nghe phím ở cả React lẫn document.
                  event.stopPropagation()
                  event.nativeEvent.stopImmediatePropagation()
                  finish(cancel)
                } else if (event.key === "Tab") {
                  if (!finish(() => save(draft))) event.preventDefault()
                }
              }}
              onBlur={(event) => {
                // Sang cửa sổ khác thì ô nhập vẫn là phần tử đang dùng: chưa lưu.
                if (
                  open.current &&
                  document.activeElement !== event.currentTarget
                )
                  save(draft)
                inputProps?.onBlur?.(event)
              }}
            />
          </span>
        ) : (
          <CellButton
            ref={trigger}
            data-slot="table-cell-value"
            data-cell-input=""
            aria-describedby={description ? `${id}-description` : undefined}
            className="block w-full cursor-text truncate"
            onPointerEnter={titleWhenCut}
            onClick={() => start("end")}
            onKeyDown={(event) => {
              if (event.ctrlKey || event.metaKey || event.altKey) return
              if (event.key === "Backspace" || event.key === "Delete") {
                event.preventDefault()
                start("end", "")
              } else if (
                // Process, Dead: bộ gõ tiếng Nhật, phím dấu đang giữ phím, chữ sẽ hiện trong ô nhập vừa mở.
                ["Process", "Dead"].includes(event.key) ||
                (event.key.length === 1 && event.key !== " ")
              ) {
                start("all")
              }
            }}
            {...clipboard}
          >
            {shown}
          </CellButton>
        )
      )}
      {error ? (
        <Tooltip open>
          <TooltipTrigger
            render={<span />}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          />
          <TooltipContent
            id={`${id}-error`}
            role="alert"
            variant="stroke"
            side="bottom"
            align="start"
            className="flex-row items-center gap-xs text-error-primary"
          >
            <CircleWarningIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-fg-error-secondary"
            />
            {error}
          </TooltipContent>
        </Tooltip>
      ) : null}
    </TableCellEditor>
  )
}

export { TableCellEditor, TableCellInput, TableCellTrigger, TableGrid }
export type { TableCellInputProps, TableCellInputVariant }
