import {
  CategoryBarDemo,
  CategoryBarMarkerDemo,
} from "@/components/ChartBarDemos"
import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/category-bar")

const PROPS = [
  LABEL_ROW,
  ["data", "{ key, value }[] từ trái sang (bắt buộc)", ""],
  ["config", "label, color của từng key (bắt buộc)", ""],
  ["marker", "vạch chỉ một giá trị: value, label", ""],
  [
    "showLabels",
    "số cộng dồn ở ranh giới đoạn; số quá sát nhau thì ẩn",
    "true",
  ],
  ["showLegend", "tên các đoạn dưới thanh", "false"],
  ["showTooltip", "tooltip", "true"],
  ...SERVER_TEXT_ROWS,
] as const

const CODE = `import { CategoryBar } from "@/components/ui/category-bar"

<CategoryBar
  label="Health score 62 of 100, fair"
  data={[
    { key: "low", value: 40 },
    { key: "mid", value: 30 },
    { key: "high", value: 30 },
  ]}
  config={{
    low: { label: "Poor", color: "var(--color-chart-negative)" },
    mid: { label: "Fair", color: "var(--color-chart-3)" },
    high: { label: "Good", color: "var(--color-chart-positive)" },
  }}
  marker={{ value: 62, label: "Your score" }}
/>`

export default function CategoryBarPage() {
  return (
    <ComponentDoc
      slug="category-bar"
      status="Stable"
      figmaNodeId="17055-85"
      description={
        <p>
          Một thanh chia nhiều đoạn: tỉ trọng của vài phần, hoặc thang điểm có
          vạch chỉ giá trị hiện tại.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Đoạn là danh mục thì bật showLegend: tên không chỉ nằm trong
            tooltip.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="category-bar"
          items={[
            ...chartCompare(
              "category-bar",
              "donut-chart",
              "bullet-chart",
              "treemap"
            ),
            ["meter", "một giá trị trong khoảng, thanh tô tới giá trị đó."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="parts"
            title="Tỉ trọng"
            note="showLegend, showLabels={false}: các đoạn là danh mục."
          >
            <CategoryBarDemo />
          </Section>
          <Section
            level={3}
            id="marker"
            title="Thang điểm"
            note="marker chỉ giá trị hiện tại; số ở ranh giới là cận của từng mức."
          >
            <CategoryBarMarkerDemo />
          </Section>
        </>
      }
      api={[{ name: "CategoryBar", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có component này; tên prop theo Tremor, thư viện
            dashboard dùng cùng cách chép mã.
          </li>
          <li>
            Tremor truyền values và colors riêng; ở đây data và config giống
            Donut chart để mỗi đoạn có tên.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Số ở ranh giới tự ẩn khi sát nhau, không đè lên nhau như khi kéo hẹp
            trong Figma.
          </li>
          <li>
            Mục bằng 0 không chiếm chỗ trên thanh, vẫn có trong chú thích và
            bảng số liệu. Tổng bằng 0 thì còn rãnh trống.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
