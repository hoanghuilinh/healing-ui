import FileContentIcon from "@healing-icons/react/outline/file-content"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CODE_BLOCK_SHADCN_MAP } from "@/lib/shadcn-map"
import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"

export const metadata = docMetadata("/docs/components/code-block")

const SAMPLE = `// Tokens màu
import { colors } from "@/lib/tokens"

export const brand = {
  primary: colors.blue[600],
  label: "Healing UI",
  radius: 12,
}`

const LONG = Array.from(
  { length: 24 },
  (_, i) => `export const step${i + 1} = { id: ${i + 1}, label: "Bước ${i + 1}" }`
).join("\n")

const DIFF = `const response = await fetch("/api/contact")
const response = await fetch("/api/contact", {
  method: "POST",
  body: new FormData(form),
})

if (!response.ok) throw new Error("Request failed")`

const EXCERPT = `  const [open, setOpen] = useState(false)
  useShortcut("mod+k", () => setOpen(true))

  return <CommandMenu open={open} onOpenChange={setOpen} />`

const INSTALL = [
  { value: "pnpm", label: "pnpm", code: "pnpm dlx shadcn@latest add @healing/code-block" },
  { value: "npm", label: "npm", code: "npx shadcn@latest add @healing/code-block" },
  { value: "yarn", label: "yarn", code: "yarn dlx shadcn@latest add @healing/code-block" },
  { value: "bun", label: "bun", code: "bunx --bun shadcn@latest add @healing/code-block" },
] as const

const PROPS = [
  ["code", "mã hiển thị (chuỗi, bắt buộc)", ""],
  ["title", "tên tệp ở đầu khung (chữ, thêm icon được); nút chép và actions nằm cùng hàng", ""],
  ["language", "js, jsx, ts, tsx, json được tô màu; khác chữ trơn", ""],
  ["variant", "horizontal (số dòng bên trái) · vertical (khung nền nhạt bọc thẻ mã)", "horizontal"],
  ["showLineNumbers", "cột số dòng", "true ở horizontal"],
  ["startLine", "số của dòng đầu tiên: đoạn trích từ giữa tệp", "1"],
  ["addedLines, removedLines", "số của các dòng thêm vào (dấu +), bỏ đi (dấu −); nút chép không lấy dòng bỏ đi", ""],
  ["highlightedLines", "số của các dòng cần chú ý. Mọi số dòng đếm như cột số dòng, từ startLine", ""],
  ["collapsible, collapsedHeight", "mã cao hơn khung thu gọn thì che mờ phần dưới, có nút Show more; cao khi thu gọn (px)", "false, 320"],
  ["copyButton", "nút chép ở góc, hoặc ở đầu khung khi có title", "true"],
  ["actions", "nút thêm cạnh nút chép (Icon button 2xs tertiary)", ""],
  ["expandLabel, collapseLabel", "chữ nút mở rộng, thu gọn", "\"Show more\", \"Show less\""],
  ["size", "md · sm (chữ 12, đệm 12, bo 8, không số dòng): kết quả lệnh, lỗi đặt trong Trace, Tool", "md"],
  ["wrap", "xuống dòng thay vì cuộn ngang: nhật ký, thông báo lỗi", "false"],
  ["maxHeight", "cao tối đa (px), dài hơn thì cuộn trong khung", ""],
  ["tone", "default · error (chữ text-error-primary)", "default"],
  ["bare", "bỏ khung ngoài khi đã có khung chứa (CodeBlockTabs dùng)", "false"],
] as const

const PROPS_TABS = [
  ["items", "[{ value, label, code, language }]: mỗi tab một đoạn mã; thêm được showLineNumbers, startLine, addedLines, removedLines, highlightedLines", ""],
  ["defaultValue", "tab mở đầu", "tab đầu"],
  ["value, onValueChange", "điều khiển tab từ ngoài: nhiều khối mã trên trang cùng đổi theo trình quản lý gói đã chọn", ""],
  ["aria-label", "tên dải tab", "\"Language\""],
  ["collapsible, collapsedHeight", "như CodeBlock", ""],
  ["expandLabel, collapseLabel", "như CodeBlock", ""],
] as const

const CODE = `import { CodeBlock } from "@/components/ui/code-block"

const code = \`export const brand = {
  label: "Healing UI",
  radius: 12,
}\`

<CodeBlock code={code} language="tsx" />`

const COMPOSITION = `CodeBlock (div; variant, collapsible; có title thì là figure)
├── title, actions + CodeBlockCopyButton (đầu khung; không có title thì nút nổi ở góc)
├── pre (tabIndex 0) > code
│   └── mỗi dòng: số, dấu (chỉ để nhìn) và mã (ins, del, mark khi là dòng thêm, bớt, nổi bật)
└── nút Show more (aria-expanded)

CodeBlockTabs (Base UI Tabs; items)
├── tablist + CodeBlockCopyButton (mã của tab đang chọn)
└── tabpanel > CodeBlock`

const COMPARE: readonly ComparisonItem[] = [
  ["code-block", "đoạn mã nhiều dòng có nút chép: hướng dẫn cài, ví dụ API."],
  ["kbd", "phím tắt trong câu (⌘ K)."],
  ["input-group", "một dòng chép được (khoá API, link mời) có nút chép trong ô."],
]

