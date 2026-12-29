"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"

import { FieldOwner, FieldSide, FieldZone, leftByClosing, type FieldLink } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { flowKey } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { Tag, type TagSize } from "@/registry/healing/ui/tag"

// Tag input theo Figma Tag input 16820:2661, layout single-line (docs/mapping/tag-input.md).
// Ô nhập nhiều giá trị tự do thành thẻ: Enter hoặc dấu phẩy để thêm,
// dán danh sách, Backspace ở ô trống xoá thẻ cuối, mũi tên trái phải đi qua nút xoá của các thẻ; thêm, xoá
// báo bằng aria-live. Chọn từ danh sách cố định thì dùng Combobox multiple.
// layout multi-line: ô cao tối thiểu 112, 128 (size sm, md), đệm 12, thẻ chảy từ trên xuống,
// trailing ở góc trên phải, kéo giãn theo chiều dọc (góc kéo của trình duyệt); bộ đếm đặt bằng FieldDescription aside.

const LABELS = {
  list: "Added tags",
  remove: (tag: string) => `Remove ${tag}`,
  removeInvalid: (tag: string) => `Remove ${tag}, invalid value`,
  added: (tag: string) => `${tag} added`,
  removed: (tag: string) => `${tag} removed`,
}

type Size = "xs" | "sm" | "md" | "lg"

// Ô cao tối thiểu 32, 36, 40, 44 (như Input). Figma single-line: thẻ 20 (xs, sm), 24 (md, lg); chữ gõ cao như thẻ;
// thẻ và chữ cách 6. Đệm ô trống: xs 6 · 8, sm 6 · 12, md 8 · 12, lg 10 · 12; có thẻ thì đệm trái nhỏ lại
// (xs 6, sm và md 8, lg 10) và xs đệm dọc 4.
// Máy cảm ứng: chữ gõ là 16/24 (typography.css), hàng thẻ xs, sm chỉ cao 20 nên ô gõ lấn ra 2 px mỗi bên.
// Tên class phải viết đủ: Tailwind đọc chữ trong tệp, ghép bằng ${…} thì không sinh CSS.
const BOX: Record<Size, { box: string; tag: TagSize; outerGap: string; text: string; control: string }> = {
  xs: { box: "min-h-8 gap-sm px-md py-sm has-[[data-slot=tag-input-list]]:py-xs has-[[data-slot=tag-input-list]]:ps-sm", tag: "sm", outerGap: "gap-sm", text: "text-sm", control: "h-5 pointer-coarse:-my-xxs pointer-coarse:h-6" },
  sm: { box: "min-h-9 gap-sm px-xl py-sm has-[[data-slot=tag-input-list]]:ps-md", tag: "sm", outerGap: "gap-sm", text: "text-sm", control: "h-5 pointer-coarse:-my-xxs pointer-coarse:h-6" },
  md: { box: "min-h-10 gap-sm px-xl py-md has-[[data-slot=tag-input-list]]:ps-md", tag: "md", outerGap: "gap-md", text: "text-md", control: "h-6" },
  lg: { box: "min-h-11 gap-sm px-xl py-lg has-[[data-slot=tag-input-list]]:ps-lg", tag: "md", outerGap: "gap-md", text: "text-md", control: "h-6" },
}

// Figma layout=multi-line chỉ có size sm, md: xs dùng như sm, lg như md.
const MULTI: Record<Size, string> = {
  xs: "min-h-28 p-lg",
  sm: "min-h-28 p-lg",
  md: "min-h-32 p-xl",
  lg: "min-h-32 p-xl",
}

const SPLIT = /[,;\n]/

type TagInputProps = Omit<InputPrimitive.Props, "className" | "size" | "value" | "defaultValue" | "onValueChange"> & {
  className?: string
  /** Các thẻ (có điều khiển). */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** xs · sm · md (mặc định) · lg: ô cao tối thiểu 32, 36, 40, 44; tự cao thêm khi thẻ xuống dòng. */
  size?: Size
  /** single-line (mặc định) · multi-line: ô cao 112, 128 (size sm, md), kéo giãn dọc được (Figma layout). */
  layout?: "single-line" | "multi-line"
  /** inner (mặc định): thẻ trong ô, chữ gõ ngay sau thẻ cuối · outer: thẻ dưới ô. */
  variant?: "inner" | "outer"
  /** Kiểm từng thẻ: trả về false thì thẻ hiện lỗi (vẫn được thêm để người dùng sửa). */
  validate?: (tag: string) => boolean
  /** Cho thêm thẻ trùng. Mặc định false (gõ trùng thì bỏ qua). */
  allowDuplicates?: boolean
  /** Số thẻ tối đa. */
  max?: number
  /** Lỗi cả ô (viền đỏ, aria-invalid); thẻ sai thì tự lỗi theo validate. */
  invalid?: boolean
  /** Tên khi gửi form: các thẻ nối bằng dấu phẩy ("an@x.vn,binh@x.vn"). Trong Field thì đặt name ở Field. */
  name?: string
  /** Phần cuối ô (Figma trailing): Inline select quyền, Button utility. */
  trailing?: React.ReactNode
  /** Câu báo cho trình đọc. Mặc định "X added", "X removed". */
  announce?: { added: (tag: string) => string; removed: (tag: string) => string }
}

