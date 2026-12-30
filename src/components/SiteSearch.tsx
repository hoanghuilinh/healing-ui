"use client"

import { Dialog } from "@base-ui/react/dialog"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import { useRouter } from "next/navigation"
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"

import { SEARCH_ITEMS, searchDocs, type SearchHit, type SearchItem } from "@/lib/search"
import { cn } from "@/registry/healing/lib/utils"
import { DialogViewport } from "@/registry/healing/ui/dialog"
import { Kbd } from "@/registry/healing/ui/kbd"

// Search Cmd+K (CLAUDE.md A12). Tìm theo tên, tên khác (alias) và từ khoá theo việc trong bảng mapping, kể cả component "Coming soon".
// Mẫu APG "combobox có listbox": focus nằm ở ô nhập, mũi tên đổi mục đang chọn (aria-activedescendant), Enter mở trang.
// Nhãn phím tắt theo hệ điều hành (Kbd mod): máy Apple ghi ⌘K, còn lại Ctrl K.

// Mục trong trang và tên trong Figma chỉ vẽ chừng này: gõ "a" khớp khoảng 1.900 mục, vẽ hết thì mỗi phím bấm đều khựng.
const MAX_SECTIONS = 30

let sectionsLoad: Promise<readonly SearchItem[]> | undefined
/**
 * Danh sách mục trong trang và tên trong Figma: tải khi rê hay focus vào nút, hoặc khi mở bằng phím. Chưa tới thì đã tìm được trang; tải hỏng (mất mạng,
 * website vừa lên bản mới) thì vẫn tìm được trang, lần mở sau tải lại.
 */
const loadSections = () =>
  (sectionsLoad ??= import("@/lib/search-sections").then(
    (m) => m.DEEP_ITEMS,
    () => {
      sectionsLoad = undefined
      return []
    }
  ))

