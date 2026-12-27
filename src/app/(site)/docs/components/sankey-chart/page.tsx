import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { SankeyChartDemo } from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/sankey-chart")

const PROPS = [
  LABEL_ROW,
  [
    "nodes",
    "mỗi nút: id, label, color; tối đa khoảng 15 nút, 3 đến 4 cột (bắt buộc)",
    "",
  ],
  ["links", "mỗi dải: source, target, value; không có vòng lặp (bắt buộc)", ""],
  ...SERVER_TEXT_ROWS,
  ["sortOrder", "descending (nút lớn nằm trên) · none", "descending"],
  ["showLabels · showValues", "tên · số cạnh nút", "true"],
  ["showTooltip", "tooltip", "true"],
] as const

const CODE = `import { SankeyChart } from "@/components/ui/sankey-chart"

<SankeyChart
  label="From source to sign up. Most sign ups come from search"
  nodes={[
    { id: "search", label: "Search" },
    { id: "ads", label: "Ads" },
    { id: "signup", label: "Signed up", color: "var(--color-chart-positive)" },
    { id: "left", label: "Left", color: "var(--color-chart-neutral)" },
  ]}
  links={[
    { source: "search", target: "signup", value: 240 },
    { source: "search", target: "left", value: 160 },
    { source: "ads", target: "signup", value: 80 },
    { source: "ads", target: "left", value: 190 },
  ]}
/>`

export default function SankeyChartPage() {
  return (
    <ComponentDoc
      slug="sankey-chart"
      status="Stable"
      figmaNodeId="17074-2873"
      description={
        <p>
          Dòng chảy giữa nhiều bước: người dùng, tiền hay hàng từ đâu tới đâu.
          Dải càng dày thì lượng càng lớn.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Phím mũi tên đi qua từng nút rồi các dải đi ra từ nút đó, đọc nguồn,
            đích, lượng và tỉ lệ.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="sankey-chart"
          items={chartCompare("sankey-chart", "funnel-chart", "bar-chart")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Cơ bản"
            note="Trỏ vào nút hoặc dải thì phần không liên quan mờ đi. Kết quả tốt dùng chart-positive, còn lại chart-neutral."
          >
            <SankeyChartDemo />
          </Section>
          <Section
            level={3}
            id="order"
            title="Giữ thứ tự"
            note="sortOrder none: nút theo đúng thứ tự trong nodes, khi thứ tự có nghĩa."
          >
            <SankeyChartDemo sortOrder="none" showValues={false} />
          </Section>
        </>
      }
      api={[{ name: "SankeyChart", rows: PROPS }]}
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
            Số cột và vị trí nút tính từ links; nút lớn tự xếp lên trên, muốn
            giữ thứ tự của nodes thì đặt sortOrder là none.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
