import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  GanttChartCollapsedDemo,
  GanttChartDemo,
} from "@/components/GanttChartDemos"
import { docMetadata } from "@/lib/page-metadata"
import { GANTT_CHART_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/gantt-chart")

const ROOT = [
  [
    "tasks",
    "GanttTask[]: id, name, start, end (tính cả ngày), type, color, assignee, children",
    "",
  ],
  [
    "start",
    "ngày đầu trục, làm tròn về đầu tuần",
    "tuần của việc sớm nhất, chưa có việc nào thì tuần này",
  ],
  ["weeks", "số tuần hiện", "đủ tới việc muộn nhất"],
  [
    "expanded · defaultExpanded · onExpandedChange",
    "id các nhóm đang mở",
    "mở hết",
  ],
  ["label", "tiêu đề cột tên", '"Tasks"'],
  [
    "today",
    "ngày của đường hôm nay",
    "ngày trên máy người xem, qua nửa đêm thì đổi",
  ],
  [
    "locale · weekStartsOn",
    "như Event calendar",
    "theo LabelsProvider, rồi en-US · 1",
  ],
] as const

const TASK = [
  [
    "type",
    '"task" | "milestone"; nhóm (có children) là thanh summary',
    '"task"',
  ],
  [
    "color",
    "gray, brand, green, blue, indigo, purple, pink, orange, yellow, teal",
    '"gray"',
  ],
  ["assignee", "người phụ trách (Avatar xs); ẩn dưới 1024", ""],
] as const

const CODE = `import { GanttChart } from "@/components/ui/gantt-chart"

<GanttChart
  tasks={[
    {
      id: "research",
      name: "Research",
      children: [
        {
          id: "interviews",
          name: "User interviews",
          start: new Date(2026, 7, 31),
          end: new Date(2026, 8, 11),
          color: "indigo",
        },
      ],
    },
  ]}
/>`

const COMPOSITION = `GanttChart (role=table, cuộn ngang khi hẹp)
├── hàng tiêu đề: label + cột tuần
└── mỗi việc một hàng
    ├── rowheader: nhóm (nút thu gọn, aria-expanded) hoặc việc (tên, assignee)
    └── cell: lưới tuần + thanh (summary, task hoặc milestone)
đường hôm nay (today)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "gantt-chart",
    "kế hoạch nhiều việc chồng thời gian theo tuần, nhóm việc, mốc phát hành.",
  ],
  ["resource-schedule", "lịch người hoặc phòng theo giờ, ngày."],
  ["timeline", "chuỗi mốc một tuyến, không có trục thời gian đều."],
]

export default function GanttChartPage() {
  return (
    <ComponentDoc
      slug="gantt-chart"
      status="Stable"
      figmaNodeId="19085:3999"
      description={
        <p>
          Biểu đồ Gantt: mỗi hàng một việc, cột là tuần, thanh kéo từ ngày bắt
          đầu tới ngày kết thúc. Nhóm việc thu gọn được và có thanh summary; mốc
          là hình thoi; đường dọc báo hôm nay. Dưới 1024 cột tên thu còn 118, ẩn
          người phụ trách và bảng cuộn ngang.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Bảng có role=table: columnheader là tuần, rowheader là tên việc. Mỗi
            thanh đọc tên và khoảng ngày (chữ ẩn), không dựa vào màu.
          </li>
          <li>
            Nhóm là nút có aria-expanded; thu gọn thì các hàng việc con bị bỏ
            khỏi bảng.
          </li>
          <li>
            Đường hôm nay là trang trí; bảng có aria-describedby tới chữ ẩn
            &quot;Today, Sep 30&quot;.
          </li>
          <li>
            Bảng rộng hơn khung thì cuộn ngang bằng ← →: focus ở nút của nhóm,
            hoặc ở chính khung khi bảng không có nhóm nào.
          </li>
        </>
      }
      comparison={<ComparisonList current="gantt-chart" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="default"
            title="Mặc định"
            note="8 tuần từ Aug 31 như Figma; hôm nay Sep 30."
          >
            <GanttChartDemo />
          </Section>
          <Section
            level={3}
            id="controlled"
            title="Điều khiển nhóm mở"
            note="expanded và onExpandedChange; chỉ Design đang mở."
          >
            <GanttChartCollapsedDemo />
          </Section>
        </>
      }
      api={[
        { name: "GanttChart", rows: ROOT },
        { name: "GanttTask", rows: TASK },
      ]}
      shadcnMap={GANTT_CHART_SHADCN_MAP}
      shadcnDiff={
        <li>shadcn không có component này; API theo Event calendar.</li>
      }
      figmaDiff={
        <>
          <li>
            Dùng role=table và nút nhóm aria-expanded thay vì treegrid có phím
            mũi tên; đủ cho biểu đồ chỉ đọc.
          </li>
          <li>Thanh summary của nhóm tự tính từ việc con (Figma kéo tay).</li>
        </>
      }
    />
  )
}
