import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  EventCalendarAgendaDemo,
  EventCalendarMonthDemo,
  EventCalendarSundayDemo,
} from "@/components/EventCalendarDemos"
import { EVENT_CALENDAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Event calendar" }

const ROOT = [
  [
    "events",
    "CalendarEvent[]: id, title, start, end, color, description, dot, attendees",
    "",
  ],
  [
    "view · defaultView · onViewChange",
    "month · agenda (week, day làm sau)",
    "month",
  ],
  ["views", "các view hiện trong Segmented control", "month, agenda"],
  [
    "date · defaultDate · onDateChange",
    "ngày đang xem: tháng của lưới, ngày bắt đầu agenda, ngày chọn ở mobile",
    "today",
  ],
  [
    "selectedEventId · onEventSelect",
    "sự kiện đang mở chi tiết (aria-pressed, nền đậm)",
    "",
  ],
  ["onAddEvent", "có thì hiện nút Add event", ""],
  ["onSearch", "có thì hiện nút tìm", ""],
  ["today", "ngày coi là hôm nay (demo, test)", "new Date()"],
  ["locale", "định dạng tên tháng, thứ, giờ (Intl)", "en-US"],
  ["weekStartsOn", "1 Thứ hai · 0 Chủ nhật", "1"],
] as const
const EVENT = [
  ["id · title · start", "bắt buộc", ""],
  ["end", "giờ kết thúc ở agenda", ""],
  [
    "color",
    "gray · brand · green · blue · indigo · purple · pink · orange · yellow · teal",
    "gray",
  ],
  ["description", "chữ phụ ở agenda (nơi họp, ghi chú)", ""],
  ["dot", "chấm màu trước tên trong ô tháng", "false"],
  ["attendees", "người tham gia ở agenda desktop (AvatarGroup sm)", ""],
] as const

const CODE = `import { EventCalendar } from "@/components/ui/event-calendar"

<EventCalendar
  events={[
    { id: "1", title: "Team standup", start: new Date(2026, 9, 8, 9), color: "brand" },
  ]}
  onEventSelect={(event) => openDetails(event)}
  onAddEvent={() => openCreate()}
/>`

const COMPOSITION = `EventCalendar
├── header: date icon, tháng, Week N, ButtonGroup (prev, Today, next), SegmentedControl, Add event, tìm
├── month: table 7 cột; ô ngày (nút ngày, tối đa 3 chip, +N more mở Popover)
│   └── mobile: chấm màu, danh sách sự kiện của ngày chọn dưới lưới
└── agenda: nhóm theo ngày (date icon, nhãn), mục sự kiện (giờ, thanh màu, tên, mô tả, người tham gia)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "event-calendar",
    "xem và mở sự kiện theo tháng hoặc danh sách; dữ liệu do app cấp.",
  ],
  ["calendar", "lưới chọn một ngày hoặc khoảng ngày, không có sự kiện."],
  ["date-picker", "ô nhập có Calendar trong popover, để điền ngày vào form."],
]

export default function EventCalendarPage() {
  return (
    <ComponentDoc
      slug="event-calendar"
      status="Aligned"
      figmaNodeId="8022:24550"
      description={
        <p>
          Lịch sự kiện: header với tháng, số tuần, điều hướng và chọn view; lưới
          tháng có chip sự kiện hoặc danh sách agenda nhóm theo ngày. Dưới 1024
          ô tháng chỉ còn chấm màu, chọn ngày thì danh sách sự kiện hiện dưới
          lưới. Component chỉ hiển thị: tạo, sửa sự kiện do app xử lý qua
          onAddEvent, onEventSelect.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Lưới tháng là table có tiêu đề cột (thứ); mỗi ngày là nút có tên đầy
            đủ, aria-current=&quot;date&quot; cho hôm nay, aria-pressed cho ngày
            chọn.
          </li>
          <li>
            Chip và mục agenda là nút, aria-pressed khi đang chọn; tên đọc kèm
            giờ. &quot;+N more&quot; mở Popover liệt kê mọi sự kiện của ngày.
          </li>
          <li>
            Nút prev, next có aria-label; tiêu đề tháng là h2, vùng lịch được
            gắn nhãn bằng tiêu đề đó.
          </li>
        </>
      }
      comparison={<ComparisonList current="event-calendar" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="month"
            title="Month"
            note="Tối đa 3 chip mỗi ô, còn lại gom vào +N more. Thu hẹp dưới 1024 để xem bố cục mobile."
          >
            <EventCalendarMonthDemo />
          </Section>
          <Section
            level={3}
            id="agenda"
            title="Agenda"
            note="30 ngày từ ngày đang xem, chỉ ngày có sự kiện; Today, Tomorrow rồi tên thứ."
          >
            <EventCalendarAgendaDemo />
          </Section>
          <Section
            level={3}
            id="week-start"
            title="Tuần bắt đầu Chủ nhật"
            note="weekStartsOn={0}; views chỉ month thì vẫn hiện Segmented control một mục."
          >
            <EventCalendarSundayDemo />
          </Section>
        </>
      }
      api={[
        { name: "EventCalendar", rows: ROOT },
        { name: "CalendarEvent", rows: EVENT },
      ]}
      shadcnMap={EVENT_CALENDAR_SHADCN_MAP}
      shadcnDiff={
        <li>
          shadcn không có lịch sự kiện; API theo cách đặt tên của Calendar, Date
          picker Healing (value điều khiển, onXChange) và thói quen của
          FullCalendar (events, view).
        </li>
      }
      figmaDiff={
        <>
          <li>
            Đợt này có month và agenda; week-view, day-view của Figma làm sau
            (Segmented control chỉ hiện view có code).
          </li>
          <li>
            Tablet dùng bố cục mobile (Figma chỉ có desktop và mobile); ngưỡng
            1024.
          </li>
          <li>
            Màu chip lấy utility 50, 200, 700 theo color; chọn thì nền 700. Ô
            ngoài tháng làm mờ thay vì đổi nền riêng.
          </li>
        </>
      }
    />
  )
}
