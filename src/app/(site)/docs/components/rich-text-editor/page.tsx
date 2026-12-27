import Link from "next/link"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  RichTextEditorAdvancedDemo,
  RichTextEditorDemo,
  RichTextEditorFloatingDemo,
  RichTextEditorFormDemo,
  RichTextEditorStatesDemo,
} from "@/components/RichTextEditorDemos"
import { docMetadata } from "@/lib/page-metadata"
import { RICH_TEXT_EDITOR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/rich-text-editor")

const PROPS = [
  ["value · defaultValue", "nội dung HTML", '""'],
  ["onValueChange", "nhận HTML mới; nội dung trống là chuỗi rỗng", ""],
  ["size", "sm (Text sm, khung 352) · md (Text md, khung 424)", "sm"],
  ["toolbar", "fixed · floating (hiện khi bôi chọn chữ)", "fixed"],
  [
    "tools",
    "text-style · bold · italic · underline · strike · color · align-left · align-center · align-right · bullet-list · ordered-list · blockquote · link · image · undo · redo · separator",
    "theo size, toolbar",
  ],
  ["toolbarEnd", "nút riêng ở cuối thanh, dùng với useRichTextEditor", ""],
  ["onImageUpload", "(file) => Promise<url>; không có thì ẩn nút ảnh", ""],
  ["extensions", "extension Tiptap thêm (khai báo ngoài component)", ""],
  ["placeholder", "chữ mờ khi trống", ""],
  ["name", "tên trường khi gửi form", ""],
  ["required", "trong Field: chỉ có dòng trống thì báo lỗi", "false"],
  ["disabled · readOnly", "khoá · chỉ đọc", "false"],
  ["resizable", "kéo giãn chiều cao", "true"],
  ["contentClassName", "lớp khung soạn, thường để đổi chiều cao", ""],
  ["autoFocus", "vào ô soạn khi mở", "false"],
  ["ref", "ô soạn (contenteditable), để form đưa focus về khi báo lỗi; null tới khi trình soạn chạy xong", ""],
] as const

const CODE = `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RichTextEditor } from "@/components/ui/rich-text-editor"

<Field>
  <FieldLabel>Description</FieldLabel>
  <RichTextEditor
    name="description"
    placeholder="Write something…"
    onValueChange={(html) => console.log(html)}
  />
  <FieldDescription>Supports headings, lists and links.</FieldDescription>
</Field>`

const COMPOSITION = `Field (nhãn, gợi ý, lỗi)
└── RichTextEditor
    ├── Toolbar (cố định, hoặc nổi khi bôi chọn)
    │   ├── nút theo tools
    │   └── toolbarEnd
    └── ô soạn (Tiptap, role textbox)`

const COMPARE: readonly ComparisonItem[] = [
  ["rich-text-editor", "văn bản cần định dạng: tiêu đề, danh sách, liên kết."],
  ["textarea", "văn bản thuần nhiều dòng."],
  ["editable-heading", "sửa một dòng tiêu đề ngay tại chỗ."],
  ["toolbar", "chỉ thanh nút, cho công cụ khác."],
]

export default function RichTextEditorPage() {
  return (
    <ComponentDoc
      slug="rich-text-editor"
      status="Stable"
      figmaNodeId="9292:559325"
      description={
        <p>
          Ô soạn văn bản có định dạng trên nền Tiptap. Giá trị là HTML; đặt
          trong Field để có nhãn, gợi ý và lỗi.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Ô soạn là textbox nhiều dòng, nối nhãn, gợi ý, lỗi của Field; đứng
            riêng thì cần aria-label.
          </li>
          <li>
            Thanh công cụ là một điểm Tab, đi bằng phím mũi tên; Alt F10 từ ô
            soạn vào thanh, Esc về ô soạn (đang hiện tooltip thì Esc đầu đóng
            tooltip).
          </li>
          <li>
            Nút bật tắt có aria-pressed và aria-keyshortcuts (Ctrl hoặc ⌘ với B,
            I, U).
          </li>
          <li>
            Ảnh chèn vào lấy tên tệp làm chữ thay thế; nên cho người dùng sửa
            lại.
          </li>
          <li>
            HTML người dùng gửi lên phải lọc ở máy chủ trước khi hiển thị cho
            người khác.
          </li>
        </>
      }
      comparison={<ComparisonList current="rich-text-editor" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="default"
            title="Cơ bản"
            note={
              <>
                Nút Italic cần bộ chữ nghiêng của font: xem{" "}
                <Link
                  href="/docs/installation#italic"
                  className="text-brand-secondary underline underline-offset-2"
                >
                  Installation
                </Link>
                .
              </>
            }
          >
            <RichTextEditorDemo />
          </Section>
          <Section
            level={3}
            id="advanced"
            title="Đầy đủ công cụ"
            note="size md: kiểu chữ, liên kết, ảnh, thêm nút riêng qua toolbarEnd."
          >
            <RichTextEditorAdvancedDemo />
          </Section>
          <Section
            level={3}
            id="floating"
            title="Thanh nổi"
            note="Bôi chọn chữ để hiện thanh."
          >
            <RichTextEditorFloatingDemo />
          </Section>
          <Section
            level={3}
            id="form"
            title="Trong form"
            note="Bấm gửi khi trống để thấy lỗi; hiển thị lại bằng RICH_TEXT_CONTENT."
          >
            <RichTextEditorFormDemo />
          </Section>
          <Section level={3} id="states" title="Chỉ đọc, khoá">
            <RichTextEditorStatesDemo />
          </Section>
        </>
      }
      api={[{ name: "RichTextEditor", rows: PROPS }]}
      shadcnMap={RICH_TEXT_EDITOR_SHADCN_MAP}
      shadcnDiff={
        <li>
          shadcn không có trình soạn thảo; component này dùng Tiptap với
          Toolbar, Select, Menu, Popover của Healing.
        </li>
      }
      figmaDiff={
        <>
          <li>
            Hai ô chọn phông và cỡ chữ (Inter, 16px) thay bằng một ô kiểu chữ
            (Paragraph, Heading 1 đến 3) để nội dung giữ đúng thang chữ và có
            cấu trúc tiêu đề.
          </li>
          <li>
            Nhãn và gợi ý là FieldLabel, FieldDescription thay cho showLabel,
            showHint.
          </li>
          <li>
            Ô soạn dùng thanh cuộn và góc kéo của trình duyệt thay cho hình vẽ
            tĩnh.
          </li>
        </>
      }
    />
  )
}
