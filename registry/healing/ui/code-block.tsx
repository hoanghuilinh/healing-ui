"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { CheckIcon, CopyIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Tô cú pháp nhẹ, không thêm thư viện: chỉ cho họ JavaScript (js, jsx, ts, tsx, json); ngôn ngữ khác để chữ trơn.
// Màu theo Figma: chú thích utility-green-700, từ khoá utility-pink-600, tên utility-blue-600, còn lại text-primary.
const HIGHLIGHT_LANGUAGES = new Set(["js", "jsx", "ts", "tsx", "javascript", "typescript", "json"])
const KEYWORDS = new Set(
  (
    "import from export default const let var function return new if else for while do switch case break continue " +
    "class extends await async type interface as of in typeof instanceof void null undefined true false this try catch finally throw"
  ).split(" ")
)
const TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|([A-Za-z_$][\w$]*)/g

function highlight(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0
    if (i > last) out.push(code.slice(last, i))
    const [text, comment, string, word] = m
    const cls = comment
      ? "text-utility-green-700"
      : string
        ? undefined
        : word && KEYWORDS.has(word)
          ? "text-utility-pink-600"
          : "text-utility-blue-600"
    out.push(
      cls ? (
        <span key={i} className={cls}>
          {text}
        </span>
      ) : (
        text
      )
    )
    last = i + text.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

type CodeBlockCopyButtonProps = {
  /** Chuỗi chép; trong CodeBlock không cần truyền (lấy từ code). */
  code?: string
  className?: string
}

const CodeBlockContext = React.createContext<string>("")

/** Nút chép mã (Button utility 28 px của Figma): bấm xong thành dấu tích 2 giây, báo "Đã chép" qua role status. */
function CodeBlockCopyButton({ code, className }: CodeBlockCopyButtonProps) {
  const fromBlock = React.useContext(CodeBlockContext)
  const text = code ?? fromBlock
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <IconButton
        data-slot="code-block-copy-button"
        size="2xs"
        hierarchy="tertiary"
        className={className}
        icon={copied ? <CheckIcon /> : <CopyIcon />}
        accessibleLabel={copied ? "Đã chép" : "Chép mã"}
        onClick={copy}
      />
      <span role="status" className="sr-only">
        {copied ? "Đã chép vào bộ nhớ tạm" : ""}
      </span>
    </>
  )
}

type CodeBlockVariant = "horizontal" | "vertical"

type CodeBlockProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Mã hiển thị (chữ trơn). */
  code: string
  /** Ngôn ngữ: js, jsx, ts, tsx, json được tô màu; khác thì chữ trơn. Ghi vào data-language. */
  language?: string
  /** horizontal (mặc định): cột số dòng bên trái. vertical: khung nền nhạt bọc thẻ mã bên trong. */
  variant?: CodeBlockVariant
  /** Cột số dòng (aria-hidden). Mặc định bật ở horizontal, tắt ở vertical. */
  showLineNumbers?: boolean
  /** Thu gọn mã dài: che mờ phần dưới, nút "Xem thêm" mở hết (showMaskContent của Figma). */
  collapsible?: boolean
  /** Chiều cao khi thu gọn, px. */
  collapsedHeight?: number
  /** Nút chép ở góc (showActions). Mặc định bật. */
  copyButton?: boolean
  /** Nút thêm cạnh nút chép (Icon button size 2xs, tertiary). */
  actions?: React.ReactNode
  /** Nhãn nút mở rộng và thu gọn. */
  expandLabel?: string
  collapseLabel?: string
  /** Bỏ khung ngoài (dùng trong CodeBlockTabs). */
  bare?: boolean
}

/**
 * Khối mã nguồn có nút chép. horizontal: số dòng bên trái, bo 12. vertical: khung bo 20 nền bg-secondary-alt bọc thẻ
 * mã bo 12. collapsible: che mờ 160 px cuối và nút Xem thêm. Chữ Geist Mono 14/20.
 */
