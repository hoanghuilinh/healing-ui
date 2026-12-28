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
  EventCalendarDayDemo,
  EventCalendarWeekDemo,
} from "@/components/EventCalendarDemos"
import { docMetadata } from "@/lib/page-metadata"
import { EVENT_CALENDAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/event-calendar")

const ROOT = [
  [
    "events",
    "CalendarEvent[]: id, title, start, end, color, description, dot, attendees",
    "",
  ],
  [
    "view · defaultView · onViewChange",
    "day · week · month · agenda",
    "month; views không có month thì là view đầu tiên",
  ],
  [
    "views",
    "các view hiện trong Segmented control; chỉ một view thì không có nút chuyển",
    "day, week, month, agenda",
  ],
  [
    "date · defaultDate · onDateChange",
    "ngày đang xem: tháng của lưới, ngày bắt đầu agenda, ngày chọn ở mobile; truyền sẵn thì sự kiện có ngay trong HTML từ máy chủ",
    "hôm nay",
  ],
  [
    "selectedEventId · onEventSelect",
    "sự kiện đang mở chi tiết (aria-pressed, nền đậm)",
    "",
  ],
  ["onAddEvent", "có thì hiện nút Add event", ""],
  ["onSearch", "có thì hiện nút tìm", ""],
  [
    "today",
    "ngày coi là hôm nay (demo, test)",
    "ngày trên máy người xem, qua nửa đêm thì đổi",
  ],
  [
    "locale",
    "tên tháng, thứ, giờ, chữ số (Intl); tháng luôn là dương lịch",
    "theo LabelsProvider, rồi en-US",
  ],
  [
    "now",
    "giờ của vạch giờ hiện tại ở week, day (demo, test)",
    "giờ máy, tự cập nhật",
  ],
  ["scrollToHour", "giờ cuộn tới khi mở week, day", "8"],
  ["aside", "cột phải day view desktop, dưới lịch nhỏ (chi tiết sự kiện)", ""],
  ["weekStartsOn", "0 Chủ nhật · 1 Thứ hai · … · 6 Thứ bảy", "1"],
  [
    "className",
    "lịch lấp đầy khung cha nên khung cha cần có chiều cao; thêm print:h-auto cho khung cha để in đủ 24 giờ của ngày, tuần",
    "",
  ],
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
  ["allDay", "cả ngày: hàng All day của week, day; không hiện giờ", "false"],
  ["attendees", "người tham gia ở agenda desktop (AvatarGroup sm)", ""],
] as const

const CODE = `import { EventCalendar } from "@/components/ui/event-calendar"

<EventCalendar
  events={[
    {
      id: "1",
      title: "Team standup",
      start: new Date(2026, 9, 8, 9),
      color: "brand",
    },
  ]}
  onEventSelect={(event) => console.log("Mở", event.title)}
  onAddEvent={() => console.log("Tạo lịch mới")}
/>`

const COMPOSITION = `EventCalendar
├── header: date icon, tháng, Week N, ButtonGroup (prev, Today, next), SegmentedControl, Add event, tìm
├── week, day: hàng tiêu đề ngày, hàng All day, lưới giờ cuộn (96 mỗi giờ), vạch giờ hiện tại
│   └── day desktop: cột phải (lịch nhỏ, aside); day mobile: dải 7 ngày
├── month: table 7 cột; ô ngày (nút ngày, tối đa 3 chip, +N more mở Popover)
│   └── mobile: chấm màu, danh sách sự kiện của ngày chọn dưới lưới
└── agenda: nhóm theo ngày (date icon, nhãn), mục sự kiện (giờ, thanh màu, tên, mô tả, người tham gia)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "event-calendar",
    "xem và mở sự kiện theo ngày, tuần, tháng hoặc danh sách; dữ liệu do app cấp.",
  ],
  ["calendar", "lưới chọn một ngày hoặc khoảng ngày, không có sự kiện."],
  ["date-picker", "ô nhập có Calendar trong popover, để điền ngày vào form."],
]

export default function EventCalendarPage() {
  return (
    <ComponentDoc
      slug="event-calendar"
      status="Stable"
      figmaNodeId="8022:24550"
      description={
        <p>
          Lịch sự kiện: header với tháng, số tuần, điều hướng và chọn view; bốn
          view day, week (lưới giờ), month (chip sự kiện) và agenda (danh sách
          nhóm theo ngày). Bố cục mobile (week còn 3 ngày, ô tháng chỉ còn chấm
          màu) dùng khi màn dưới 1024 hoặc khung lịch hẹp hơn 640. Component chỉ
          hiển thị: tạo, sửa sự kiện do app xử lý qua onAddEvent, onEventSelect.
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
          <li>
            Lưới giờ week, day là vùng cuộn có nhãn Time grid, nhận Tab để cuộn
            bằng phím. Sự kiện là nút đọc tên, giờ, ngày; vạch giờ hiện tại là
            trang trí (aria-hidden). Dải 7 ngày của day mobile là nút
            aria-pressed.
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
            note="Tối đa 3 chip mỗi ô, còn lại gom vào +N more. Thu hẹp màn dưới 1024 để xem bố cục mobile."
          >
            <EventCalendarMonthDemo />
          </Section>
          <Section
            level={3}
            id="week"
            title="Week"
            note="Lưới giờ 96 mỗi giờ, hàng All day, vạch giờ hiện tại; sự kiện trùng giờ chia cột. Bố cục mobile hiện 3 ngày từ ngày đang xem."
          >
            <EventCalendarWeekDemo />
          </Section>
          <Section
            level={3}
            id="day"
            title="Day"
            note="Desktop có cột phải: lịch nhỏ và aside (chi tiết sự kiện do app dựng). Mobile có dải 7 ngày để đổi ngày."
          >
            <EventCalendarDayDemo />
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
            note="weekStartsOn={0}. views chỉ có month nên thanh công cụ không có nút chuyển view."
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
            Sự kiện trùng giờ chia cột trong ngày (Figma không vẽ trường hợp
            này). Sự kiện ngắn hơn 30 phút vẫn cao bằng ô 30 phút; dưới 45 phút
            chỉ hiện tên. Chi tiết sự kiện ở day view là slot aside do app dựng
            (Figma .Calendar event details).
          </li>
          <li>
            Tablet dùng bố cục mobile (Figma chỉ có desktop và mobile): màn dưới
            1024. Lịch đặt trong cột hẹp hơn 640 trên màn rộng cũng vậy.
          </li>
          <li>
            Tên sự kiện dài xuống dòng tới khi hết chiều cao ô (Figma vẽ một
            dòng). Ô hẹp quá thì ẩn dòng giờ, nhãn giờ ở cột trái ẩn khi vạch
            giờ hiện tại nằm sát nó.
          </li>
          <li>
            Chỉ có một view thì ẩn Segmented control: một nút chuyển không
            chuyển đi đâu (Figma vẽ đủ các view).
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
