import { DeltaBarCostDemo, DeltaBarDemo } from "@/components/ChartBarDemos"
import { ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/delta-bar")

const PROPS = [
  ["value", "chênh lệch có dấu (bắt buộc)", ""],
  ["max", "giá trị ứng với hết nửa thanh", "100"],
  ["isIncreasePositive", "false khi giảm là tốt", "true"],
  ["label", "tên đọc; bỏ trống thì thanh là trang trí", ""],
] as const

const CODE = `import { DeltaBar } from "@/components/ui/delta-bar"

<div className="flex items-center gap-xl">
  <DeltaBar value={-27} max={50} />
  <span>−27%</span>
</div>`

export default function DeltaBarPage() {
  return (
    <ComponentDoc
      slug="delta-bar"
      status="Stable"
      figmaNodeId="17066-125"
      description={
        <p>
          Thanh nhỏ cho mức tăng giảm quanh mốc 0: dương sang phải, âm sang
          trái. Đặt cạnh con số có dấu trong bảng hoặc thẻ.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            Không có label thì thanh là trang trí: con số có dấu phải nằm ngay
            bên cạnh.
          </li>
          <li>Hướng của thanh cho biết tăng hay giảm, màu chỉ nhắc lại.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="delta-bar"
          items={[
            ...chartCompare(
              "delta-bar",
              "bullet-chart",
              "spark-chart",
              "bar-list"
            ),
            ["metric", "một con số lớn kèm mức thay đổi bằng chữ."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Trong danh sách"
            note="max giống nhau ở mọi hàng thì mới so được độ dài."
          >
            <DeltaBarDemo />
          </Section>
          <Section
            level={3}
            id="cost"
            title="Khi giảm là tốt"
            note="isIncreasePositive={false}: thời gian chờ giảm thì xanh, chi phí tăng thì đỏ."
          >
            <DeltaBarCostDemo />
          </Section>
        </>
      }
      api={[{ name: "DeltaBar", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có component này; tên prop theo Tremor, thư viện
            dashboard dùng cùng cách chép mã.
          </li>
          <li>Tremor không có max: thanh luôn tính theo 100%.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Vượt max thì thanh dừng ở mép, con số bên cạnh vẫn đúng.</li>
          <ChartStateNote />
        </>
      }
    />
  )
}
