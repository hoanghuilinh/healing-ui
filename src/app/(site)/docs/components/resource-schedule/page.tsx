import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  ResourceScheduleDaysDemo,
  ResourceScheduleDemo,
} from "@/components/ResourceScheduleDemos"
import { docMetadata } from "@/lib/page-metadata"
import { RESOURCE_SCHEDULE_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/resource-schedule")

const ROOT = [
  [
    "resources",
    "ScheduleResource[]: id, name, shortName, description, avatar",
    "",
  ],
  [
    "events",
    "ScheduleEvent[]: id, resourceId, title, start, end, color, description",
    "",
  ],
  ["scale", '"hours" | "days"', '"hours"'],
  ["date", "ngày đang xem (hours) hoặc một ngày trong tuần (days)", ""],
  ["startHour · endHour", "khoảng giờ của scale hours", "9 · 17"],
  ["resourceLabel", "tiêu đề cột tài nguyên", ""],
  ["selectedEventId · onEventSelect", "sự kiện đang chọn (aria-pressed)", ""],
  ["now", "giờ của vạch dọc hiện tại", "giờ máy"],
  [
    "today · locale · weekStartsOn",
    "như Event calendar",
    "ngày trên máy người xem · theo LabelsProvider, rồi en-US · 1",
  ],
] as const

const CODE = `import { ResourceSchedule } from "@/components/ui/resource-schedule"

<ResourceSchedule
  date={new Date(2026, 9, 8)}
  resourceLabel="Team & rooms"
  resources={[
    { id: "ava", name: "Ava Wright", description: "Product designer" },
  ]}
  events={[
    {
      id: "1",
      resourceId: "ava",
      title: "Wireframe review",
      start: new Date(2026, 9, 8, 9),
      end: new Date(2026, 9, 8, 10, 30),
    },
  ]}
/>`

const COMPOSITION = `ResourceSchedule (role=table, cuộn ngang khi hẹp)
├── hàng tiêu đề: resourceLabel + cột giờ hoặc ngày (columnheader)
└── mỗi tài nguyên một hàng
    ├── rowheader: avatar, tên, mô tả (dính trái)
    └── cell: vạch cột + nút sự kiện đặt theo thời gian
vạch dọc giờ hiện tại (now)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "resource-schedule",
    "nhiều người hoặc phòng trên cùng trục thời gian; tìm chỗ trống, tránh trùng.",
  ],
  [
    "event-calendar",
    "lịch của một người hoặc một lịch chung theo ngày, tuần, tháng.",
  ],
  ["day-planner", "một ngày dạng thẻ, đọc chi tiết từng sự kiện."],
]

export default function ResourceSchedulePage() {
  return (
    <ComponentDoc
      slug="resource-schedule"
      status="Stable"
      figmaNodeId="19062:2215"
      description={
        <p>
          Lịch theo tài nguyên: mỗi hàng là một người hoặc một phòng, cột là giờ
          trong ngày (hours) hoặc ngày trong tuần (days), sự kiện đặt theo thời
          gian bắt đầu và kết thúc. Dùng để phân ca, đặt phòng, xem ai đang
          rảnh. Dưới 1024 cột tên thu còn 64 (tên ngắn) và bảng cuộn ngang.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Bảng có role=table: columnheader giờ hoặc ngày (cột hôm nay
            aria-current=&quot;date&quot;), rowheader tên tài nguyên. Hàng không
            có sự kiện đọc &quot;no events&quot;.
          </li>
          <li>
            Mỗi sự kiện là nút (aria-pressed khi đang chọn), đọc tiêu đề, tên
            tài nguyên và giờ; Tab đi lần lượt theo hàng.
          </li>
          <li>Vạch giờ hiện tại là trang trí (aria-hidden).</li>
          <li>
            Lịch rộng hơn khung thì cuộn ngang bằng ← →: focus ở một sự kiện,
            hoặc ở chính khung khi lịch đang trống.
          </li>
        </>
      }
      comparison={
        <ComparisonList current="resource-schedule" items={COMPARE} />
      }
      examples={
        <>
          <Section
            level={3}
            id="hours"
            title="Theo giờ"
            note="9 AM tới 5 PM; vạch dọc ở 1:20 PM; bấm sự kiện để chọn."
          >
            <ResourceScheduleDemo />
          </Section>
          <Section
            level={3}
            id="days"
            title="Theo ngày"
            note="Tuần chứa date; cột hôm nay tô nền, sự kiện nhiều ngày kéo dài qua các cột."
          >
            <ResourceScheduleDaysDemo />
          </Section>
        </>
      }
      api={[{ name: "ResourceSchedule", rows: ROOT }]}
      shadcnMap={RESOURCE_SCHEDULE_SHADCN_MAP}
      shadcnDiff={
        <li>shadcn không có component này; API theo Event calendar.</li>
      }
      figmaDiff={
        <>
          <li>
            Dùng role=table (Tab giữa sự kiện) thay vì grid có phím mũi tên giữa
            ô; đủ cho lịch chỉ đọc và chọn.
          </li>
          <li>
            Mobile cuộn ngang, cột tên dính trái (Figma vẽ khung 361 cắt cột).
          </li>
        </>
      }
    />
  )
}