/** Ô nhập nhiều giá trị dạng thẻ (email mời, nhãn). Nhãn, gợi ý, lỗi: đặt trong Field. */
function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  size = "md",
  layout = "single-line",
  variant = "inner",
  validate,
  allowDuplicates = false,
  max,
  invalid,
  disabled,
  required,
  name,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  trailing,
  placeholder,
  announce: announceProp,
  className,
  onKeyDown,
  onPaste,
  onBlur,
  ref,
  ...props
}: TagInputProps) {
  const labels = useLabels("tag-input", LABELS)
  const announce = announceProp ?? labels
  const [inner, setInner] = React.useState(defaultValue)
  const tags = value ?? inner
  const [text, setText] = React.useState("")
  const [message, setMessage] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)
  const b = BOX[size]
  const multi = layout === "multi-line"
  // Đổi layout thì ô nhập dựng lại thành phần tử mới: trỏ lại ref của nơi dùng.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useImperativeHandle(ref, () => inputRef.current!, [multi])
  const input = useFormReset(inputRef, () => {
    setInner(defaultValue)
    setText("")
    setMessage("")
  }, value)

  function commit(next: string[]) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  function add(raw: string) {
    const parts = raw.split(SPLIT).map((s) => s.trim()).filter(Boolean)
    if (!parts.length) return
    const next = [...tags]
    const added: string[] = []
    for (const p of parts) {
      if (max !== undefined && next.length >= max) break
      if (!allowDuplicates && next.includes(p)) continue
      next.push(p)
      added.push(p)
    }
    if (added.length) {
      commit(next)
      setMessage(added.map(announce.added).join(". "))
    }
    setText("")
  }

  function remove(index: number) {
    const t = tags[index]!
    commit(tags.filter((_, i) => i !== index))
    setMessage(announce.removed(t))
  }

  const removeButtons = () => Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])

  function handleKeyDown(e: Parameters<NonNullable<InputPrimitive.Props["onKeyDown"]>>[0]) {
    onKeyDown?.(e)
    // Phím của bộ gõ tiếng Nhật, tiếng Trung: Enter lúc này là chốt chữ (Safari báo bằng keyCode 229).
    if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return
    const el = e.currentTarget
    if (e.key === "Enter" || e.key === ",") {
      if (text.trim()) {
        e.preventDefault()
        add(text)
      } else if (e.key === ",") e.preventDefault()
    } else if (e.key === "Backspace" && text === "" && tags.length) {
      e.preventDefault()
      remove(tags.length - 1)
    } else if (flowKey(e) === "ArrowLeft" && el.selectionStart === 0 && el.selectionEnd === 0 && variant === "inner") {
      const button = removeButtons().at(-1)
      if (button) {
        e.preventDefault()
        button.focus()
      }
    }
  }

  // Mũi tên ngang đi giữa các nút xoá; đi tiếp ở thẻ cuối thì về ô nhập.
  function handleListKeyDown(e: React.KeyboardEvent<HTMLUListElement>) {
    const key = flowKey(e)
    if (key !== "ArrowLeft" && key !== "ArrowRight") return
    const buttons = removeButtons()
    const i = buttons.indexOf(e.target as HTMLButtonElement)
    if (i < 0) return
    e.preventDefault()
    const next = key === "ArrowLeft" ? buttons[Math.max(i - 1, 0)] : buttons[i + 1]
    if (next) next.focus()
    else inputRef.current?.focus()
  }

  const list = ({ disabled, frame }: FieldLink) => tags.length > 0 && (
    <ul
      ref={listRef}
      data-slot="tag-input-list"
      aria-label={labels.list}
      className={cn("contents", variant === "outer" && cn("flex flex-wrap", multi ? "gap-sm" : b.outerGap))}
      onFocus={frame.onFocus}
      onBlur={frame.onBlur}
      onKeyDown={handleListKeyDown}
    >
      {tags.map((t, i) => (
        <li key={`${t}-${i}`} className="inline-flex max-w-full">
          <Tag
            size={b.tag}
            invalid={validate ? !validate(t) : false}
            disabled={disabled}
            removeLabel={validate && !validate(t) ? labels.removeInvalid(t) : labels.remove(t)}
            onRemove={() => {
              remove(i)
              inputRef.current?.focus()
            }}
          >
            {t}
          </Tag>
        </li>
      ))}
    </ul>
  )

  // Ô của Field là cả danh sách thẻ (link.input), ô gõ chỉ để thêm thẻ nên đứng ngoài Field.
  const control = ({ linked, disabled, typed }: FieldLink) => (
    <FieldSide>
      <InputPrimitive
        {...typed}
        ref={input}
        data-slot="tag-input-control"
        value={text}
        onValueChange={(v) => setText(v)}
        onKeyDown={handleKeyDown}
        onPaste={(e) => {
          onPaste?.(e)
          const pasted = e.clipboardData.getData("text")
          if (!e.defaultPrevented && SPLIT.test(pasted)) {
            e.preventDefault()
            add(text + pasted)
          }
        }}
        onBlur={(e) => {
          // Thẻ đang gõ dở vào danh sách trước, nơi dùng nghe báo rời đi sau: thư viện form kiểm lúc này thì đã có thẻ đó.
          if (text.trim() && !leftByClosing(e.nativeEvent)) add(text)
          onBlur?.(e)
        }}
        disabled={disabled}
        // Bắt buộc là phải có thẻ, không phải ô gõ phải có chữ.
        required={required && !linked && tags.length === 0}
        aria-required={required ? true : undefined}
        {...(invalid && { "aria-invalid": true })}
        placeholder={variant === "inner" && tags.length > 0 ? undefined : placeholder}
        className={cn(
          "w-full min-w-20 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
          b.text,
          b.control
        )}
        {...props}
      />
    </FieldSide>
  )

  const trailingNode = trailing && (
    <div className={cn("ms-auto flex shrink-0 items-center gap-xs", multi && "self-start")}>
      <FieldZone kind="nested">{trailing}</FieldZone>
    </div>
  )

  const box = (link: FieldLink) => (
    <div
      {...link.frame}
      data-slot="tag-input"
      data-layout={layout}
      data-disabled={link.disabled || undefined}
      onMouseDown={(e) => {
        // Bấm vào khoảng trống của ô thì focus ô nhập (không cướp focus của nút xoá, trailing).
        if (e.target === e.currentTarget) {
          e.preventDefault()
          inputRef.current?.focus()
        }
      }}
      className={cn(
        "flex w-full cursor-text rounded-md bg-primary shadow-xs print:break-inside-avoid",
        multi ? "resize-y items-start gap-md overflow-auto print:h-auto! print:overflow-visible" : "flex-wrap items-center",
        "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100 motion-reduce:transition-none",
        "hover:inset-ring-(--color-border-control-hover)",
        "has-[input:focus]:inset-ring-2 has-[input:focus]:inset-ring-(--color-border-brand) has-[input:focus]:shadow-focus-ring-shadow-xs",
        "has-[input[aria-invalid=true]]:inset-ring-(--color-border-error) has-[input[data-invalid]]:inset-ring-(--color-border-error)",
        "has-[input[aria-invalid=true]:not(:focus)]:hover:inset-ring-(--color-border-error-hover) has-[input[data-invalid]:not(:focus)]:hover:inset-ring-(--color-border-error-hover)",
        "has-[input[aria-invalid=true]:focus]:shadow-focus-ring-error-shadow-xs has-[input[data-invalid]:focus]:shadow-focus-ring-error-shadow-xs",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
        // Icon cảnh báo cuối ô khi lỗi (Figma invalid=true), kể cả lỗi do Field đặt data-invalid.
        "has-[input[aria-invalid=true]]:[&>[data-slot=tag-input-error]]:block has-[input[data-invalid]]:[&>[data-slot=tag-input-error]]:block",
        multi ? MULTI[size] : b.box,
        className
      )}
    >
      {multi ? (
        <div
          className="flex min-w-0 flex-1 flex-wrap content-start items-center gap-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              e.preventDefault()
              inputRef.current?.focus()
            }
          }}
        >
          {variant === "inner" && list(link)}
          {control(link)}
        </div>
      ) : (
        <>
          {variant === "inner" && list(link)}
          {control(link)}
        </>
      )}
      <CircleWarningIcon
        data-slot="tag-input-error"
        aria-hidden
        className={cn("hidden size-4 shrink-0 text-fg-error-secondary", multi && "mt-xxs self-start")}
      />
      {trailingNode}
    </div>
  )

  return (
    <FieldOwner
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
      name={name}
      value={tags.join(",")}
      draft={text}
      required={required}
      disabled={disabled}
    >
      {(link) => (
        <>
          {box(link)}
          {variant === "outer" && list(link)}
          {link.input}
          <span aria-live="polite" className="sr-only">
            {message}
          </span>
        </>
      )}
    </FieldOwner>
  )
}

export { TagInput }
export type { TagInputProps }
