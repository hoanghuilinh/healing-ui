"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"

import { InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"

const LABELS = {
  copy: "Copy code",
  copied: "Copied",
  copiedStatus: "Copied to clipboard",
  expand: "Show more",
  collapse: "Show less",
  tabs: "Language",
  added: "Added",
  removed: "Removed",
  highlighted: "Highlighted",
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

type Token = readonly [text: string, className?: string]

const COMMENT = "text-utility-green-700"
// Trên nền màu của dòng thêm, bớt, nổi bật thì đậm thêm một bậc để vẫn đủ tương phản 4.5:1.
const KEYWORD = "text-utility-pink-600 in-data-mark:text-utility-pink-700"
const NAME = "text-utility-blue-600"

function highlight(code: string): Token[] {
  const out: Token[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0
    if (i > last) out.push([code.slice(last, i)])
    const [text, comment, string, word] = m
    out.push([
      text,
      comment
        ? COMMENT
        : string
          ? undefined
          : word && KEYWORDS.has(word)
            ? KEYWORD
            : NAME,
    ])
    last = i + text.length
  }
  if (last < code.length) out.push([code.slice(last)])
  return out
}

/** Chú thích và chuỗi nhiều dòng thì mỗi dòng một mảnh cùng màu. */
function toLines(tokens: readonly Token[]) {
  let line: Token[] = []
  const lines = [line]
  for (const [text, className] of tokens) {
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push((line = []))
      if (part) line.push([part, className])
    })
  }
  return lines
}

const toNodes = (tokens: readonly Token[]) =>
  tokens.map(([text, className], i) =>
    className ? (
      <span key={i} className={className}>
        {text}
      </span>
    ) : (
      text
    )
  )

type LineMarks = {
  /** Số của dòng đầu tiên: đoạn trích từ giữa tệp. Mặc định 1. */
  startLine?: number
  /** Dòng cần chú ý: nền màu thương hiệu, vạch ở mép. Đếm như cột số dòng (từ startLine). */
  highlightedLines?: readonly number[]
  /** Dòng thêm vào: nền xanh, dấu +. */
  addedLines?: readonly number[]
  /** Dòng bỏ đi: nền đỏ, dấu −; nút chép bỏ qua các dòng này. */
  removedLines?: readonly number[]
}

type LineMark = "added" | "removed" | "highlighted"

// Thẻ ins, del, mark mang nghĩa của dòng. Dấu +, − và chữ cho trình đọc màn hình vẽ bằng CSS: bôi đen hay chép không dính vào mã.
const MARKS = {
  added: {
    tag: "ins",
    sign: "+",
    line: "bg-success-primary",
    lead: "after:text-success-primary",
  },
  removed: {
    tag: "del",
    sign: "\u2212",
    line: "bg-error-primary",
    lead: "after:text-error-primary",
  },
  highlighted: {
    tag: "mark",
    sign: undefined,
    line: "bg-brand-primary",
    lead: "border-s-(--color-border-brand)",
  },
} as const

const markOf = (
  line: number,
  { removedLines, addedLines, highlightedLines }: LineMarks
): LineMark | undefined =>
  removedLines?.includes(line)
    ? "removed"
    : addedLines?.includes(line)
      ? "added"
      : highlightedLines?.includes(line)
        ? "highlighted"
        : undefined