/** extra: mục ngoài mục lục docs (trang Charts, nhóm Blocks), truyền từ server để không kéo dữ liệu block vào client. */
export function SiteSearch({ extra = [] }: { extra?: readonly SearchItem[] }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [sections, setSections] = useState<readonly SearchItem[]>()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const id = useId()

  // Trang luôn hiện đủ; mục trong trang (searchDocs xếp cuối) chỉ lấy phần đầu, phần còn lại báo bằng số.
  const { hits, hidden } = useMemo(() => {
    const all = searchDocs(query, [...SEARCH_ITEMS, ...extra], sections)
    const first = all.findIndex((h) => h.page)
    const end = first < 0 ? all.length : Math.min(all.length, first + MAX_SECTIONS)
    return { hits: all.slice(0, end), hidden: all.length - end }
  }, [query, extra, sections])
  const groups = useMemo(() => {
    const m = new Map<string, SearchHit[]>()
    for (const h of hits) m.set(h.group, [...(m.get(h.group) ?? []), h])
    return [...m]
  }, [hits])
  // Chỉ mục có trang mới chọn được bằng phím; mục "Coming soon" vẫn hiện để người dùng biết đã có trong lộ trình.
  // Lấy theo nhóm để mũi tên đi đúng thứ tự đang hiện.
  const selectable = useMemo(() => groups.flatMap(([, items]) => items).filter((h) => h.href), [groups])
  const current = selectable[active]
  // Nhiều tên trong Figma cùng dẫn tới một trang, nên id có cả tên.
  const optionId = (h: SearchHit) =>
    `${id}-${h.group}-${h.href}-${h.label}`.replace(/[^\w-]+/g, "-")

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Ví dụ trong trang có phím riêng (⌘⇧K của Command menu); ô nào đã dùng phím này rồi thì thôi.
      if (e.defaultPrevented || e.shiftKey || e.altKey) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setQuery("")
        setActive(0)
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    if (open) void loadSections().then(setSections)
  }, [open])

  useEffect(() => {
    if (!current) return
    document
      .getElementById(optionId(current))
      ?.scrollIntoView({ block: "nearest" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  function go(h: SearchHit | undefined) {
    if (!h?.href) return
    setOpen(false)
    router.push(h.href)
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    const n = selectable.length
    if (!n) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((a) => (a + 1) % n)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((a) => (a - 1 + n) % n)
    } else if (e.key === "Enter") {
      e.preventDefault()
      go(current)
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (o) {
          setQuery("")
          setActive(0)
        }
      }}
    >
      <Dialog.Trigger
        className={cn(
          "flex min-h-9 items-center gap-md rounded-md border border-primary px-md text-sm text-tertiary",
          "hover:bg-primary-hover focus-visible:shadow-focus-ring focus-visible:outline-none"
        )}
        aria-keyshortcuts="Meta+K Control+K"
        onPointerEnter={loadSections}
        onFocus={loadSections}
      >
        <MagnifierIcon aria-hidden className="size-4" />
        <span className="max-desktop:sr-only">Tìm component…</span>
        <Kbd mod aria-hidden="true" className="max-desktop:hidden">
          K
        </Kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-overlay/70 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 print:hidden" />
        <DialogViewport>
          <Dialog.Popup
            initialFocus={inputRef}
            className={cn(
              "fixed inset-x-md top-[10vh] z-50 mx-auto flex max-h-[70vh] flex-col overflow-hidden print:hidden",
              // Điện thoại đang mở bàn phím: bảng dùng hết khoảng còn thấy.
              "in-data-keyboard-open:top-[calc(var(--visible-top,0px)+0.5rem)] in-data-keyboard-open:max-h-[calc(var(--visible-height)-1rem)]",
              "rounded-xl border border-secondary bg-primary text-primary shadow-2xl desktop:w-[640px]",
              "transition-[opacity,scale] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
            )}
          >
            <Dialog.Title className="sr-only">Tìm trong tài liệu</Dialog.Title>
            <div className="flex items-center gap-md border-b border-secondary px-lg">
              <MagnifierIcon aria-hidden className="size-5 shrink-0 text-tertiary" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                onKeyDown={onInputKey}
                role="combobox"
                aria-expanded="true"
                aria-controls={`${id}-list`}
                aria-activedescendant={current ? optionId(current) : undefined}
                aria-autocomplete="list"
                aria-label="Tên component hoặc tên khác"
                placeholder="Tên component hoặc việc cần làm (Modal, xác nhận xoá…)"
                autoComplete="off"
                spellCheck={false}
                className="min-h-12 w-full bg-transparent text-md outline-none placeholder:text-placeholder"
              />
            </div>
            <div
              ref={listRef}
              id={`${id}-list`}
              role="listbox"
              aria-label="Kết quả"
              className="overflow-y-auto p-sm"
            >
              {groups.length === 0 && (
                <p role="status" className="px-md py-xl text-center text-sm text-tertiary">
                  {sections ? `Không thấy “${query}”.` : "Đang tìm…"}
                </p>
              )}
              {/* id theo số thứ tự: tên nhóm có dấu cách thì aria-labelledby hiểu thành nhiều id. */}
              {groups.map(([group, items], index) => (
                <div key={group} role="group" aria-labelledby={`${id}-group-${index}`}>
                  <div
                    id={`${id}-group-${index}`}
                    role="presentation"
                    className="px-md pt-md pb-xs text-xs font-semibold text-tertiary"
                  >
                    {group}
                  </div>
                  {items.map((h) => {
                    const selected = h === current
                    return (
                      <div
                        key={optionId(h)}
                        id={optionId(h)}
                        role="option"
                        aria-selected={selected}
                        aria-disabled={!h.href || undefined}
                        onMouseMove={() => {
                          const i = selectable.indexOf(h)
                          if (i >= 0 && i !== active) setActive(i)
                        }}
                        onClick={() => go(h)}
                        className={cn(
                          "flex items-center justify-between gap-md rounded-md px-md py-sm text-sm",
                          h.href ? "cursor-pointer text-secondary" : "text-quaternary",
                          selected && "bg-active text-primary"
                        )}
                      >
                        <span>
                          {/* Dấu cách thật giữa tên và chữ phụ để trình đọc không đọc dính "AccessibilityButton". */}
                          {h.label}{" "}
                          {h.page && (
                            <span className="ml-xxs text-xs text-tertiary">
                              {h.page}
                            </span>
                          )}
                          {h.matchedKeyword && (
                            <span className="ml-xxs text-xs text-tertiary">
                              Dùng khi: {h.matchedKeyword}
                            </span>
                          )}
                          {h.matchedAlias && (
                            <span className="ml-xxs text-xs text-tertiary">
                              Tên khác: {h.matchedAlias}
                            </span>
                          )}
                        </span>
                        {!h.href && <span className="text-xs">Coming soon</span>}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
            <p
              role="status"
              className="border-t border-secondary px-lg py-md text-xs text-tertiary empty:sr-only"
            >
              {hidden > 0 && `Còn ${hidden.toLocaleString("vi-VN")} kết quả, gõ thêm chữ để thu hẹp.`}
            </p>
          </Dialog.Popup>
        </DialogViewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
