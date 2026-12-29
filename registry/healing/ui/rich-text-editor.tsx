"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import ImageIcon from "@healing-icons/react/outline/image"
import LinkIcon from "@healing-icons/react/outline/link"
import OrderedListIcon from "@healing-icons/react/outline/ordered-list"
import QuoteIcon from "@healing-icons/react/outline/quote"
import RedoIcon from "@healing-icons/react/outline/redo"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextIcon from "@healing-icons/react/outline/text"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextStrikethroughIcon from "@healing-icons/react/outline/text-strikethrough"
import TextUnderlineIcon from "@healing-icons/react/outline/text-underline"
import UndoIcon from "@healing-icons/react/outline/undo"
import UnorderedListIcon from "@healing-icons/react/outline/unordered-list"
import Image from "@tiptap/extension-image"
import TextAlign from "@tiptap/extension-text-align"
import { Color, TextStyle } from "@tiptap/extension-text-style"
import { Placeholder } from "@tiptap/extensions"
import {
  EditorContent,
  useEditor,
  type UseEditorOptions,
  useEditorState,
  type Editor,
  type Extensions,
} from "@tiptap/react"
import { BubbleMenu } from "@tiptap/react/menus"
import StarterKit from "@tiptap/starter-kit"

import {
  FieldOwner,
  FieldScopeContext,
  type FieldLink,
} from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/registry/healing/ui/toolbar"

// Rich text editor theo Figma 9292:559325, thanh công cụ 9291:557668, thanh nổi 9291:557669
// (docs/mapping/rich-text-editor.md). Lõi Tiptap 3.
// Trong Field: tự nối nhãn, gợi ý, lỗi như Input. Giá trị là chuỗi HTML.

const LABELS = {
  formatting: "Formatting",
  textStyle: "Text style",
  paragraph: "Paragraph",
  heading: (level: number) => `Heading ${level}`,
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  strike: "Strikethrough",
  alignLeft: "Align left",
  alignCenter: "Align center",
  alignRight: "Align right",
  bulletList: "Bulleted list",
  orderedList: "Numbered list",
  quote: "Quote",
  undo: "Undo",
  redo: "Redo",
  textColor: "Text color",
  /** Tên đọc của nút màu: kèm màu đang dùng. */
  textColorValue: (color: string) => `Text color, ${color}`,
  colorDefault: "Default",
  colorGray: "Gray",
  colorBrand: "Brand",
  colorRed: "Red",
  colorOrange: "Orange",
  colorGreen: "Green",
  colorCustom: "Custom",
  link: "Link",
  insertLink: "Insert link",
  editLink: "Edit link",
  removeLink: "Remove link",
  linkUrl: "Link URL",
  invalidUrl: "Enter a valid URL.",
  apply: "Apply",
  insertImage: "Insert image",
  uploadingImage: "Uploading image",
  imageError: "Couldn’t upload image",
}

type RichTextEditorSize = "sm" | "md"
type RichTextEditorTool =
  | "text-style"
  | "bold"
  | "italic"
  | "underline"
  | "strike"
  | "color"
  | "align-left"
  | "align-center"
  | "align-right"
  | "bullet-list"
  | "ordered-list"
  | "blockquote"
  | "link"
  | "image"
  | "undo"
  | "redo"
  | "separator"

/** Bộ nút theo Figma: simple, advanced của thanh cố định; floating, floating-advanced của thanh nổi. */
const RICH_TEXT_TOOLS = {
  simple: [
    "bold",
    "italic",
    "underline",
    "separator",
    "color",
    "separator",
    "align-left",
    "align-center",
    "bullet-list",
  ],
  advanced: [
    "text-style",
    "bold",
    "italic",
    "underline",
    "separator",
    "color",
    "separator",
    "align-left",
    "align-center",
    "bullet-list",
    "separator",
    "link",
    "image",
  ],
  floating: [
    "bold",
    "italic",
    "underline",
    "align-left",
    "align-center",
    "link",
  ],
  "floating-advanced": [
    "bold",
    "italic",
    "underline",
    "separator",
    "color",
    "separator",
    "align-left",
    "align-center",
    "bullet-list",
    "separator",
    "link",
    "image",
  ],
} as const satisfies Record<string, readonly RichTextEditorTool[]>