/** Mã sau khi sửa: bỏ xuống dòng cuối và các dòng đã bớt. */
function textToCopy({
  code,
  startLine = 1,
  removedLines = [],
}: Pick<LineMarks, "startLine" | "removedLines"> & { code: string }) {
  return code
    .replace(/\n$/, "")
    .split("\n")
    .filter((_, i) => !removedLines.includes(startLine + i))
    .join("\n")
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
        className={cn("print:hidden", className)}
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

type CodeBlockProps = Omit<React.ComponentProps<"div">, "children" | "title"> &
  LineMarks & {
    /** Mã hiển thị (chữ trơn). */
    code: string
    /** Tên tệp, tên đoạn mã ở đầu khung (thêm icon được). Có tiêu đề thì nút chép và actions nằm cùng hàng. */
    title?: React.ReactNode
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

type CodeLineProps = {
  tokens: readonly Token[]
  number: number
  mark: LineMark | undefined
  /** Tên của loại dòng cho trình đọc màn hình ("Added"). */
  label: string | undefined
  last: boolean
  numbered: boolean
  small: boolean
  vertical: boolean
  wrap: boolean
  /** Bề rộng chừa cho nút nổi nằm ngang dòng này, px. */
  room: number
}

/** Một dòng mã: ô đầu dòng (số, dấu) đứng yên khi mã cuộn ngang, nền của dòng trải hết bề rộng thẻ. */
function CodeLine({
  tokens,
  number,
  mark,
  label,
  last,
  numbered,
  small,
  vertical,
  wrap,
  room,
}: CodeLineProps) {
  const look = mark && MARKS[mark]
  const Content = look?.tag ?? "span"
  return (
    <span
      data-slot="code-block-line"
      data-mark={mark}
      className={cn(
        "flex min-h-lh",
        look?.line ?? (vertical ? "bg-primary-alt" : "bg-primary")
      )}
    >
      <span
        aria-hidden="true"
        data-line={number}
        data-sign={look?.sign}
        className={cn(
          "sticky start-0 z-1 flex shrink-0 bg-inherit select-none after:w-(--lead) after:shrink-0 after:text-center after:content-[attr(data-sign)]",
          numbered
            ? [
                "w-[calc(var(--gutter)+var(--lead))] before:min-w-0 before:flex-1 before:border-e before:border-secondary before:text-end before:content-[attr(data-line)]",
                small ? "before:pe-md" : "before:pe-2xl",
                look
                  ? "before:text-tertiary"
                  : "before:bg-secondary before:text-quaternary",
              ]
            : "w-(--lead)",
          look?.lead,
          // Vạch dày 2 px; thẻ horizontal có viền 1 px vẽ đè lên mép.
          mark === "highlighted" && (vertical ? "border-s-2" : "border-s-3")
        )}
      />
      <Content
        data-slot="code-block-line-content"
        data-label={label}
        className={cn(
          "relative",
          wrap ? "min-w-0 flex-1" : "shrink-0 grow print:min-w-0 print:flex-1",
          room === 0 && (small ? "pe-xl" : "pe-3xl"),
          look &&
            "bg-transparent text-inherit no-underline before:sr-only before:content-[attr(data-label)_':_']"
        )}
      >
        {toNodes(tokens)}
        {!last && "\n"}
      </Content>
      {room > 0 && (
        // Che chữ chạy dưới nút nổi bằng đúng nền của dòng; cuộn hết sang phải vẫn đọc đủ chữ.
        <span
          aria-hidden="true"
          className={cn(
            "sticky end-0 z-1 shrink-0 bg-inherit select-none print:hidden",
            !wrap &&
              "mask-[linear-gradient(to_left,black_calc(100%-1rem),transparent)]"
          )}
          style={{ width: wrap ? room : `calc(${room}px + 1rem)` }}
        />
      )}
    </span>
  )
}

/**
 * Khối mã nguồn có nút chép. horizontal: số dòng bên trái, bo 12. vertical: khung bo 20 nền bg-secondary-alt bọc thẻ
 * mã bo 12. collapsible: che mờ 160 px cuối và nút Xem thêm. Chữ Geist Mono 14/20, luôn viết từ trái sang phải.
 */
function CodeBlock({
  code,
  title,
  language,
  variant = "horizontal",
  showLineNumbers,
  startLine = 1,
  highlightedLines,
  addedLines,
  removedLines,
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
  "aria-label": label,
  ...props
}: CodeBlockProps) {
  const labels = useLabels("code-block", LABELS)
  const id = React.useId()
  const [expanded, setExpanded] = React.useState(false)
  const small = size === "sm"
  const vertical = variant === "vertical"
  const titled = title != null
  const text = code.replace(/\n$/, "")
  const plain = text.split("\n")

  // Mã ngắn hơn khung thu gọn thì không có gì để mở thêm. Lần vẽ đầu tính theo số dòng (xuống dòng: 80 chữ một dòng), sau đó đo thật.
  const codeRef = React.useRef<HTMLElement>(null)
  const [measured, setMeasured] = React.useState<number>()
  React.useEffect(() => {
    const el = codeRef.current
    if (!collapsible || !el) return
    return watchSize(() => setMeasured(el.offsetHeight), [el])
  }, [collapsible])
  const rows = plain.reduce(
    (sum, line) => sum + (wrap ? Math.ceil(line.length / 80) || 1 : 1),
    0
  )
  const height = measured ?? (small ? rows * 16 + 24 : rows * 20 + 40)
  const folds = collapsible && height > collapsedHeight
  const collapsed = folds && !expanded

  const tokens: Token[] =
    language && HIGHLIGHT_LANGUAGES.has(language) ? highlight(text) : [[text]]
  const numbered = showLineNumbers ?? (!vertical && !small)
  const signed = !!addedLines?.length || !!removedLines?.length
  // Có số dòng hay dòng tô màu thì mỗi dòng một hàng; còn lại (nhật ký dài, kết quả lệnh) để nguyên một khối chữ cho nhẹ.
  const lines =
    numbered || signed || highlightedLines?.length ? toLines(tokens) : undefined

  // Không có đầu khung thì nút nằm nổi trên góc thẻ: mỗi nút 28, khe 4, cách mép và cách chữ.
  const buttons = React.Children.toArray(actions).length + (copyButton ? 1 : 0)
  const floating = !titled && buttons > 0
  const width = buttons * 32 - 4
  const room = floating ? width + (small ? 8 : vertical ? 16 : 20) : 0

  const actionBar = buttons > 0 && (
    // Figma: nút nằm nổi ở góc (absolute), cách mép 12 (horizontal) hoặc 8 (thẻ mã vertical); mã chạy hết bề rộng.
    <div
      data-slot="code-block-actions"
      className={cn(
        "flex shrink-0 items-center gap-xs print:hidden",
        floating && [
          "absolute end-0 z-10",
          small ? "top-xs pe-xs" : vertical ? "top-md pe-md" : "top-xl pe-xl",
          // Dòng đầu dài chạy dưới nút: nền cùng màu thẻ che chữ, mép trái mờ dần (CodeLine thì tự che).
          !small &&
            !lines && [
              "before:pointer-events-none before:absolute before:inset-y-0 before:end-full before:w-4 before:bg-linear-to-l",
              vertical
                ? "bg-primary-alt before:from-(--color-bg-primary-alt)"
                : "bg-primary before:from-(--color-bg-primary)",
            ],
        ]
      )}
    >
      {actions}
      {copyButton && <CodeBlockCopyButton />}
    </div>
  )

  const content = (
    <div
      data-slot="code-block-content"
      dir="ltr"
      className={cn(
        "relative flex min-w-0 flex-1 items-start overflow-hidden print:basis-auto print:overflow-clip",
        // Trên giấy không cuộn, không bấm mở được: hiện hết mã, dòng dài xuống dòng, bỏ nút.
        "print:max-h-[none]!",
        // Thẻ mã vertical: viền vẽ phía ngoài (stroke outside) và đổ bóng lg như Figma.
        vertical
          ? "rounded-xl bg-primary-alt shadow-lg ring-1 ring-(--color-border-secondary-alt)"
          : !bare && [
              small ? "rounded-b-md" : "rounded-b-xl",
              !titled && (small ? "rounded-t-md" : "rounded-t-xl"),
            ],
        // Vòng focus của vùng mã vẽ phía trong thẻ, trên nền của các dòng.
        "after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[inherit] has-[>pre:focus-visible]:after:inset-ring-2 has-[>pre:focus-visible]:after:inset-ring-(--color-focus-ring)"
      )}
      style={
        {
          maxHeight: collapsed ? collapsedHeight : undefined,
          "--gutter": `calc(${String(startLine + plain.length - 1).length}ch + ${small ? "var(--spacing-2xl)" : "var(--spacing-5xl)"} + 1px)`,
          "--lead": `var(--spacing-${small ? (signed ? "2xl" : "xl") : "3xl"})`,
        } as React.CSSProperties
      }
    >
      {numbered && (
        // Nền của cột số, cao hết thẻ. Số nằm trong từng dòng nên luôn đúng chỗ khi xuống dòng hay cuộn.
        <div
          aria-hidden="true"
          data-slot="code-block-line-numbers"
          className={cn(
            "absolute inset-y-0 start-0 w-(--gutter) border-e border-secondary bg-secondary font-mono",
            small ? "text-xs" : "text-sm"
          )}
        />
      )}
      <pre
        id={id}
        tabIndex={0}
        data-slot="code-block-pre"
        className={cn(
          "relative z-0 min-w-0 flex-1 overflow-x-auto font-mono outline-none print:max-h-[none]! print:overflow-visible print:[mask-image:none]! print:wrap-anywhere print:whitespace-pre-wrap",
          small ? "text-xs" : "text-sm",
          tone === "error" ? "text-error-primary" : "text-primary",
          wrap && "wrap-anywhere whitespace-pre-wrap",
          maxHeight !== undefined && "overflow-y-auto"
        )}
        style={{
          maxHeight,
          // Khung gọn: vùng mã dừng trước nút.
          marginInlineEnd: small && !lines ? room : undefined,
          // Thu gọn: chữ mờ dần trong 160 px cuối, nền thẻ và cột số giữ nguyên như Figma.
          maskImage: collapsed
            ? `linear-gradient(black ${collapsedHeight - 160}px, transparent ${collapsedHeight}px)`
            : undefined,
        }}
      >
        <code
          ref={codeRef}
          className={cn(
            "block min-w-full",
            !wrap && "w-max print:w-auto",
            small ? "py-xl" : "py-3xl",
            !lines && (small ? cn("ps-xl", !floating && "pe-xl") : "px-3xl")
          )}
        >
          {lines ? (
            lines.map((line, i) => {
              const mark = markOf(startLine + i, {
                highlightedLines,
                addedLines,
                removedLines,
              })
              return (
                <CodeLine
                  key={i}
                  tokens={line}
                  number={startLine + i}
                  mark={mark}
                  label={mark && labels[mark]}
                  last={i === lines.length - 1}
                  numbered={numbered}
                  small={small}
                  vertical={vertical}
                  wrap={wrap}
                  // Nút cao 28 nằm ngang dòng đầu (khung gọn: hai dòng đầu); mã cuộn dọc thì dòng nào cũng có lúc tới chỗ nút.
                  room={
                    maxHeight !== undefined || i < (small ? 2 : 1) ? room : 0
                  }
                />
              )
            })
          ) : (
            <>
              {/* Chừa chỗ cho nút ở cuối dòng đầu: cuộn hết sang phải (hoặc khi xuống dòng) vẫn đọc đủ chữ. */}
              {floating && !small && (
                <span
                  aria-hidden="true"
                  className="float-end h-lh print:hidden"
                  style={{ width }}
                />
              )}
              {toNodes(tokens)}
            </>
          )}
        </code>
      </pre>
      {floating && actionBar}
    </div>
  )

  return (
    <CodeBlockContext.Provider
      value={textToCopy({ code, startLine, removedLines })}
    >
      <div
        data-slot="code-block"
        data-variant={variant}
        data-size={size}
        data-language={language}
        // Khung có tên (tiêu đề, hay aria-label của nơi dùng) là một figure.
        role={titled || label ? "figure" : undefined}
        aria-label={label}
        aria-labelledby={titled && !label ? `${id}-title` : undefined}
        className={cn(
          // bare (trong CodeBlockTabs): không làm mốc định vị, để nút Xem thêm canh theo đáy khung tab như Figma; không cắt
          // viền và bóng của thẻ mã.
          "flex min-w-0 flex-col",
          !bare && [
            "relative overflow-hidden print:overflow-clip",
            vertical
              ? "rounded-3xl bg-secondary-alt p-md shadow-xs inset-ring inset-ring-(--color-border-secondary)"
              : [
                  small ? "rounded-md" : "rounded-xl",
                  // Viền vẽ trên cùng: cột số và nền của các dòng chạy tới mép thẻ.
                  "bg-primary after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:inset-ring after:inset-ring-(--color-border-secondary)",
                ],
          ],
          className
        )}
        {...props}
      >
        {titled && (
          <div
            data-slot="code-block-header"
            className={cn(
              "flex items-center",
              vertical
                ? "min-h-9 gap-xl ps-xs pb-md"
                : [
                    "border-b border-secondary bg-secondary",
                    small
                      ? "min-h-9 gap-md py-xs ps-xl pe-xs"
                      : "min-h-11 gap-xl py-md ps-2xl pe-md",
                  ]
            )}
          >
            <div
              id={`${id}-title`}
              data-slot="code-block-title"
              className={cn(
                "min-w-0 flex-1 font-semibold wrap-anywhere text-secondary [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:me-sm [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:inline-block [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-4 [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:align-[-0.1875em]",
                // Tên dài xuống dòng thì thẳng hàng với chữ, không nằm dưới icon (icon 16, cách chữ 6).
                "has-[>svg:first-child]:ps-[1.375rem] [&>svg:first-child]:-ms-[1.375rem]",
                small ? "text-xs" : "text-sm"
              )}
            >
              <InlineText>{title}</InlineText>
            </div>
            {actionBar}
          </div>
        )}
        {content}
        {folds && (
          // Thu gọn: nút nằm đè lên phần che mờ, cách đáy khung 32 như Figma; mở rộng: nút xuống dưới mã.
          <div
            data-slot="code-block-footer"
            className={cn(
              "flex justify-center px-5xl pb-5xl print:hidden",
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

type CodeBlockTabItem = LineMarks &
  Pick<CodeBlockProps, "code" | "language" | "showLineNumbers"> & {
    value: string
    label: string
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
        "relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-secondary-alt shadow-xs inset-ring inset-ring-(--color-border-secondary) print:overflow-clip",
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
              <InlineText>{item.label}</InlineText>
            </TabsPrimitive.Tab>
          ))}
        </TabsPrimitive.List>
        {current && <CodeBlockCopyButton code={textToCopy(current)} />}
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
            showLineNumbers={item.showLineNumbers}
            startLine={item.startLine}
            highlightedLines={item.highlightedLines}
            addedLines={item.addedLines}
            removedLines={item.removedLines}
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
