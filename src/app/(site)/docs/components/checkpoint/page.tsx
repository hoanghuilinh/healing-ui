import { CheckpointDemo } from "@/components/ai-elements/checkpoint"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/checkpoint")

const COMPOSITION = `Marker variant="separator"
├── MarkerIcon
├── MarkerContent ("Checkpoint")
└── Button size="xs" ("Restore", sau đó "Undo")`

const COMPARE: readonly ComparisonItem[] = [
  ["marker", "nhãn ngăn trong hội thoại, không có thao tác."],
  ["timeline", "lịch sử sự kiện theo thời gian."],
]

const ROWS = [
  ["Marker", 'dòng ngăn, variant="separator"', ""],
  ["Button", 'size="xs", hierarchy="tertiary"', ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="checkpoint"
      status="Stable"
      parts={["marker", "button", "assistant-message"]}
      description={
        <p>
          Mốc trong hội thoại để quay lại: khôi phục thì bỏ các lượt sau mốc, có
          nút hoàn tác.
        </p>
      }
      usage={demoSource("checkpoint")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nút giữ nguyên chỗ và giữ focus khi đổi từ Restore sang Undo.</li>
          <li>
            Nhãn mốc là role status nên trình đọc màn hình đọc &quot;Restored to
            this checkpoint&quot;.
          </li>
          <li>
            Nếu khôi phục cũng ghi đè tệp trên máy, hỏi trước bằng Alert dialog.
          </li>
        </>
      }
      comparison={<ComparisonList current="checkpoint" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <CheckpointDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          Checkpoint của AI SDK Elements: CheckpointTrigger là Button,
          CheckpointIcon là MarkerIcon.
        </li>
      }
    />
  )
}
