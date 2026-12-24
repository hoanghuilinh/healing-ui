"use client"

import * as React from "react"
import { CheckIcon, ChevronRightIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

// Tree view theo Figma Tree view 12451:566966 và .Tree view item 12450:557173 (docs/mapping/tree-view.md).
// Base UI chưa có Tree: tự dựng theo APG Tree view.
// role tree, treeitem (aria-expanded, aria-selected, aria-level), group; roving tabindex; phím ↑ ↓ → ← Home End,
// Enter, Space, gõ chữ. Nhánh đóng không render con, nên "mục đang thấy" lấy theo thứ tự DOM.

type Size = "sm" | "md"
type SelectionMode = "single" | "multiple" | "none"

type TreeCtxValue = {
  size: Size
  mode: SelectionMode
  guides: boolean
  expanded: ReadonlySet<string>
  selected: ReadonlySet<string>
  focused: string | null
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

function useControlledSet(value: string[] | undefined, defaultValue: string[], onChange?: (v: string[]) => void) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const set = React.useCallback(
    (next: string[]) => {
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [value, onChange]
  )
  return [React.useMemo(() => new Set(current), [current]), current, set] as const
}

type TreeViewProps = Omit<React.ComponentProps<"ul">, "onSelect"> & {
  /** sm (mặc định) · md: mục cao 32, 36 px. */
  size?: Size
  /** single (mặc định) · multiple (ô chọn, aria-multiselectable) · none. */
  selectionMode?: SelectionMode
  /** Giá trị các nhánh đang mở (có điều khiển). */
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (value: string[]) => void
  /** Giá trị các mục đã chọn (có điều khiển). single chỉ giữ một. */
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (value: string[]) => void
  /** Đường nối các cấp (Figma Level connector, aria-hidden). Mặc định true. */
  guides?: boolean
}

/** Cây phân cấp mở, thu được (role tree). Cần tên: aria-label hoặc aria-labelledby. */
function TreeView({
  size = "sm",
  selectionMode = "single",
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  guides = true,
  className,
  onKeyDown,
  onFocus,
  ref,
  ...props
}: TreeViewProps) {
  const [expanded, expandedList, setExpanded] = useControlledSet(expandedProp, defaultExpanded, onExpandedChange)
  const [selected, selectedList, setSelected] = useControlledSet(selectedProp, defaultSelected, onSelectedChange)
  const [focused, setFocused] = React.useState<string | null>(null)
  const own = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const typeahead = React.useRef({ text: "", at: 0 })

  const toggle = React.useCallback(
    (value: string, open?: boolean) => {
      const isOpen = expanded.has(value)
      const next = open ?? !isOpen
      if (next === isOpen) return
      // Thu nhánh đang chứa điểm Tab: điểm Tab về nhánh đó, không mất khỏi cây.
      if (!next && focused) {
        const node = own.current?.querySelector<HTMLElement>(`[role=treeitem][data-value="${CSS.escape(value)}"]`)
        if (node?.querySelector(`[role=treeitem][data-value="${CSS.escape(focused)}"]`)) setFocused(value)
      }
      setExpanded(next ? [...expandedList, value] : expandedList.filter((v) => v !== value))
    },
    [expanded, expandedList, setExpanded, focused]
  )

  const select = React.useCallback(
    (value: string) => {
      if (selectionMode === "none") return
      if (selectionMode === "single") setSelected([value])
      else setSelected(selected.has(value) ? selectedList.filter((v) => v !== value) : [...selectedList, value])
    },
    [selectionMode, selected, selectedList, setSelected]
  )

  const items = () => Array.from(own.current?.querySelectorAll<HTMLElement>("[role=treeitem]") ?? [])

  function move(target: HTMLElement | undefined) {
    if (!target?.dataset.value) return
    setFocused(target.dataset.value)
    target.focus()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(e)
    const current = (e.target as HTMLElement).closest<HTMLElement>("[role=treeitem]")
    if (e.defaultPrevented || !current || e.altKey || e.ctrlKey || e.metaKey) return
    const list = items()
    const i = list.indexOf(current)
    const value = current.dataset.value ?? ""
    const isParent = current.getAttribute("aria-expanded") !== null
    const isOpen = current.getAttribute("aria-expanded") === "true"
    let handled = true
    switch (e.key) {
      case "ArrowDown":
        move(list[i + 1])
        break
      case "ArrowUp":
        move(list[i - 1])
        break
      case "Home":
        move(list[0])
        break
      case "End":
        move(list[list.length - 1])
        break
      case "ArrowRight":
        if (isParent && !isOpen) toggle(value, true)
        else if (isOpen) move(list[i + 1])
        break
      case "ArrowLeft":
        if (isOpen) toggle(value, false)
        else move(current.parentElement?.closest<HTMLElement>("[role=treeitem]") ?? undefined)
        break
      case "Enter":
      case " ":
        if (current.getAttribute("aria-disabled") === "true") break
        if (selectionMode === "none" && isParent) toggle(value)
        else select(value)
        break
      default:
        // Gõ chữ: tới mục kế tiếp có nhãn bắt đầu bằng chuỗi vừa gõ (ghép trong 500 ms).
        if (e.key.length === 1 && e.key !== "*") {
          const now = Date.now()
          const t = typeahead.current
          t.text = now - t.at < 500 ? t.text + e.key.toLowerCase() : e.key.toLowerCase()
          t.at = now
          const order = [...list.slice(i + (t.text.length > 1 ? 0 : 1)), ...list.slice(0, i + 1)]
          move(order.find((el) => (el.dataset.label ?? "").toLowerCase().startsWith(t.text)))
        } else handled = false
    }
    if (handled) e.preventDefault()
  }

  const ctx = React.useMemo<TreeCtxValue>(
    () => ({ size, mode: selectionMode, guides, expanded, selected, focused, toggle, select, setFocused }),
    [size, selectionMode, guides, expanded, selected, focused, toggle, select]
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
            if (e.target !== e.currentTarget) return
            const list = items()
            move(list.find((el) => selected.has(el.dataset.value ?? "")) ?? list[0])
          }}
          className={cn("flex flex-col gap-xxs outline-none", className)}
          onKeyDown={handleKeyDown}
          {...props}
        />
      </LevelCtx.Provider>
    </TreeCtx.Provider>
  )
}

