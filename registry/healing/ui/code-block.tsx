"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { CheckIcon, CopyIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"

const LABELS = {
  copy: "Copy code",
  copied: "Copied",
  copiedStatus: "Copied to clipboard",
  expand: "Show more",
  collapse: "Show less",
  tabs: "Language",
}

// Tô cú pháp nhẹ, không thêm thư viện: chỉ cho họ JavaScript (js, jsx, ts, tsx, json); ngôn ngữ khác để chữ trơn.
// Màu theo Figma: chú thích utility-green-700, từ khoá utility-pink-600, tên utility-blue-600, còn lại text-primary.
const HIGHLIGHT_LANGUAGES = new Set([
  "js",
  "jsx",
  "ts",
  "tsx",
  "javascript",
  "typescript",
  "json",
])
const KEYWORDS = new Set(
  (
    "import from export default const let var function return new if else for while do switch case break continue " +
    "class extends await async type interface as of in typeof instanceof void null undefined true false this try catch finally throw"
  ).split(" ")
)
const TOKEN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|([A-Za-z_$][\w$]*)/g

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

/** Nút chép mã (Button utility 28 px của Figma): bấm xong thành dấu tích 2 giây, báo "Copied to clipboard" qua role status. */
function CodeBlockCopyButton({ code, className }: CodeBlockCopyButtonProps) {
  const labels = useLabels("code-block", LABELS)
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
        accessibleLabel={copied ? labels.copied : labels.copy}
        onClick={copy}
      />
      <span role="status" className="sr-only">
        {copied ? labels.copiedStatus : ""}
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
  /** Thu gọn mã dài: che mờ phần dưới, nút "Show more" mở hết (showMaskContent của Figma). */
  collapsible?: boolean
  /** Chiều cao khi thu gọn, px. */
  collapsedHeight?: number
  /** Nút chép ở góc (showActions). Mặc định bật. */
  copyButton?: boolean
  /** Nút thêm cạnh nút chép (Icon button size 2xs, tertiary). */
  actions?: React.ReactNode
  /** Nhãn nút mở rộng và thu gọn. Mặc định "Show more", "Show less". */
  expandLabel?: string
  collapseLabel?: string
  /** md (mặc định): như Figma · sm: khung gọn cho kết quả lệnh, lỗi trong Trace: chữ 12, đệm 12, bo 8, không số dòng. */
  size?: "sm" | "md"
  /** Xuống dòng thay vì cuộn ngang (nhật ký, thông báo lỗi). */
  wrap?: boolean
  /** Cao tối đa, px; dài hơn thì cuộn trong khung. */
  maxHeight?: number
  /** error: chữ text-error-primary (lệnh hỏng). */
  tone?: "default" | "error"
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
  expandLabel,
  collapseLabel,
  size = "md",
  wrap = false,
  maxHeight,
  tone = "default",
  bare = false,
  className,
  ...props
}: CodeBlockProps) {
  const labels = useLabels("code-block", LABELS)
  const id = React.useId()
  const [expanded, setExpanded] = React.useState(false)
  const text = code.replace(/\n$/, "")
  const lines = text.split("\n").length
  const small = size === "sm"
  const numbers = showLineNumbers ?? (variant === "horizontal" && !small)
  const collapsed = collapsible && !expanded
  const body =
    language && HIGHLIGHT_LANGUAGES.has(language) ? highlight(text) : text

  // Số nút nổi trên góc thẻ (mỗi nút 28, khe 4); khung gọn có lề riêng nên không tính.
  const floating = small
    ? 0
    : React.Children.toArray(actions).length + (copyButton ? 1 : 0)

  const actionBar = (actions || copyButton) && (
    // Figma: nút nằm nổi ở góc (absolute), cách mép 12 (horizontal) hoặc 8 (thẻ mã vertical); mã chạy hết bề rộng.
    <div
      data-slot="code-block-actions"
      className={cn(
        "absolute z-10 flex items-center gap-xs",
        small
          ? "end-xs top-xs"
          : variant === "vertical"
            ? "end-md top-md bg-primary-alt before:from-(--color-bg-primary-alt)"
            : "end-xl top-xl bg-primary before:from-(--color-bg-primary)",
        // Dòng đầu dài chạy dưới nút: nền cùng màu thẻ che chữ, mép trái mờ dần.
        !small &&
          "before:pointer-events-none before:absolute before:inset-y-0 before:end-full before:w-4 before:bg-linear-to-l"
      )}
    >
      {actions}
      {copyButton && <CodeBlockCopyButton />}
    </div>
  )

  const content = (
    <div
      data-slot="code-block-content"
      className={cn(
        "relative flex min-w-0 flex-1 items-start",
        small ? "p-xl" : "p-3xl",
        // Thẻ mã vertical: viền vẽ phía ngoài (stroke outside) và đổ bóng lg như Figma.
        variant === "vertical" &&
          "rounded-xl bg-primary-alt shadow-lg ring-1 ring-(--color-border-secondary-alt) forced-colors:border",
        collapsed && "overflow-hidden"
      )}
      style={collapsed ? { maxHeight: collapsedHeight } : undefined}
    >
      {numbers && (
        <div
          aria-hidden="true"
          data-slot="code-block-line-numbers"
          className={cn(
            "-my-3xl -ms-3xl me-3xl shrink-0 self-stretch border-e border-secondary bg-secondary px-2xl py-3xl text-right font-mono text-sm text-quaternary select-none",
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
        className={cn(
          "min-w-0 flex-1 overflow-x-auto font-mono outline-none focus-visible:rounded-xs focus-visible:shadow-focus-ring",
          small ? "text-xs" : "text-sm",
          // Khung gọn: chừa chỗ nút chép để dòng đầu không chui dưới nút.
          small && copyButton && "me-4xl",
          tone === "error" ? "text-error-primary" : "text-primary",
          wrap && "wrap-anywhere whitespace-pre-wrap",
          maxHeight !== undefined && "overflow-y-auto"
        )}
        style={{ maxHeight }}
      >
        <code
          className={cn(
            floating > 0 && "block min-w-full",
            floating > 0 && !wrap && "w-max"
          )}
        >
          {/* Chừa chỗ cho nút ở cuối dòng đầu: cuộn hết sang phải (hoặc khi xuống dòng) vẫn đọc đủ chữ. */}
          {floating > 0 && (
            <span
              aria-hidden="true"
              className="float-end h-lh"
              style={{ width: floating * 32 - 4 }}
            />
          )}
          {body}
        </code>
      </pre>
      {actionBar}
      {collapsed && (
        // Che mờ 160 px cuối bằng lớp phủ cùng màu nền: chỉ chữ mờ dần, nền thẻ giữ nguyên như Figma.
        <div
          aria-hidden="true"
          data-slot="code-block-fade"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent",
            variant === "vertical"
              ? "to-(--color-bg-primary-alt)"
              : "to-(--color-bg-primary)"
          )}
        />
      )}
    </div>
  )

  return (
    <CodeBlockContext.Provider value={text}>
      <div
        data-slot="code-block"
        data-variant={variant}
        data-size={size}
        data-language={language}
        className={cn(
          // bare (trong CodeBlockTabs): không làm mốc định vị, để nút Xem thêm canh theo đáy khung tab như Figma.
          "flex min-w-0 flex-col overflow-hidden",
          !bare && "relative",
          !bare &&
            (variant === "horizontal"
              ? cn(
                  small ? "rounded-md" : "rounded-xl",
                  "bg-primary inset-ring inset-ring-(--color-border-secondary) forced-colors:border"
                )
              : "rounded-3xl bg-secondary-alt p-md shadow-xs inset-ring inset-ring-(--color-border-secondary)"),
          className
        )}
        {...props}
      >
        {content}
        {collapsible && (
          // Thu gọn: nút nằm đè lên phần che mờ, cách đáy khung 32 như Figma; mở rộng: nút xuống dưới mã.
          <div
            data-slot="code-block-footer"
            className={cn(
              "flex justify-center px-5xl pb-5xl",
              collapsed
                ? "pointer-events-none absolute inset-x-0 bottom-0 z-10 *:pointer-events-auto"
                : "pt-xl"
            )}
          >
            <Button
              size="sm"
              hierarchy="secondary"
              aria-expanded={expanded}
              aria-controls={id}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded
                ? (collapseLabel ?? labels.collapse)
                : (expandLabel ?? labels.expand)}
            </Button>
          </div>
        )}
      </div>
    </CodeBlockContext.Provider>
  )
}

type CodeBlockTabItem = {
  value: string
  label: string
  code: string
  language?: string
}

type CodeBlockTabsProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** Mỗi tab một đoạn mã (npm, pnpm, yarn; hoặc từng tệp). */
  items: readonly CodeBlockTabItem[]
  defaultValue?: string
  /** Tab đang mở, điều khiển từ ngoài: nhiều khối mã trên trang cùng đổi theo trình quản lý gói đã chọn. */
  value?: string
  onValueChange?: (value: string) => void
  /** Tên của dải tab cho trình đọc màn hình. Mặc định "Language". */
  "aria-label"?: string
  collapsible?: boolean
  collapsedHeight?: number
  /** Nhãn nút mở rộng và thu gọn (như CodeBlock). */
  expandLabel?: string
  collapseLabel?: string
}