function CodeBlock({
  code,
  language,
  variant = "horizontal",
  showLineNumbers,
  collapsible = false,
  collapsedHeight = 320,
  copyButton = true,
  actions,
  expandLabel = "Xem thêm",
  collapseLabel = "Thu gọn",
  bare = false,
  className,
  ...props
}: CodeBlockProps) {
  const id = React.useId()
  const [expanded, setExpanded] = React.useState(false)
  const text = code.replace(/\n$/, "")
  const lines = text.split("\n").length
  const numbers = showLineNumbers ?? variant === "horizontal"
  const collapsed = collapsible && !expanded
  const body = language && HIGHLIGHT_LANGUAGES.has(language) ? highlight(text) : text

  const actionBar = (actions || copyButton) && (
    <div data-slot="code-block-actions" className="flex shrink-0 items-center gap-xs">
      {actions}
      {copyButton && <CodeBlockCopyButton />}
    </div>
  )

  const content = (
    <div
      data-slot="code-block-content"
      className={cn(
        "relative flex min-w-0 flex-1 items-start gap-md p-3xl",
        variant === "vertical" && "rounded-xl bg-primary-alt inset-ring inset-ring-(--color-border-secondary-alt)",
        collapsed && "overflow-hidden mask-b-from-[calc(100%-160px)] mask-b-to-100%"
      )}
      style={collapsed ? { maxHeight: collapsedHeight } : undefined}
    >
      {numbers && (
        <div
          aria-hidden="true"
          data-slot="code-block-line-numbers"
          className={cn(
            "-my-3xl -ms-3xl me-xl shrink-0 self-stretch border-e border-secondary bg-secondary px-2xl py-3xl text-right font-mono text-sm text-quaternary select-none",
            variant === "vertical" && "rounded-s-xl"
          )}
        >
          {Array.from({ length: lines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
      )}
      <pre
        id={id}
        tabIndex={0}
        data-slot="code-block-pre"
        className="min-w-0 flex-1 overflow-x-auto font-mono text-sm text-primary outline-none focus-visible:rounded-xs focus-visible:shadow-focus-ring"
      >
        <code>{body}</code>
      </pre>
      {actionBar}
    </div>
  )

  return (
    <CodeBlockContext.Provider value={text}>
      <div
        data-slot="code-block"
        data-variant={variant}
        data-language={language}
        className={cn(
          "flex min-w-0 flex-col overflow-hidden",
          !bare &&
            (variant === "horizontal"
              ? "rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary)"
              : "rounded-3xl bg-secondary-alt p-md inset-ring inset-ring-(--color-border-secondary)"),
          className
        )}
        {...props}
      >
        {content}
        {collapsible && (
          <div data-slot="code-block-footer" className="flex justify-center px-5xl pt-xl pb-4xl">
            <Button size="sm" hierarchy="secondary" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded((v) => !v)}>
              {expanded ? collapseLabel : expandLabel}
            </Button>
          </div>
        )}
      </div>
    </CodeBlockContext.Provider>
  )
}

type CodeBlockTabItem = { value: string; label: string; code: string; language?: string }

type CodeBlockTabsProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** Mỗi tab một đoạn mã (npm, pnpm, yarn; hoặc từng tệp). */
  items: readonly CodeBlockTabItem[]
  defaultValue?: string
  /** Tên của dải tab cho trình đọc màn hình. */
  "aria-label"?: string
  collapsible?: boolean
  collapsedHeight?: number
}

/**
 * Khối mã có tab (type vertical-with-tabs): dải tab và nút chép mã của tab đang chọn ở đầu khung, thẻ mã bên dưới.
 * Tab là Base UI Tabs (tablist, mũi tên trái phải).
 */
function CodeBlockTabs({
  items,
  defaultValue,
  className,
  "aria-label": label = "Ngôn ngữ",
  collapsible,
  collapsedHeight,
  ...props
}: CodeBlockTabsProps) {
  const [value, setValue] = React.useState(defaultValue ?? items[0]?.value)
  const current = items.find((item) => item.value === value) ?? items[0]

  return (
    <TabsPrimitive.Root
      value={value}
      onValueChange={(next) => setValue(next as string)}
      data-slot="code-block-tabs"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-3xl bg-secondary-alt inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    >
      <div data-slot="code-block-tabs-header" className="flex items-center gap-xl pt-md pe-md ps-xl">
        <TabsPrimitive.List activateOnFocus aria-label={label} className="flex min-w-0 flex-1 overflow-x-auto">
          {items.map((item) => (
            <TabsPrimitive.Tab
              key={item.value}
              value={item.value}
              data-slot="code-block-tabs-trigger"
              className="shrink-0 cursor-pointer rounded-sm px-md py-xs text-sm font-semibold text-quaternary outline-none hover:text-primary focus-visible:shadow-focus-ring data-active:text-primary"
            >
              {item.label}
            </TabsPrimitive.Tab>
          ))}
        </TabsPrimitive.List>
        {current && <CodeBlockCopyButton code={current.code.replace(/\n$/, "")} />}
      </div>
      {items.map((item) => (
        <TabsPrimitive.Panel key={item.value} value={item.value} className="p-md outline-none">
          <CodeBlock
            bare
            variant="vertical"
            code={item.code}
            language={item.language}
            copyButton={false}
            collapsible={collapsible}
            collapsedHeight={collapsedHeight}
          />
        </TabsPrimitive.Panel>
      ))}
    </TabsPrimitive.Root>
  )
}

export { CodeBlock, CodeBlockCopyButton, CodeBlockTabs }
export type { CodeBlockCopyButtonProps, CodeBlockProps, CodeBlockTabItem, CodeBlockTabsProps, CodeBlockVariant }