// Mục cao 32, 36 (đệm dọc 6, 8); mỗi cấp lùi 24 px (Figma: connector 16 + khe 8).
const ROW = { sm: "min-h-8 py-sm", md: "min-h-9 py-md" } as const

type TreeViewItemProps = Omit<React.ComponentProps<"li">, "value"> & {
  /** Khoá duy nhất trong cây (bắt buộc). */
  value: string
  /** Nhãn của mục; cũng dùng cho gõ chữ để tìm. */
  label: string
  /** Icon trước nhãn (Figma showIcon), ví dụ FolderIcon fill. */
  icon?: React.ReactNode
  /** Phần cuối hàng: số đếm, badge, icon trạng thái (Figma showCheck). */
  trailing?: React.ReactNode
  /** Không chọn được; vẫn nhận focus (APG). */
  disabled?: boolean
  /** Các TreeViewItem con: có thì mục là nhánh (aria-expanded). */
  children?: React.ReactNode
}

/** Một mục của cây (treeitem). Lồng TreeViewItem làm con để thành nhánh. */
function TreeViewItem({ value, label, icon, trailing, disabled, children, className, onClick, onFocus, ...props }: TreeViewItemProps) {
  const tree = useTree()
  const level = React.useContext(LevelCtx)
  const isParent = React.Children.count(children) > 0
  const open = isParent && tree.expanded.has(value)
  const selected = tree.selected.has(value)
  const selectable = tree.mode !== "none"

  return (
    <li
      role="treeitem"
      data-slot="tree-view-item"
      data-value={value}
      data-label={label}
      aria-level={level}
      aria-expanded={isParent ? open : undefined}
      aria-selected={selectable ? selected : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={tree.focused === value ? 0 : -1}
      className={cn(
        "outline-none",
        // Focus bằng phím: viền trong 2 px ở hàng của chính mục (không lan xuống con).
        "[&:focus-visible>[data-slot=tree-view-row]]:inset-ring-2 [&:focus-visible>[data-slot=tree-view-row]]:inset-ring-(--color-focus-ring)",
        className
      )}
      onFocus={(e) => {
        onFocus?.(e)
        if (e.target === e.currentTarget) tree.setFocused(value)
      }}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        e.stopPropagation()
        tree.setFocused(value)
        if (isParent) tree.toggle(value)
        if (!disabled) tree.select(value)
      }}
      {...props}
    >
      <div
        data-slot="tree-view-row"
        className={cn(
          "flex cursor-pointer items-center gap-md rounded-sm px-md text-sm transition-colors duration-100 motion-reduce:transition-none",
          ROW[tree.size],
          "hover:bg-primary-hover",
          selected && tree.mode === "single" && "bg-secondary hover:bg-secondary forced-highlight",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        {/* Đường nối các cấp: mỗi cấp một cột 16 px có vạch giữa. */}
        {Array.from({ length: level - 1 }, (_, i) => (
          <span key={i} aria-hidden className="relative h-full w-4 shrink-0 self-stretch">
            {tree.guides && <span className="absolute inset-y-[-8px] left-1/2 w-px -translate-x-1/2 bg-(--color-border-secondary)" />}
          </span>
        ))}
        {isParent ? (
          <ChevronRightIcon
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-fg-quaternary transition-transform duration-150 motion-reduce:transition-none",
              open && "rotate-90"
            )}
          />
        ) : (
          <span aria-hidden className="size-4 shrink-0" />
        )}
        {tree.mode === "multiple" && (
          <span
            aria-hidden
            className={cn(
              "inline-flex size-4 shrink-0 items-center justify-center rounded-xs",
              selected
                ? "bg-brand-control text-fg-on-brand-control shadow-xs-skeuomorphic forced-highlight"
                : "bg-primary inset-ring inset-ring-(--color-border-control)"
            )}
          >
            {selected && <CheckIcon className="size-3" />}
          </span>
        )}
        <span className={cn("flex min-w-0 flex-1 items-center", tree.size === "md" ? "gap-md" : "gap-sm")}>
          {icon && <span aria-hidden className="shrink-0 text-fg-quaternary [&_svg]:size-4.5">{icon}</span>}
          <span className={cn("truncate font-semibold", selected ? "text-primary" : "text-tertiary")}>{label}</span>
        </span>
        {trailing && <span className="shrink-0 text-tertiary">{trailing}</span>}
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
export type { TreeViewItemProps, TreeViewProps }