/** Kiểu chữ của nội dung, dùng lại khi hiển thị HTML đã lưu (HTML từ người dùng phải lọc ở máy chủ trước). */
const RICH_TEXT_CONTENT = [
  // Hai khối cách nhau một cỡ chữ, như bài viết đã đăng. Tiêu đề xa phần trước nó, gần phần sau nó.
  "break-words [&>*+*]:mt-[1em] [&>:is(h1,h2,h3)+*]:mt-md",
  "[&_h1]:text-xl [&_h1]:font-semibold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-md [&_h3]:font-semibold [&>:is(h1,h2,h3):not(:first-child)]:mt-3xl",
  "[&_ul]:list-disc [&_ul]:ps-3xl [&_ol]:list-decimal [&_ol]:ps-3xl [&_li+li]:mt-xs [&_li::marker]:text-tertiary",
  "[&_blockquote]:border-s-2 [&_blockquote]:border-(--color-border-primary) [&_blockquote]:ps-xl [&_blockquote]:text-tertiary",
  "[&_a]:text-brand-secondary [&_a]:underline [&_a]:underline-offset-2",
  "[&_code]:rounded-xs [&_code]:bg-tertiary [&_code]:px-xs [&_code]:font-mono [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-secondary forced-colors:[&_pre]:border [&_pre]:p-xl [&_pre_code]:bg-transparent [&_pre_code]:p-0",
  // Trên giấy: dòng mã dài xuống dòng, tiêu đề không đứng một mình cuối tờ.
  "print:[&_pre]:overflow-visible print:[&_pre]:whitespace-pre-wrap [&_:is(h1,h2,h3)]:break-after-avoid",
  "[&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-md [&_hr]:my-2xl [&_hr]:border-(--color-border-secondary)",
].join(" ")

// CSS nền của ProseMirror. Tiptap tự chèn phần này bằng thẻ <style>: chính sách bảo mật chặt (CSP) chặn thẻ đó, và con trỏ chen giữa hai
// khối (cạnh ảnh, đường kẻ) luôn màu đen nên không thấy trong giao diện tối.
const EDITOR_BASE = [
  "relative whitespace-break-spaces [font-feature-settings:'liga'_0] [font-variant-ligatures:none]",
  "[&_pre]:whitespace-pre-wrap [&_[contenteditable=false]]:whitespace-normal [&_[contenteditable=false]_[contenteditable=true]]:whitespace-pre-wrap",
  "[&_img.ProseMirror-separator]:m-0! [&_img.ProseMirror-separator]:inline! [&_img.ProseMirror-separator]:size-0! [&_img.ProseMirror-separator]:border-none!",
  "[&_.ProseMirror-gapcursor]:pointer-events-none [&_.ProseMirror-gapcursor]:absolute [&_.ProseMirror-gapcursor]:m-0 [&:not(.ProseMirror-focused)_.ProseMirror-gapcursor]:hidden",
  "[&_.ProseMirror-gapcursor]:after:absolute [&_.ProseMirror-gapcursor]:after:-top-xxs [&_.ProseMirror-gapcursor]:after:w-5 [&_.ProseMirror-gapcursor]:after:border-t [&_.ProseMirror-gapcursor]:after:border-current motion-safe:[&_.ProseMirror-gapcursor]:after:animate-pulse",
  // Con trỏ này là một phần tử: đứng đầu bài thì khối ngay sau nó vẫn là khối đầu tiên, không xuống thấp thêm.
  "[&>.ProseMirror-gapcursor:first-child+:not(hr)]:mt-0",
  "[&.ProseMirror-hideselection]:caret-transparent [&.ProseMirror-hideselection]:selection:bg-transparent",
].join(" ")

const HEADING_LEVELS = [1, 2, 3] as const

// Màu là biến của hệ thống nên đổi theo sáng, tối và luôn đủ tương phản.
const TEXT_COLORS = [
  { value: "", name: "colorDefault", dot: "bg-fg-primary" },
  {
    value: "var(--color-text-tertiary)",
    name: "colorGray",
    dot: "bg-(--color-text-tertiary)",
  },
  {
    value: "var(--color-text-brand-secondary)",
    name: "colorBrand",
    dot: "bg-(--color-text-brand-secondary)",
  },
  {
    value: "var(--color-text-error-primary)",
    name: "colorRed",
    dot: "bg-(--color-text-error-primary)",
  },
  {
    value: "var(--color-text-warning-primary)",
    name: "colorOrange",
    dot: "bg-(--color-text-warning-primary)",
  },
  {
    value: "var(--color-text-success-primary)",
    name: "colorGreen",
    dot: "bg-(--color-text-success-primary)",
  },
] as const

