import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ScatterChartDemo } from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/scatter-chart")

const PROPS = [
  LABEL_ROW,
  ["data", "mỗi dòng một điểm (bắt buộc)", ""],
  ["x · y", "khoá của hai số (bắt buộc)", ""],
  [
    "xAxisLabel · yAxisLabel",
    "tên hai trục, cũng là tên số trong tooltip và bảng (bắt buộc)",
    "",
  ],
  ["size · sizeLabel", "khoá và tên của số thứ ba", "· labels.size"],
  ["category · config", "khoá của nhóm · label, color từng nhóm", ""],
  ["name", "khoá tên điểm, làm tiêu đề tooltip", ""],
  ["valueFormatter", "{ x, y, size }: đổi từng số thành chữ", "1,234"],
  [
    "locale · labels",
    "ngôn ngữ của số · đổi chữ có sẵn",
    '"en-US" · tiếng Anh',
  ],
  ["xDomain · yDomain", "khoảng [thấp, cao] của trục", "số tròn quanh dữ liệu"],
  ["showLegend", "hiện chú thích", "bật khi có từ 2 nhóm"],
  ["scrollLegend", "nhiều nhóm: chú thích giữ một hàng, cuộn ngang", "false"],
  ["showXAxis · showYAxis · showGridLines", "hiện trục, đường lưới", "true"],
  ["showAxisLabels · showTooltip", "tên trục · tooltip", "true"],
  ["highlight", "khoá nhóm làm nổi", ""],
  ["yAxisWidth · chartClassName", "bề rộng cột nhãn · lớp của vùng vẽ", "56"],
] as const

const CODE = `import { ScatterChart } from "@/components/ui/scatter-chart"

const products = [
  { name: "Mug", price: 12, sales: 240 },
  { name: "T-shirt", price: 24, sales: 310 },
  { name: "Backpack", price: 58, sales: 420 },
]

<ScatterChart
  label="Price and units sold. Dearer products sell more"
  data={products}
  x="price"
  y="sales"
  name="name"
  xAxisLabel="Price"
  yAxisLabel="Units sold"
/>`

export default function ScatterChartPage() {
  return (
    <ComponentDoc
      slug="scatter-chart"
      status="Stable"
      figmaNodeId="17064-3378"
      description={
        <p>
          Biểu đồ phân tán: hai chỉ số có liên quan nhau không. Thêm size thì
          mỗi điểm thành bong bóng có diện tích theo chỉ số thứ ba.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>Phím mũi tên đi từ trái sang phải theo trục X.</li>
          <li>
            xAxisLabel, yAxisLabel bắt buộc: hai trục đều là số nên không có tên
            thì không đọc được.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="scatter-chart"
          items={chartCompare(
            "scatter-chart",
            "line-chart",
            "heatmap",
            "bar-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="category"
            title="Theo nhóm"
            note="category chia màu, tối đa 3 nhóm để còn phân biệt được khi mù màu."
          >
            <ScatterChartDemo />
          </Section>
          <Section
            level={3}
            id="bubble"
            title="Bong bóng"
            note="size, sizeLabel: diện tích theo giá trị, từ 8 đến 36 px."
          >
            <ScatterChartDemo size="stock" sizeLabel="In stock" />
          </Section>
          <Section
            level={3}
            id="highlight"
            title="Làm nổi một nhóm"
            note="highlight: nhóm khác còn 30%."
          >
            <ScatterChartDemo highlight="pro" />
          </Section>
        </>
      }
      api={[{ name: "ScatterChart", rows: PROPS }]}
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
            showAxisLabels mặc định bật (Figma tắt): hai trục số mà không có tên
            thì không hiểu được.
          </li>
          <li>Điểm là hình tròn thật ở mọi bề rộng, không méo theo khung.</li>
          <ChartStateNote />
        </>
      }
    />
  )
}
