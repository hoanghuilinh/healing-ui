import { BarListSelectDemo } from "@/components/BarListSelectDemo"
import { BarListDemo, BarListLinkDemo } from "@/components/ChartBarDemos"
import { ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/bar-list")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "{ name, value, key, icon, href, target, highlighted }[], tối đa khoảng 10 hàng (bắt buộc)",
    "",
  ],
  ["sortOrder", "descending · ascending · none", "descending"],
  ["header", 'tiêu đề hai cột, ví dụ ["Source", "Visits"]', ""],
  ["onValueChange", "(item) => void: hàng thành nút, bỏ qua ở mục có href", ""],
  ...SERVER_TEXT_ROWS,
] as const

const CODE = `import { BarList } from "@/components/ui/bar-list"

<BarList
  label="Visits by source"
  header={["Source", "Visits"]}
  data={[
    { name: "Search", value: 4520, href: "/sources/search" },
    { name: "Direct", value: 2712, href: "/sources/direct" },
    { name: "Newsletter", value: 1356, href: "/sources/newsletter" },
  ]}
/>`

export default function BarListPage() {
  return (
    <ComponentDoc
      slug="bar-list"
      status="Stable"
      figmaNodeId="17056-315"
      description={
        <p>
          Danh sách xếp hạng: mỗi hàng một thanh nền so với hàng lớn nhất. Hợp
          với tên dài và khi cần bấm vào từng hàng.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            Là danh sách thật (ul, li): trình đọc màn hình đọc tên rồi số của
            từng hàng.
          </li>
          <li>
            Cả hàng bấm được nhưng chỉ có một link hoặc một nút trong hàng nên
            Tab không dừng hai lần.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="bar-list"
          items={chartCompare(
            "bar-list",
            "bar-chart",
            "category-bar",
            "tracker"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Cơ bản"
            note="Tự xếp từ lớn đến nhỏ. sortOrder none giữ thứ tự của data."
          >
            <BarListDemo />
          </Section>
          <Section
            level={3}
            id="link"
            title="Icon và link"
            note="href: tên là link thật, bấm được cả hàng. highlighted làm đậm hàng dẫn đầu."
          >
            <BarListLinkDemo />
          </Section>
          <Section
            level={3}
            id="select"
            title="Bấm để lọc"
            note="onValueChange: hàng thành nút, nhận mục vừa bấm."
          >
            <BarListSelectDemo />
          </Section>
        </>
      }
      api={[{ name: "BarList", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có component này; tên prop theo Tremor, thư viện
            dashboard dùng cùng cách chép mã.
          </li>
          <li>
            showAnimation của Tremor không có: thanh đứng yên khi tải lại dữ
            liệu nên dễ so hơn.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Thanh rộng theo tỉ lệ thật; hàng nhỏ nhất vẫn thấy được thanh.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
