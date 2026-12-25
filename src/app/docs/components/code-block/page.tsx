import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CODE_BLOCK_SHADCN_MAP } from "@/lib/shadcn-map"
import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"

export const metadata: Metadata = { title: "Code block" }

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

const INSTALL = [
  { value: "pnpm", label: "pnpm", code: "pnpm dlx shadcn@latest add @healing/code-block" },
  { value: "npm", label: "npm", code: "npx shadcn@latest add @healing/code-block" },
  { value: "yarn", label: "yarn", code: "yarn dlx shadcn@latest add @healing/code-block" },
  { value: "bun", label: "bun", code: "bunx --bun shadcn@latest add @healing/code-block" },
] as const

const PROPS = [
  ["code", "mã hiển thị (chuỗi, bắt buộc)", ""],
  ["language", "js, jsx, ts, tsx, json được tô màu; khác chữ trơn", ""],
  ["variant", "horizontal (số dòng bên trái) · vertical (khung nền nhạt bọc thẻ mã)", "horizontal"],
  ["showLineNumbers", "cột số dòng, aria-hidden", "true ở horizontal"],
  ["collapsible, collapsedHeight", "che mờ phần dưới và nút Show more; cao khi thu gọn (px)", "false, 320"],
  ["copyButton", "nút chép ở góc", "true"],
  ["actions", "nút thêm cạnh nút chép (Icon button 2xs tertiary)", ""],
  ["expandLabel, collapseLabel", "chữ nút mở rộng, thu gọn", "\"Show more\", \"Show less\""],
  ["size", "md · sm (chữ 12, đệm 12, bo 8, không số dòng): kết quả lệnh, lỗi đặt trong Trace, Tool", "md"],
  ["wrap", "xuống dòng thay vì cuộn ngang: nhật ký, thông báo lỗi", "false"],
  ["maxHeight", "cao tối đa (px), dài hơn thì cuộn trong khung", ""],
  ["tone", "default · error (chữ text-error-primary)", "default"],
  ["bare", "bỏ khung ngoài khi đã có khung chứa (CodeBlockTabs dùng)", "false"],
] as const

const PROPS_TABS = [
  ["items", "[{ value, label, code, language }]: mỗi tab một đoạn mã", ""],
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

const COMPOSITION = `CodeBlock (div; variant, collapsible)
├── số dòng (aria-hidden)
├── pre (tabIndex 0) > code
├── actions + CodeBlockCopyButton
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
          từng tệp) bằng CodeBlockTabs. Mã dài thu gọn được, che mờ phần dưới và nút Show more.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mã nằm trong pre và code; pre có tabIndex 0 để cuộn ngang bằng phím khi mã dài.</li>
          <li>Số dòng aria-hidden: trình đọc màn hình chỉ đọc mã.</li>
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
          <li>Thêm variant vertical theo Figma; Xem thêm (collapsible) và CodeBlockTabs có sẵn, shadcn để người dùng tự ghép từ Button, Tabs.</li>
          <li>Chưa có như shadcn: đầu khung ghi tên tệp, dòng thêm và bớt (diff), dòng tô nổi, số dòng bắt đầu khác 1.</li>
          <li>Nút chép và actions nằm nổi ở góc trên phải (Figma), mã chạy hết bề rộng.</li>
        </>
      }
      shadcnMap={CODE_BLOCK_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Tên Code snippet thành Code block (shadcn, Atlassian cùng gọi Code block).</li>
          <li>Nút phóng to (arrows-expand) không làm sẵn: thêm qua actions khi cần; Show more đã mở hết mã.</li>
        </>
      }
    />
  )
}