export default function CodeBlockPage() {
  return (
    <ComponentDoc
      slug="code-block"
      status="Stable"
      figmaNodeId="1234-243"
      description={
        <p>
          Khối mã nguồn có nút chép. Hai kiểu: horizontal có cột số dòng, vertical có khung nền nhạt; thêm tab (npm, pnpm,
          từng tệp) bằng CodeBlockTabs. Đầu khung ghi được tên tệp; dòng thêm, bớt, nổi bật chỉ cần truyền số dòng. Mã dài
          thu gọn được, che mờ phần dưới và nút Show more.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mã nằm trong pre và code; pre có tabIndex 0 để cuộn ngang bằng phím khi mã dài.</li>
          <li>Số dòng chỉ để nhìn: trình đọc màn hình chỉ đọc mã, bôi đen rồi chép cũng ra đúng mã.</li>
          <li>Dòng thêm, bớt, nổi bật là thẻ ins, del, mark và có tên đọc trước (&quot;Added&quot;, &quot;Removed&quot;, &quot;Highlighted&quot;). Dòng thêm, bớt có dấu +, −, dòng nổi bật có vạch ở mép, nên không chỉ phân biệt bằng màu.</li>
          <li>Có title thì khung là một figure mang tên đó. Không có title mà cần tên thì truyền aria-label.</li>
          <li>Nút chép tên &quot;Copy code&quot;, bấm xong đổi tên &quot;Copied&quot; và báo qua role status.</li>
          <li>Tab là tablist của Base UI: mũi tên trái phải đổi tab, phím Tab đi thẳng vào vùng mã; nút chép ở đầu khung chép mã của tab đang chọn.</li>
          <li>Nút Show more có aria-expanded và aria-controls trỏ tới khối mã.</li>
        </>
      }
      comparison={<ComparisonList current="code-block" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="horizontal" title="Horizontal" note="Mặc định: cột số dòng nền bg-secondary bên trái, bo 12, viền border-secondary.">
            <CodeBlock code={SAMPLE} language="ts" />
          </Section>

          <Section level={3} id="vertical" title="Vertical" note="Khung bo 20 nền bg-secondary-alt, thẻ mã bên trong bo 12 nền bg-primary-alt; không có số dòng.">
            <CodeBlock code={SAMPLE} language="ts" variant="vertical" />
          </Section>

          <Section level={3} id="tabs" title="Có tab" note="CodeBlockTabs (vertical-with-tabs): tab chữ Text sm Semibold, tab đang chọn text-primary.">
            <CodeBlockTabs items={INSTALL} aria-label="Lệnh cài Code block" />
          </Section>

          <Section level={3} id="title" title="Tiêu đề" note="title: tên tệp ở đầu khung, thêm icon được. Nút chép và actions nằm cùng hàng, không đè lên mã.">
            <CodeBlock
              title={
                <>
                  <FileContentIcon />
                  src/lib/brand.ts
                </>
              }
              code={SAMPLE}
              language="ts"
            />
          </Section>

          <Section level={3} id="diff" title="Dòng thêm, dòng bớt" note="removedLines, addedLines: truyền số dòng. Nút chép lấy mã sau khi sửa, không kèm dòng đã bớt.">
            <CodeBlock title="contact-form.ts" code={DIFF} language="ts" removedLines={[1]} addedLines={[2, 3, 4, 5]} />
          </Section>

          <Section level={3} id="highlight" title="Dòng nổi bật, số dòng đầu" note="highlightedLines: dòng đang nói tới. startLine: đoạn trích từ giữa tệp, số dòng truyền vào cũng đếm từ đó.">
            <CodeBlock code={EXCERPT} language="tsx" startLine={12} highlightedLines={[13]} />
          </Section>

          <Section level={3} id="collapsible" title="Thu gọn" note="collapsible: cao 320 px, che mờ chữ 160 px cuối, nút Show more (Button sm secondary) nằm đè lên phần che mờ, cách đáy 32.">
            <CodeBlock code={LONG} language="ts" variant="vertical" collapsible />
          </Section>

          <Section level={3} id="plain" title="Chữ trơn" note="Ngôn ngữ ngoài họ JavaScript (bash, css) không tô màu; tắt số dòng bằng showLineNumbers={false}.">
            <CodeBlock code={"pnpm install\npnpm dev"} language="bash" showLineNumbers={false} />
          </Section>
        </>
      }
      api={[
        { name: "CodeBlock", rows: PROPS },
        { name: "CodeBlockTabs", rows: PROPS_TABS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn ghép từ phần con và tô màu bằng Shiki (gọi useHighlightedCode hoặc highlightCode); Healing nhận prop code, tô nhẹ sẵn cho js, ts, tsx, json, không thêm thư viện.</li>
          <li>Nút chép có sẵn (copyButton); shadcn đặt CodeBlockCopyButton vào CodeBlockActions.</li>
          <li>Tên tệp, dòng thêm, bớt, nổi bật, số dòng đầu là prop (title, addedLines, removedLines, highlightedLines, startLine); shadcn ghép CodeBlockHeader và một CodeBlockLine cho mỗi dòng.</li>
          <li>Nút chép bỏ các dòng đã bớt, nên mã chép ra chạy được ngay; shadcn chép đúng chuỗi truyền vào value.</li>
          <li>Thêm variant vertical theo Figma; Xem thêm (collapsible) và CodeBlockTabs có sẵn, shadcn để người dùng tự ghép từ Button, Tabs.</li>
          <li>Nút chép và actions nằm nổi ở góc trên phải (Figma), mã chạy hết bề rộng.</li>
        </>
      }
      shadcnMap={CODE_BLOCK_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Tên Code snippet thành Code block (shadcn, Atlassian cùng gọi Code block).</li>
          <li>Nút phóng to (arrows-expand) không làm sẵn: thêm qua actions khi cần; Show more đã mở hết mã.</li>
          <li>type horizontal-with-title, vertical-with-title không là giá trị riêng: truyền title là khung có đầu. mark của từng .Code block line là addedLines, removedLines, highlightedLines (danh sách số dòng).</li>
        </>
      }
    />
  )
}
