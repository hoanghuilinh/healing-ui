import {
  BulletChartDemo,
  BulletChartListDemo,
} from "@/components/ChartBarDemos"
import { ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/bullet-chart")

const PROPS = [
  ["label", "tên chỉ số, hiện trên thanh (bắt buộc)", ""],
  ["value", "giá trị hiện tại (bắt buộc)", ""],
  ["target", "vạch mục tiêu", ""],
  ["ranges", "cận trên của từng vùng, từ kém đến tốt, tối đa 3", ""],
  ["max", "cuối thang", "số lớn nhất trong ranges, target, value"],
  ["size", "sm · md", "sm"],
  [
    "showLabel",
    "dòng tên và giá trị phía trên; tắt khi bảng đã có cột riêng",
    "true",
  ],
  ["valueText", "chữ bên phải, nên kèm mục tiêu", "giá trị"],
  ...SERVER_TEXT_ROWS,
] as const

const CODE = `import { BulletChart } from "@/components/ui/bullet-chart"

<BulletChart
  label="Revenue"
  value={68}
  target={85}
  ranges={[50, 80, 100]}
  valueText="$68k of $85k"
/>`

export default function BulletChartPage() {
  return (
    <ComponentDoc
      slug="bullet-chart"
      status="Stable"
      figmaNodeId="17066-92"
      description={
        <p>
          Một chỉ số so với mục tiêu và các vùng đánh giá, gọn trong một hàng.
          Xếp nhiều hàng để so nhiều chỉ số.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            role meter: đọc tên, giá trị và mục tiêu. Đọc theo valueText nên ghi
            đủ đơn vị.
          </li>
          <li>Vạch mục tiêu là hình, không chỉ là màu.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="bullet-chart"
          items={[
            ...chartCompare(
              "bullet-chart",
              "category-bar",
              "delta-bar",
              "activity-gauge",
              "bar-chart"
            ),
            ["meter", "một giá trị trong khoảng, không có mục tiêu."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="size"
            title="Size"
            note="sm cao 12, md cao 20."
          >
            <div className="flex w-full max-w-120 flex-col gap-4xl">
              <BulletChartDemo />
              <BulletChartDemo size="md" />
            </div>
          </Section>
          <Section
            level={3}
            id="list"
            title="Nhiều chỉ số"
            note="Cùng ranges và max thì so được giữa các hàng."
          >
            <BulletChartListDemo />
          </Section>
        </>
      }
      api={[{ name: "BulletChart", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn và Tremor không có. Cách đọc theo thiết kế gốc của Stephen
            Few: thanh là giá trị, vạch là mục tiêu, nền là vùng đánh giá.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Vùng đánh giá là ba bậc xám, không dùng đỏ, vàng, xanh: người đọc
            nhìn vị trí của thanh, không phải màu. Không có vùng nào thì thanh
            nằm trên rãnh trống.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