/**
 * Khối mã có tab (type vertical-with-tabs): dải tab và nút chép mã của tab đang chọn ở đầu khung, thẻ mã bên dưới.
 * Tab là Base UI Tabs (tablist, mũi tên trái phải).
 */
function CodeBlockTabs({
  items,
  defaultValue,
  value: valueProp,
  onValueChange,
  className,
  "aria-label": label,
  collapsible,
  collapsedHeight,
  expandLabel,
  collapseLabel,
  ...props
}: CodeBlockTabsProps) {
  const labels = useLabels("code-block", LABELS)
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  // Khối này không có tab đang chọn ở nơi khác (ví dụ thiếu bun) thì mở tab đầu.
  const current = items.find((item) => item.value === value) ?? items[0]

  return (
    <TabsPrimitive.Root
      value={current?.value}
      onValueChange={(next) => {
        setInner(next as string)
        onValueChange?.(next as string)
      }}
      data-slot="code-block-tabs"
      className={cn(
        "relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-secondary-alt shadow-xs inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
      {...props}
    >
      <div
        data-slot="code-block-tabs-header"
        className="flex items-center gap-xl ps-xl pe-md pt-md"
      >
        <TabsPrimitive.List
          activateOnFocus
          aria-label={label ?? labels.tabs}
          className="flex min-w-0 flex-1 overflow-x-auto"
        >
          {items.map((item) => (
            <TabsPrimitive.Tab
              key={item.value}
              value={item.value}
              data-slot="code-block-tabs-trigger"
              // Vòng focus vẽ phía trong: hàng tab là khung cuộn, cắt phần tràn ra ngoài.
              className="shrink-0 cursor-pointer rounded-sm px-md py-xs text-sm font-semibold text-quaternary outline-none hover:text-secondary focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring) data-active:text-primary data-active:hover:text-primary forced-colors:data-active:underline forced-colors:data-active:decoration-[Highlight] forced-colors:data-active:decoration-2 forced-colors:data-active:underline-offset-4"
            >
              {item.label}
            </TabsPrimitive.Tab>
          ))}
        </TabsPrimitive.List>
        {current && (
          <CodeBlockCopyButton code={current.code.replace(/\n$/, "")} />
        )}
      </div>
      {items.map((item) => (
        <TabsPrimitive.Panel
          key={item.value}
          value={item.value}
          // Phím Tab đi thẳng vào vùng mã bên trong (khung cuộn, có vòng focus riêng), không dừng thêm ở panel.
          tabIndex={-1}
          className="p-md outline-none"
        >
          <CodeBlock
            bare
            variant="vertical"
            code={item.code}
            language={item.language}
            copyButton={false}
            collapsible={collapsible}
            collapsedHeight={collapsedHeight}
            expandLabel={expandLabel}
            collapseLabel={collapseLabel}
          />
        </TabsPrimitive.Panel>
      ))}
    </TabsPrimitive.Root>
  )
}

export { CodeBlock, CodeBlockCopyButton, CodeBlockTabs }
export type {
  CodeBlockCopyButtonProps,
  CodeBlockProps,
  CodeBlockTabItem,
  CodeBlockTabsProps,
  CodeBlockVariant,
}
