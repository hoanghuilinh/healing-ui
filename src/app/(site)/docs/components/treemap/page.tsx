import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import {
  TreemapDemo,
  TreemapSequentialDemo,
} from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/treemap")

const PROPS = [
  LABEL_ROW,
  ["data", "mỗi mục: name, value, color (bắt buộc)", ""],
  ...SERVER_TEXT_ROWS,
  ["colorScale", "categorical · sequential", "categorical"],
  ["aspect", "rộng trên cao dùng để chia ô cho gần vuông", "5 / 3"],
  ["showTooltip", "tooltip", "true"],
] as const

const CODE = `import { Treemap } from "@/components/ui/treemap"

<Treemap
  label="Budget by team. Engineering and marketing take more than half"
  data={[
    { name: "Engineering", value: 32 },
    { name: "Marketing", value: 21 },
    { name: "Sales", value: 15 },
    { name: "Other", value: 3, color: "var(--color-chart-neutral)" },
  ]}
  valueFormatter={(value) => \`\${value}%\`}
/>`

export default function TreemapPage() {
  return (
    <ComponentDoc
      slug="treemap"
      status="Stable"
      figmaNodeId="17072-2906"
      description={
        <p>
          Tỉ trọng của nhiều mục trong một tổng: diện tích ô theo giá trị. Dùng
          khi Donut chart có quá 7 phần.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Ô quá nhỏ thì ẩn chữ; tên và số vẫn có ở tooltip, phím mũi tên và
            bảng.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="treemap"
          items={chartCompare(
            "treemap",
            "donut-chart",
            "category-bar",
            "bar-list"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="categorical"
            title="Mỗi mục một màu"
            note="colorScale mặc định: nền ô nhạt 24% để chữ luôn đọc rõ."
          >
            <TreemapDemo />
          </Section>
          <Section
            level={3}
            id="sequential"
            title="Một màu theo độ lớn"
            note="colorScale sequential: khi các mục cùng loại, ví dụ dung lượng từng thư mục."
          >
            <TreemapSequentialDemo />
          </Section>
        </>
      }
      api={[{ name: "Treemap", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có biểu đồ này. Tên prop giống các biểu đồ khác trong
            Healing UI: label, data, valueFormatter, showLegend, showTooltip.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Diện tích tính đúng theo giá trị (thuật toán squarified); trong
            Figma là hình minh hoạ.
          </li>
          <li>
            Một cấp. Nhóm lồng nhau thì tách mỗi nhóm một biểu đồ, hoặc bấm vào
            mục để mở trang con.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