type EditorContextValue = {
  editor: Editor | null
  disabled: boolean
  onImageUpload?: (file: File) => Promise<string>
}
const EditorContext = React.createContext<EditorContextValue | null>(null)

/** Editor Tiptap của RichTextEditor bao ngoài, để viết nút riêng trong `toolbarEnd`. */
function useRichTextEditor() {
  const context = React.useContext(EditorContext)
  if (!context)
    throw new Error("useRichTextEditor must be used inside <RichTextEditor>.")
  return context
}

/**
 * Đọc trạng thái editor, chỉ vẽ lại khi kết quả đổi. Tiptap chỉ đưa editor cho selector từ lần sửa đầu tiên, nên trước đó đọc thẳng:
 * mở trang ra là nút nào đang bật, kiểu chữ gì đã đúng.
 */
function useTool<T>(select: (editor: Editor) => T, fallback: T): T {
  const { editor } = useRichTextEditor()
  return (
    useEditorState({
      editor,
      selector: ({ editor: changed }) => {
        const current = changed ?? editor
        return current ? select(current) : fallback
      },
    }) ?? fallback
  )
}

type ToggleTool = {
  /** Khoá chữ trong LABELS. */
  label:
    | "bold"
    | "italic"
    | "underline"
    | "strike"
    | "alignLeft"
    | "alignCenter"
    | "alignRight"
    | "bulletList"
    | "orderedList"
    | "quote"
  icon: React.ReactNode
  keys?: string
  active: (editor: Editor) => boolean
  run: (editor: Editor) => void
}

const align = (
  value: "left" | "center" | "right",
  label: ToggleTool["label"],
  icon: React.ReactNode,
  key: string
): ToggleTool => ({
  label,
  icon,
  keys: `Control+Shift+${key} Meta+Shift+${key}`,
  active: (editor) =>
    editor.isActive({ textAlign: value }) ||
    (value === "left" &&
      !editor.isActive({ textAlign: "center" }) &&
      !editor.isActive({ textAlign: "right" })),
  run: (editor) => editor.chain().focus().setTextAlign(value).run(),
})

const TOGGLES = {
  bold: {
    label: "bold",
    icon: <TextBoldIcon />,
    keys: "Control+B Meta+B",
    active: (editor) => editor.isActive("bold"),
    run: (editor) => editor.chain().focus().toggleBold().run(),
  },
  italic: {
    label: "italic",
    icon: <TextItalicIcon />,
    keys: "Control+I Meta+I",
    active: (editor) => editor.isActive("italic"),
    run: (editor) => editor.chain().focus().toggleItalic().run(),
  },
  underline: {
    label: "underline",
    icon: <TextUnderlineIcon />,
    keys: "Control+U Meta+U",
    active: (editor) => editor.isActive("underline"),
    run: (editor) => editor.chain().focus().toggleUnderline().run(),
  },
  strike: {
    label: "strike",
    icon: <TextStrikethroughIcon />,
    keys: "Control+Shift+S Meta+Shift+S",
    active: (editor) => editor.isActive("strike"),
    run: (editor) => editor.chain().focus().toggleStrike().run(),
  },
  "align-left": align("left", "alignLeft", <TextAlignLeftIcon />, "L"),
  "align-center": align("center", "alignCenter", <TextAlignCenterIcon />, "E"),
  "align-right": align("right", "alignRight", <TextAlignRightIcon />, "R"),
  "bullet-list": {
    label: "bulletList",
    icon: <UnorderedListIcon className="rtl:-scale-x-100" />,
    keys: "Control+Shift+8 Meta+Shift+8",
    active: (editor) => editor.isActive("bulletList"),
    run: (editor) => editor.chain().focus().toggleBulletList().run(),
  },
  "ordered-list": {
    label: "orderedList",
    icon: <OrderedListIcon />,
    keys: "Control+Shift+7 Meta+Shift+7",
    active: (editor) => editor.isActive("orderedList"),
    run: (editor) => editor.chain().focus().toggleOrderedList().run(),
  },
  blockquote: {
    label: "quote",
    icon: <QuoteIcon />,
    keys: "Control+Shift+B Meta+Shift+B",
    active: (editor) => editor.isActive("blockquote"),
    run: (editor) => editor.chain().focus().toggleBlockquote().run(),
  },
} satisfies Partial<Record<RichTextEditorTool, ToggleTool>>

