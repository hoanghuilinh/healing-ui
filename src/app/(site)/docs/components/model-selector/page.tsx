import { ModelSelectorDemo } from "@/components/ai-elements/model-selector"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/model-selector")

const COMPOSITION = `PromptInputTools
└── Menu
    ├── MenuTrigger · Button (tên mô hình đang chọn)
    └── MenuContent
        └── MenuRadioGroup · MenuRadioItem (tên, mô tả)`

const COMPARE: readonly ComparisonItem[] = [
  ["select", "chọn một giá trị trong form."],
  ["combobox", "danh sách dài, cần tìm."],
]

const ROWS = [
  ["MenuRadioGroup", "value, onValueChange", ""],
  [
    "MenuRadioItem",
    "description: hợp với việc gì; closeOnClick để chọn xong là đóng",
    "",
  ],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="model-selector"
      status="Stable"
      parts={["menu", "prompt-input", "button"]}
      description={
        <p>
          Chọn mô hình ngay trong ô nhập: menu một lựa chọn, mỗi mục nói hợp với
          việc gì.
        </p>
      }
      usage={demoSource("model-selector")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Tên đọc của nút gồm việc và giá trị: &quot;Model: Healing
            Medium&quot;.
          </li>
          <li>
            Mục là menuitemradio có aria-checked; mũi tên để đi, gõ chữ để nhảy,
            Enter để chọn.
          </li>
          <li>Trên 10 mô hình thì dùng Combobox để tìm bằng chữ.</li>
        </>
      }
      comparison={<ComparisonList current="model-selector" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <ModelSelectorDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          AI SDK Elements dùng Command trong Dialog; shadcn dùng Dropdown menu
          như ở đây.
        </li>
      }
    />
  )
}
