import { TrackerDemo, TrackerDeployDemo } from "@/components/ChartBarDemos"
import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/tracker")

const PROPS = [
  LABEL_ROW,
  ["data", "{ label, status, text }[] từ cũ đến mới (bắt buộc)", ""],
  [
    "status",
    "success · warning · error · neutral (không có số liệu)",
    "neutral",
  ],
  [
    "statusLabels",
    "chữ của từng trạng thái, khi khác bộ chữ chung",
    "Operational, Degraded, Outage, No data",
  ],
  ["showTooltip", "tooltip", "true"],
  ["hoverEffect", "ô đang trỏ mờ 50%", "true"],
  [
    "labels",
    "đổi chữ có sẵn; bộ tiếng Việt, tiếng Nhật ở gói chart-labels",
    "tiếng Anh",
  ],
] as const

const CODE = `import { Tracker } from "@/components/ui/tracker"

<Tracker
  label="API uptime, last 3 days: 99.8%"
  data={[
    { label: "Aug 20", status: "success" },
    { label: "Aug 21", status: "error", text: "Outage, 6 minutes" },
    { label: "Aug 22", status: "success" },
  ]}
/>`

export default function TrackerPage() {
  return (
    <ComponentDoc
      slug="tracker"
      status="Stable"
      figmaNodeId="17056-893"
      description={
        <p>
          Dải ô trạng thái theo thời gian: uptime từng ngày, kết quả từng lần
          chạy, chuỗi ngày hoàn thành thói quen.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Trạng thái đọc bằng chữ (statusLabels, text), không chỉ bằng màu.
            Nên ghi tỉ lệ uptime bằng chữ ngay cạnh.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="tracker"
          items={[
            ...chartCompare("tracker", "heatmap", "spark-chart"),
            ["timeline", "các sự kiện có nội dung, theo thứ tự thời gian."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="uptime"
            title="Uptime"
            note="Khung hẹp chỉ hiện các mốc mới nhất: dưới 360 px 30 ô, dưới 540 px 60 ô."
          >
            <TrackerDemo />
          </Section>
          <Section
            level={3}
            id="runs"
            title="Từng lần chạy"
            note="statusLabels đổi chữ trạng thái cho hợp ngữ cảnh."
          >
            <TrackerDeployDemo />
          </Section>
        </>
      }
      api={[{ name: "Tracker", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có component này; tên prop theo Tremor, thư viện
            dashboard dùng cùng cách chép mã.
          </li>
          <li>
            Tremor đặt color cho từng ô; ở đây là status theo nghĩa, màu lấy từ
            token.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Bề rộng ô co theo khung và giữ tối thiểu, bớt số ô thay vì làm ô quá
            mảnh.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