function ToggleButton({ tool }: { tool: ToggleTool }) {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled } = useRichTextEditor()
  const active = useTool(tool.active, false)
  return (
    <ToolbarButton
      icon={tool.icon}
      accessibleLabel={labels[tool.label]}
      aria-keyshortcuts={tool.keys}
      pressed={active}
      disabled={disabled}
      onClick={() => editor && tool.run(editor)}
    />
  )
}

function HistoryButton({ type }: { type: "undo" | "redo" }) {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled } = useRichTextEditor()
  const can = useTool((current) => current.can()[type](), false)
  return (
    <ToolbarButton
      className="rtl:[&_svg]:-scale-x-100"
      icon={type === "undo" ? <UndoIcon /> : <RedoIcon />}
      accessibleLabel={labels[type]}
      aria-keyshortcuts={
        type === "undo" ? "Control+Z Meta+Z" : "Control+Shift+Z Meta+Shift+Z"
      }
      disabled={disabled || !can}
      onClick={() => editor?.chain().focus()[type]().run()}
    />
  )
}

/** Menu, khung link đóng thì gõ tiếp được ngay. */
const returnFocus = (editor: Editor | null) =>
  focusIsFree() && (editor?.view.dom ?? true)

function TextStyleSelect() {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled } = useRichTextEditor()
  const styles = [
    { value: "paragraph", label: labels.paragraph },
    ...HEADING_LEVELS.map((level) => ({
      value: String(level),
      label: labels.heading(level),
    })),
  ]
  const value = useTool((current) => {
    const level = HEADING_LEVELS.find((l) =>
      current.isActive("heading", { level: l })
    )
    return level ? String(level) : "paragraph"
  }, "paragraph")
  return (
    <Select
      size="sm"
      items={styles}
      value={value}
      disabled={disabled}
      onValueChange={(next) => {
        const chain = editor?.chain().focus()
        if (next === "paragraph") chain?.setParagraph().run()
        else chain?.setHeading({ level: Number(next) as 1 | 2 | 3 }).run()
      }}
    >
      <ToolbarPrimitive.Button
        disabled={disabled}
        render={
          <SelectTrigger aria-label={labels.textStyle} className="me-xl w-38">
            <TextIcon
              aria-hidden="true"
              className="size-4 text-fg-quaternary"
            />
            <SelectValue className="flex-1 text-start" />
          </SelectTrigger>
        }
      />
      <SelectContent finalFocus={() => returnFocus(editor)}>
        {styles.map((style) => (
          <SelectItem key={style.value} value={style.value}>
            {style.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function ColorMenu() {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled } = useRichTextEditor()
  const value = useTool(
    (current) => String(current.getAttributes("textStyle").color ?? ""),
    ""
  )
  const current = TEXT_COLORS.find((color) => color.value === value)
  return (
    <Menu>
      <ToolbarButton
        disabled={disabled}
        accessibleLabel={labels.textColorValue(
          labels[current?.name ?? "colorCustom"]
        )}
        tooltip={labels.textColor}
        icon={
          <span className="flex size-5 items-center justify-center">
            <span
              className={cn(
                "size-4 rounded-full forced-color-adjust-none",
                current?.dot ?? "bg-fg-primary"
              )}
            />
          </span>
        }
        render={<MenuTrigger />}
      />
      <MenuContent className="min-w-40" finalFocus={() => returnFocus(editor)}>
        <MenuRadioGroup
          value={value}
          onValueChange={(next: string) => {
            const chain = editor?.chain().focus()
            if (next) chain?.setColor(next).run()
            else chain?.unsetColor().run()
          }}
        >
          {TEXT_COLORS.map((color) => (
            <MenuRadioItem key={color.name} value={color.value} closeOnClick>
              <span
                aria-hidden="true"
                className={cn("size-4 shrink-0 rounded-full", color.dot)}
              />
              {labels[color.name]}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

// Chỉ nhận http, https, mailto, tel; gõ thiếu giao thức thì thêm https.
function toUrl(input: string) {
  const text = input.trim()
  if (!text) return null
  const withProtocol = /^(https?:\/\/|mailto:|tel:)/i.test(text)
    ? text
    : /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(text)
      ? `mailto:${text}`
      : /^[a-z][a-z0-9+.-]*:(?!\d)/i.test(text)
        ? null
        : `https://${text}`
  if (!withProtocol) return null
  try {
    // Dựng thử để kiểm: Safari trước 17 chưa có hàm kiểm riêng.
    new URL(withProtocol)
    return withProtocol
  } catch {
    return null
  }
}

function LinkButton() {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled } = useRichTextEditor()
  const active = useTool((current) => current.isActive("link"), false)
  const [open, setOpen] = React.useState(false)
  const [url, setUrl] = React.useState("")
  const [invalid, setInvalid] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const apply = () => {
    const href = toUrl(url)
    if (!href || !editor) {
      setInvalid(true)
      inputRef.current?.focus()
      return
    }
    const chain = editor.chain().focus().extendMarkRange("link")
    if (editor.state.selection.empty && !active)
      chain
        .insertContent({
          type: "text",
          text: url.trim(),
          marks: [{ type: "link", attrs: { href } }],
        })
        .run()
    else chain.setLink({ href }).run()
    setOpen(false)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setUrl(String(editor?.getAttributes("link").href ?? ""))
          setInvalid(false)
        }
        setOpen(next)
      }}
    >
      <ToolbarButton
        disabled={disabled}
        icon={<LinkIcon />}
        accessibleLabel={active ? labels.editLink : labels.insertLink}
        data-pressed={active ? "" : undefined}
        render={<PopoverTrigger />}
      />
      <PopoverContent
        align="start"
        aria-label={labels.link}
        initialFocus={inputRef}
        finalFocus={() => returnFocus(editor)}
      >
        {/* Không dùng form: editor có thể nằm trong form của trang. */}
        <Field invalid={invalid}>
          <FieldLabel>{labels.linkUrl}</FieldLabel>
          <Input
            ref={inputRef}
            size="sm"
            type="url"
            placeholder="https://example.com"
            value={url}
            onValueChange={(next) => {
              setUrl(next)
              setInvalid(false)
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return
              event.preventDefault()
              apply()
            }}
          />
          <FieldError match={invalid}>{labels.invalidUrl}</FieldError>
        </Field>
        <div className="flex justify-end gap-md">
          {active ? (
            <Button
              type="button"
              size="xs"
              hierarchy="secondary"
              onClick={() => {
                editor
                  ?.chain()
                  .focus()
                  .extendMarkRange("link")
                  .unsetLink()
                  .run()
                setOpen(false)
              }}
            >
              {labels.removeLink}
            </Button>
          ) : null}
          <Button type="button" size="xs" onClick={apply}>
            {labels.apply}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function ImageButton() {
  const labels = useLabels("rich-text-editor", LABELS)
  const { editor, disabled, onImageUpload } = useRichTextEditor()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [state, setState] = React.useState<"idle" | "uploading" | "error">(
    "idle"
  )
  if (!onImageUpload) return null
  return (
    <>
      <ToolbarButton
        icon={<ImageIcon />}
        accessibleLabel={labels.insertImage}
        disabled={disabled || state === "uploading"}
        onClick={() => inputRef.current?.click()}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={async (event) => {
          const file = event.target.files?.[0]
          event.target.value = ""
          if (!file) return
          setState("uploading")
          try {
            const src = await onImageUpload(file)
            editor
              ?.chain()
              .focus()
              .setImage({ src, alt: file.name.replace(/\.[^.]+$/, "") })
              .run()
            setState("idle")
          } catch {
            setState("error")
          }
        }}
      />
      <span role="status" className="sr-only">
        {state === "uploading"
          ? labels.uploadingImage
          : state === "error"
            ? labels.imageError
            : ""}
      </span>
    </>
  )
}

function Tool({ tool }: { tool: RichTextEditorTool }) {
  switch (tool) {
    case "separator":
      return <ToolbarSeparator />
    case "text-style":
      return <TextStyleSelect />
    case "color":
      return <ColorMenu />
    case "link":
      return <LinkButton />
    case "image":
      return <ImageButton />
    case "undo":
    case "redo":
      return <HistoryButton type={tool} />
    default:
      return <ToggleButton tool={TOGGLES[tool]} />
  }
}

type RichTextEditorProps = Omit<
  React.ComponentProps<"div">,
  "children" | "defaultValue" | "onChange" | "ref"
> & {
  /** HTML ban đầu (không điều khiển). */
  defaultValue?: string
  /** HTML đang có (điều khiển từ ngoài). */
  value?: string
  /** Gọi với HTML mới; nội dung trống trả chuỗi rỗng. */
  onValueChange?: (html: string) => void
  placeholder?: string
  /** sm (mặc định): chữ Text sm, đệm 16, bo 8 · md: Text md, đệm 20, bo 12. */
  size?: RichTextEditorSize
  /** fixed (mặc định): thanh trên ô soạn · floating: thanh nổi khi bôi chọn chữ (Alt F10 đưa focus vào thanh). */
  toolbar?: "fixed" | "floating"
  /** Danh sách nút. Mặc định: fixed: simple (sm), advanced (md); floating: floating (sm), floating-advanced (md). */
  tools?: readonly RichTextEditorTool[]
  /** Nội dung thêm ở cuối thanh, dùng với useRichTextEditor (ví dụ nút AI). */
  toolbarEnd?: React.ReactNode
  /** Tải ảnh lên, trả về URL. Không có thì ẩn nút chèn ảnh. */
  onImageUpload?: (file: File) => Promise<string>
  /** Extension Tiptap thêm; giữ tham chiếu ổn định (khai báo ngoài component). */
  extensions?: Extensions
  /** Tên khi gửi form, giá trị là HTML; ô trống thì rỗng. Trong Field có name thì không cần. */
  name?: string
  /** Bắt buộc có nội dung. Dùng trong Field: còn trống thì Form báo lỗi và đưa focus vào ô soạn. */
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  /** Kéo giãn chiều cao ở góc. Mặc định true. */
  resizable?: boolean
  /** Lớp của khung soạn, thường để đổi chiều cao. */
  contentClassName?: string
  autoFocus?: boolean
  /** Ô soạn (contenteditable), để form đưa focus về khi báo lỗi. null tới khi Tiptap chạy xong ở trình duyệt. */
  ref?: React.Ref<HTMLElement>
}

const FRAME = [
  // Trên giấy khung cao hết bài, kể cả khi người dùng đã kéo góc khung.
  "relative overflow-auto print:h-auto! print:overflow-visible bg-primary text-primary shadow-xs inset-ring inset-ring-(--color-border-control) [scrollbar-width:thin]",
  "transition-[box-shadow] duration-100 motion-reduce:transition-none hover:inset-ring-(--color-border-control-hover)",
  "has-[[contenteditable]:focus]:inset-ring-2 has-[[contenteditable]:focus]:inset-ring-(--color-border-brand) has-[[contenteditable]:focus]:shadow-focus-ring-shadow-xs",
  "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:hover:inset-ring-(--color-border-error-hover)",
  "in-data-invalid:has-[[contenteditable]:focus]:inset-ring-(--color-border-error) in-data-invalid:has-[[contenteditable]:focus]:shadow-focus-ring-error-shadow-xs",
  "data-readonly:bg-secondary data-readonly:shadow-none data-readonly:hover-off",
].join(" ")

const toHtml = (editor: Editor) => (editor.isEmpty ? "" : editor.getHTML())

/** Ô soạn thảo có định dạng. Đặt trong Field để có nhãn, gợi ý, lỗi; đứng riêng thì cần aria-label. */
function RichTextEditor({
  id,
  name,
  required,
  disabled,
  defaultValue = "",
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  onBlur,
  ...props
}: RichTextEditorProps) {
  const [editor, setEditor] = React.useState<Editor | null>(null)
  // Viết cả bài ra HTML sau mỗi lần gõ chỉ khi có form cần: có name, hoặc trong Field.
  const sent = !!React.useContext(FieldScopeContext) || !!name
  const html = useEditorState({
    editor,
    selector: ({ editor: current }) =>
      sent && current ? toHtml(current) : null,
  })
  return (
    <FieldOwner
      group
      multiline
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      name={name}
      value={html ?? props.value ?? defaultValue}
      required={required}
      disabled={disabled}
      focus={() => editor?.view.dom}
      onBlur={onBlur}
    >
      {(link) => (
        <EditorRoot
          {...props}
          // Trong Field, id là của ô ẩn mà nhãn trỏ tới.
          id={link.linked ? undefined : id}
          defaultValue={defaultValue}
          required={required}
          link={link}
          editor={editor}
          setEditor={setEditor}
        />
      )}
    </FieldOwner>
  )
}

const noopSubscribe = () => () => undefined
/** false ở server và lúc hydrate, true ngay sau đó. */
const useMounted = () =>
  React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )

/** Tạo editor chỉ ở trình duyệt: useEditor gọi Math.random(), Next (Cache Components) không cho gọi khi dựng trang tĩnh. */
function EditorHost({
  options,
  onEditor,
}: {
  options: UseEditorOptions
  onEditor: (editor: Editor | null) => void
}) {
  const editor = useEditor(options)
  React.useEffect(() => onEditor(editor), [editor, onEditor])
  return null
}

function EditorRoot({
  link,
  editor,
  setEditor,
  defaultValue,
  value,
  onValueChange,
  placeholder,
  size = "sm",
  toolbar = "fixed",
  tools,
  toolbarEnd,
  onImageUpload,
  extensions,
  required,
  readOnly = false,
  resizable = true,
  className,
  contentClassName,
  autoFocus = false,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: Omit<RichTextEditorProps, "name" | "disabled"> & {
  link: FieldLink
  editor: Editor | null
  setEditor: (editor: Editor | null) => void
}) {
  const labels = useLabels("rich-text-editor", LABELS)
  const { disabled, attrs, input, frame } = link
  const invalid = Boolean(ariaInvalid ?? link.invalid)
  const {
    "aria-label": label,
    "aria-labelledby": labelId,
    "aria-describedby": hintId,
  } = attrs
  const editable = !disabled && !readOnly
  const rootRef = React.useRef<HTMLDivElement>(null)
  const toolbarRef = React.useRef<HTMLDivElement>(null)
  // BubbleMenu dựng thanh khi chưa gắn vào trang, Toolbar chưa biết thứ tự nút: dựng lại một lần lúc hiện.
  const [attached, setAttached] = React.useState(false)
  const list =
    tools ??
    RICH_TEXT_TOOLS[
      toolbar === "floating"
        ? size === "md"
          ? "floating-advanced"
          : "floating"
        : size === "md"
          ? "advanced"
          : "simple"
    ]

  // Tiptap giữ thuộc tính của editor theo object này; đổi thì setOptions.
  const attributes = React.useMemo(() => {
    const entries = {
      role: "textbox",
      "aria-multiline": "true",
      "aria-label": label,
      "aria-labelledby": labelId,
      "aria-describedby": hintId,
      "aria-invalid": invalid ? "true" : undefined,
      "aria-required": required ? "true" : undefined,
      "aria-disabled": disabled ? "true" : undefined,
      "aria-readonly": readOnly ? "true" : undefined,
      "aria-keyshortcuts": toolbar === "floating" ? "Alt+F10" : undefined,
      tabindex: disabled ? "-1" : "0",
      class: cn(
        "min-h-full outline-none",
        size === "md" ? "p-3xl text-md" : "p-2xl text-sm",
        RICH_TEXT_CONTENT,
        EDITOR_BASE
      ),
    }
    return Object.fromEntries(
      Object.entries(entries).filter(
        (entry): entry is [string, string] => entry[1] !== undefined
      )
    )
  }, [
    disabled,
    hintId,
    invalid,
    label,
    labelId,
    readOnly,
    required,
    size,
    toolbar,
  ])

  const mounted = useMounted()
  const options: UseEditorOptions = {
    immediatelyRender: false,
    injectCSS: false,
    shouldRerenderOnTransaction: false,
    autofocus: autoFocus ? "end" : false,
    editable,
    content: value ?? defaultValue,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TextStyle,
      Color,
      Image,
      Placeholder.configure({ placeholder: placeholder ?? "" }),
      ...(extensions ?? []),
    ],
    editorProps: {
      attributes,
      handleKeyDown: (_, event) => {
        if (!event.altKey || event.key !== "F10") return false
        const first = toolbarRef.current?.querySelector<HTMLElement>(
          "[data-slot=toolbar-button]:not([data-disabled]), [data-slot=select-trigger]"
        )
        first?.focus()
        return Boolean(first)
      },
    },
    onUpdate: ({ editor: current }) => onValueChange?.(toHtml(current)),
  }

  React.useEffect(() => {
    if (!editor) return
    editor.setOptions({
      editorProps: { ...editor.options.editorProps, attributes },
    })
  }, [editor, attributes])

  React.useEffect(() => {
    if (editor && editor.isEditable !== editable)
      editor.setEditable(editable, false)
  }, [editor, editable])

  React.useEffect(() => {
    if (!editor || value === undefined || value === toHtml(editor)) return
    editor.commands.setContent(value, { emitUpdate: false })
  }, [editor, value])

  const box = useFormReset(
    rootRef,
    () => {
      if (value === undefined)
        editor?.commands.setContent(defaultValue ?? "", { emitUpdate: false })
    },
    value
  )

  React.useImperativeHandle<HTMLElement | null, HTMLElement | null>(
    ref,
    () => editor?.view.dom ?? null,
    [editor]
  )

  const context = React.useMemo(
    () => ({ editor, disabled: !editable, onImageUpload }),
    [editor, editable, onImageUpload]
  )
  const buttons = (
    <>
      {list.map((tool, index) =>
        // Bỏ vạch chia đứng trước nút ảnh đã ẩn.
        tool === "image" && !onImageUpload ? null : (
          <Tool key={`${tool}-${index}`} tool={tool} />
        )
      )}
      {toolbarEnd}
    </>
  )
  // Esc trong thanh đưa focus về ô soạn, xong ngay trong lúc nhận phím. Lệnh focus() của Tiptap đợi sang khung hình sau
  // mới đặt lại vùng chọn: trên Safari ô đã nhận focus trước đó, phím mũi tên bấm liền sau Esc bị nó xoá mất.
  const onToolbarKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented || !editor) return
    editor.view.focus()
    editor.commands.scrollIntoView()
  }

  return (
    <EditorContext.Provider value={context}>
      <div
        ref={box}
        data-slot="rich-text-editor"
        data-size={size}
        data-toolbar={toolbar}
        data-invalid={invalid ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        className={cn(
          "relative flex w-full min-w-0 flex-col",
          size === "md" ? "gap-xl" : "gap-md",
          disabled && "opacity-50",
          className
        )}
        {...mergeProps<"div">(
          { onFocus: frame.onFocus, onBlur: frame.onBlur },
          props
        )}
      >
        {mounted ? <EditorHost options={options} onEditor={setEditor} /> : null}
        {toolbar === "fixed" ? (
          <Toolbar
            ref={toolbarRef}
            aria-label={labels.formatting}
            // Nút của Toolbar bị khoá vẫn là điểm dừng của Tab. Khoá cả ô thì không dừng ở đâu nữa, như mọi ô khác.
            inert={disabled || undefined}
            className="w-full flex-wrap"
            onKeyDown={onToolbarKeyDown}
          >
            {buttons}
          </Toolbar>
        ) : null}
        {toolbar === "floating" && editor ? (
          <BubbleMenu
            editor={editor}
            // Đặt ngoài khung soạn để không bị vùng cuộn cắt.
            appendTo={() => rootRef.current ?? document.body}
            options={{
              placement: "top-start",
              offset: 8,
              shift: { padding: 8 },
              onShow: () => setAttached(true),
            }}
            shouldShow={({ editor: current, state }) =>
              current.isEditable && !state.selection.empty
            }
            className="z-50 max-w-[calc(100vw-2rem)] print:hidden"
          >
            <Toolbar
              key={attached ? "attached" : "detached"}
              ref={toolbarRef}
              variant="floating"
              aria-label={labels.formatting}
              className="max-w-full flex-wrap"
              onKeyDown={onToolbarKeyDown}
            >
              {buttons}
            </Toolbar>
          </BubbleMenu>
        ) : null}
        <div
          data-slot="rich-text-editor-content"
          data-readonly={readOnly ? "" : undefined}
          className={cn(
            FRAME,
            size === "md" ? "h-[424px] rounded-xl" : "h-[352px] rounded-md",
            resizable && editable && "min-h-28 resize-y",
            disabled && "cursor-not-allowed hover-off",
            contentClassName
          )}
        >
          {editor ? (
            <EditorContent
              editor={editor}
              className={cn(
                "h-full",
                "[&_.is-editor-empty:first-child]:before:pointer-events-none [&_.is-editor-empty:first-child]:before:float-start [&_.is-editor-empty:first-child]:before:h-0 [&_.is-editor-empty:first-child]:before:text-placeholder [&_.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]",
                "[&_.ProseMirror-selectednode]:outline-2 [&_.ProseMirror-selectednode]:outline-(--color-border-brand) [&_.ProseMirror-selectednode]:outline-solid"
              )}
            />
          ) : null}
        </div>
        {input}
      </div>
    </EditorContext.Provider>
  )
}

export { RICH_TEXT_CONTENT, RICH_TEXT_TOOLS, RichTextEditor, useRichTextEditor }
export type { RichTextEditorProps, RichTextEditorSize, RichTextEditorTool }
