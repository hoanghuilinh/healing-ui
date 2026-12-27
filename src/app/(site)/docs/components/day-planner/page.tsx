import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  DayPlannerCloseEventsDemo,
  DayPlannerDemo,
} from "@/components/DayPlannerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { DAY_PLANNER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/day-planner")

const ROOT = [
  [
    "events",
    "PlannerEvent[]: id, title, start, end, color, description, note, attendees",
    "",
  ],
  [
    "date · defaultDate · onDateChange",
    "ngày đang xem; truyền sẵn thì thẻ sự kiện có ngay trong HTML từ máy chủ",
    "hôm nay",
  ],
  [
    "eventActions",
    "(event) => nút góc phải thẻ, thường Icon button mở Menu",
    "",
  ],
  ["title", "tiêu đề trên dải tuần", "tháng, năm"],
  ["startHour · endHour", "giờ đầu, cuối của trục; nới theo sự kiện", "9 · 18"],
  ["now", "giờ hiện tại để tô nhãn giờ", "giờ máy"],
  [
    "today · locale · weekStartsOn",
    "như Event calendar",
    "ngày trên máy người xem · theo LabelsProvider, rồi en-US · 1",
  ],
] as const

const CODE = `import { DayPlanner } from "@/components/ui/day-planner"

<DayPlanner
  events={[
    {
      id: "1",
      title: "Product demo",
      start: new Date(2026, 9, 8, 13),
      end: new Date(2026, 9, 8, 15, 30),
      description: "In progress",
    },
  ]}
/>`

const COMPOSITION = `DayPlanner
├── tiêu đề (title)
├── dải 7 ngày (nút ngày, chấm có sự kiện)
└── trục giờ (64 mỗi giờ) + danh sách thẻ (ol)
    └── thẻ: thanh màu, tiêu đề, mô tả, eventActions, người tham dự, giờ, ghi chú`

const COMPARE: readonly ComparisonItem[] = [
  [
    "day-planner",
    "một ngày dạng thẻ, đọc nhanh người tham dự, ghi chú; khung bên hoặc mobile.",
  ],
  [
    "event-calendar",
    "lưới nhiều ngày (tuần, tháng) hoặc agenda; xem tổng quát lịch.",
  ],
  ["timeline", "chuỗi mốc theo thứ tự, không theo trục giờ."],
]

export default function DayPlannerPage() {
  return (
    <ComponentDoc
      slug="day-planner"
      status="Stable"
      figmaNodeId="19064:3355"
      description={
        <p>
          Kế hoạch trong ngày dạng thẻ: dải tuần (chấm báo ngày có sự kiện),
          trục giờ 64 mỗi giờ và thẻ sự kiện đặt theo giờ bắt đầu. Dùng ở khung
          bên hoặc mobile khi cần đọc nhanh người tham dự, ghi chú; cần lưới
          nhiều ngày thì dùng Event calendar.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Dải tuần là nhóm nút (aria-pressed ngày đang xem,
            aria-current=&quot;date&quot; hôm nay, chữ ẩn &quot;has
            events&quot;).
          </li>
          <li>
            Thẻ nằm trong danh sách có thứ tự theo giờ; tiêu đề thẻ là h3, giờ
            đọc thành chữ. Giờ hiện tại có chữ ẩn &quot;Current time&quot;; trục
            giờ là trang trí.
          </li>
          <li>
            eventActions phải có tên riêng cho từng thẻ (ví dụ &quot;More
            options for Product demo&quot;).
          </li>
        </>
      }
      comparison={<ComparisonList current="day-planner" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="default"
            title="Mặc định"
            note="Khung 448 như Figma desktop; giờ 1 PM tô vì now là 1:20 PM."
          >
            <DayPlannerDemo />
          </Section>
          <Section
            level={3}
            id="close-events"
            title="Sự kiện gần giờ nhau"
            note="Thẻ sau tự đẩy xuống cách thẻ trước 8; thẻ hẹp dưới 320 đưa giờ xuống dòng."
          >
            <DayPlannerCloseEventsDemo />
          </Section>
        </>
      }
      api={[{ name: "DayPlanner", rows: ROOT }]}
      shadcnMap={DAY_PLANNER_SHADCN_MAP}
      shadcnDiff={
        <li>shadcn không có component này; API theo Event calendar.</li>
      }
      figmaDiff={
        <>
          <li>
            Thẻ gần giờ nhau tự đẩy xuống để không chồng (Figma chỉ vẽ sự kiện
            cách xa).
          </li>
          <li>
            Tiêu đề mặc định là chữ; nút chọn tháng (Month year selector button)
            truyền qua title.
          </li>
        </>
      }
    />
  )
}
