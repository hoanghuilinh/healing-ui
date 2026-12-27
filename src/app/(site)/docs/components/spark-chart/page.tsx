import { SparkChartDemo } from "@/components/ChartDemos"
import { ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { SparkTable } from "@/components/charts/spark-table"
import { chartCompare } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/spark-chart")

const PROPS = [
  ["data", "number[], từ cũ đến mới (bắt buộc)", ""],
  ["type", "area · line · bar", "area"],
  ["trend", "positive · negative · neutral · default (màu chuỗi)", "default"],
  ["size", "sm 80 × 32 · md 112 × 48; cỡ khác đổi bằng className", "sm"],
  [
    "domain",
    "khoảng [thấp, cao]; đặt giống nhau khi so nhiều hàng",
    "theo data",
  ],
  ["showCurrent", "tô đậm cột cuối (type bar)", "false"],
  ["label", "tên đọc; bỏ trống thì hình là trang trí", ""],
] as const

const CODE = `import { SparkChart } from "@/components/ui/spark-chart"

<SparkChart data={[38, 41, 40, 46, 49, 52, 58]} trend="positive" />`

export default function SparkChartPage() {
  return (
    <ComponentDoc
      slug="spark-chart"
      status="Stable"
      figmaNodeId="17053-2788"
      description={
        <p>
          Biểu đồ nhỏ không trục, luôn đặt cạnh con số: trong ô bảng, thẻ số
          liệu, danh sách. Vẽ bằng SVG nên không cần Recharts.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            Không có label thì hình là trang trí (aria-hidden): số liệu và mức
            thay đổi phải nằm ở chữ bên cạnh.
          </li>
          <li>Có label thì hình thành role img, đọc đúng câu đó.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="spark-chart"
          items={[
            ...chartCompare(
              "spark-chart",
              "line-chart",
              "delta-bar",
              "tracker"
            ),
            ["metric", "một con số lớn đứng riêng, có thể kèm Spark chart."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="type"
            title="Type, trend, size"
            note="Cột: area, line, bar. Hàng: trend positive, negative, neutral, rồi size md. trend chỉ dùng khi màu mang nghĩa tốt, xấu."
          >
            <SparkChartDemo />
          </Section>
          <Section
            level={3}
            id="table"
            title="Trong bảng"
            note="domain giống nhau ở mọi hàng thì mới so được độ lớn giữa các hàng."
          >
            <SparkTable />
          </Section>
        </>
      }
      api={[{ name: "SparkChart", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có biểu đồ nhỏ; phần Charts của shadcn dùng Recharts
            cho mọi cỡ. Spark chart vẽ bằng SVG để bảng nhiều hàng không nặng.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Màu theo nghĩa là prop trend, không đổi theo dữ liệu: component
            không biết tăng là tốt hay xấu.
          </li>
          <li>Mới có một giá trị thì hiện một chấm ở giữa.</li>
          <ChartStateNote />
        </>
      }
    />
  )
}
