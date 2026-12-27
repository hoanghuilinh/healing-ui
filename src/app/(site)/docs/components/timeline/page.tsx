import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import BoxAlertIcon from "@healing-icons/react/outline/box-alert"
import PenWritingIcon from "@healing-icons/react/outline/pen-writing"
import TruckIcon from "@healing-icons/react/outline/truck"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TIMELINE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Timeline, TimelineItem, TimelineMarker } from "@/registry/healing/ui/timeline"

export const metadata = docMetadata("/docs/components/timeline")

const TIMELINE_PROPS = [
  ["orientation", "vertical · horizontal", "vertical"],
  ["size", "sm · md: điểm đánh dấu 24, 32; chữ Text sm, Text md", "sm"],
] as const

const ITEM_PROPS = [
  ["title", "tiêu đề mốc (bắt buộc)", ""],
  ["time, dateTime", "thời gian hiển thị; dateTime cho thẻ time", ""],
  ["description", "mô tả dưới tiêu đề", ""],
  ["status", "default · complete · current · incomplete", "default"],
  ["marker", "thay điểm đánh dấu mặc định, ví dụ TimelineMarker type icon", "theo status"],
  ["badge", "Badge cạnh tiêu đề, thường ở mốc current", ""],
  ["start, duration", "cột giờ bên trái kiểu lịch trình (chỉ vertical)", ""],
  ["children", "nội dung kèm dưới mô tả", ""],
] as const

const MARKER_PROPS = [
  ["type", "dot · current · incomplete · icon · avatar", "dot"],
  ["color", "gray · brand · success · warning · error", "gray"],
  ["children", "icon (type icon) hoặc Avatar (type avatar)", ""],
] as const

const CODE = `import { Timeline, TimelineItem } from "@/components/ui/timeline"

<Timeline>
  <TimelineItem
    status="complete"
    title="Đã đặt hàng"
    time="09:12"
    dateTime="2026-12-17T09:12"
  />
  <TimelineItem
    status="current"
    title="Đang giao"
    time="14:30"
    description="Shipper đang trên đường"
  />
  <TimelineItem status="incomplete" title="Đã nhận hàng" />
</Timeline>`

const COMPOSITION = `Timeline (ol)
└── TimelineItem (li; aria-current="step" ở mốc current)
    ├── cột giờ start, duration (tuỳ chọn)
    ├── rail (aria-hidden): TimelineMarker + đường nối (mốc cuối tự tắt)
    └── nội dung: title · badge · time │ description │ children`

const COMPARE: readonly ComparisonItem[] = [
  ["timeline", "chuỗi sự kiện đã xảy ra, lịch trình trong ngày, mốc kế hoạch."],
  ["steps", "các bước của quy trình người dùng đang làm (wizard)."],
  ["list", "danh sách không có thứ tự thời gian."],
]

export default function TimelinePage() {
  return (
    <ComponentDoc
      slug="timeline"
      status="Stable"
      figmaNodeId="17018-2422"
      description={
        <p>
          Dòng thời gian các sự kiện theo thứ tự: lịch sử đơn hàng, nhật ký thay đổi, lịch trình, lộ trình mốc. Mỗi mốc có
          điểm đánh dấu, đường nối, tiêu đề, thời gian và mô tả.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>ol (thứ tự có nghĩa), mỗi mốc là li; thời gian dùng thẻ time có dateTime.</li>
          <li>Điểm đánh dấu và đường nối là trang trí (aria-hidden).</li>
          <li>Trạng thái có chữ: mốc current có aria-current=&quot;step&quot;; chữ ẩn &quot;completed&quot;, &quot;current&quot;, &quot;upcoming&quot; khi không có badge.</li>
        </>
      }
      comparison={<ComparisonList current="timeline" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="status" title="Trạng thái" note="Figma status: complete (chấm brand, nối fg-brand-primary), current (vòng 14 viền 2 fg-brand-primary có chấm, giờ text-brand-secondary, badge), incomplete (vòng rỗng fg-quaternary). Nối mặc định border-secondary.">
            <Timeline className="max-w-100">
              <TimelineItem status="complete" title="Đã đặt hàng" time="09:12" dateTime="2026-12-17T09:12" description="Đơn số 10482, 3 sản phẩm" />
              <TimelineItem status="complete" title="Đã thanh toán" time="09:14" dateTime="2026-12-17T09:14" description="Thẻ đuôi 4421" />
              <TimelineItem status="current" title="Đang giao" time="14:30" dateTime="2026-12-17T14:30" description="Shipper đang trên đường tới bạn" badge={<Badge size="sm" color="brand">Hiện tại</Badge>} />
              <TimelineItem status="incomplete" title="Đã nhận hàng" description="Dự kiến trước 18:00" />
            </Timeline>
          </Section>

          <Section level={3} id="size" title="Size md" note="Điểm đánh dấu 32 (chấm 10), tiêu đề Text md Semibold, thời gian Text sm, mô tả Text md.">
            <Timeline size="md" className="max-w-100">
              <TimelineItem title="Phát hành bản 2.4" time="12/12" dateTime="2026-12-12" description="Thêm xuất báo cáo PDF" />
              <TimelineItem title="Sửa lỗi đăng nhập" time="10/12" dateTime="2026-12-10" description="Phiên hết hạn sớm trên Safari" />
              <TimelineItem title="Phát hành bản 2.3" time="02/12" dateTime="2026-12-02" />
            </Timeline>
          </Section>

          <Section level={3} id="marker" title="Điểm đánh dấu" note="TimelineMarker type icon (nền nhạt theo color, icon 14 hoặc 16) cho loại sự kiện; type avatar cho người thực hiện.">
            <Timeline className="max-w-100">
              <TimelineItem marker={<TimelineMarker type="icon" color="brand"><PenWritingIcon /></TimelineMarker>} title="Tạo đơn" time="09:12" />
              <TimelineItem marker={<TimelineMarker type="icon" color="success"><CreditCardIcon /></TimelineMarker>} title="Thanh toán thành công" time="09:14" />
              <TimelineItem marker={<TimelineMarker type="icon" color="warning"><BoxAlertIcon /></TimelineMarker>} title="Đóng gói chậm" time="11:40" description="Kho thiếu một mã hàng" />
              <TimelineItem
                marker={<TimelineMarker type="avatar"><Avatar size="xs"><AvatarFallback>HL</AvatarFallback></Avatar></TimelineMarker>}
                title="Hoàng Linh duyệt đơn"
                time="12:05"
              >
                <p className="rounded-lg border border-secondary p-lg text-sm text-secondary">Đã gọi xác nhận địa chỉ với khách.</p>
              </TimelineItem>
            </Timeline>
          </Section>

          <Section level={3} id="schedule" title="Lịch trình" note="start, duration (Figma showTimeColumn): cột giờ bên trái, chỉ vertical.">
            <Timeline className="max-w-120">
              <TimelineItem start="09:00" duration="45 phút" title="Họp đầu ngày" description="Phòng Sen, tầng 3" />
              <TimelineItem status="current" start="10:00" duration="1 giờ" title="Duyệt thiết kế" badge={<Badge size="sm" color="brand">Hiện tại</Badge>} />
              <TimelineItem status="incomplete" start="13:30" duration="30 phút" title="Gọi khách hàng" />
            </Timeline>
          </Section>

          <Section level={3} id="horizontal" title="Ngang" note="orientation horizontal: mỗi mốc rộng 220, nối ngang; tràn thì cuộn ngang.">
            <Timeline orientation="horizontal">
              <TimelineItem status="complete" marker={<TimelineMarker type="icon" color="brand"><CircleCheckIcon /></TimelineMarker>} title="Đặt hàng" time="17/12" />
              <TimelineItem status="current" marker={<TimelineMarker type="icon" color="brand"><TruckIcon /></TimelineMarker>} title="Đang giao" time="18/12" />
              <TimelineItem status="incomplete" title="Nhận hàng" time="19/12" />
            </Timeline>
          </Section>
        </>
      }
      api={[
        { name: "Timeline", rows: TIMELINE_PROPS },
        { name: "TimelineItem", rows: ITEM_PROPS },
        { name: "TimelineMarker", rows: MARKER_PROPS },
      ]}
      shadcnMap={TIMELINE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Timeline. API theo Ant Timeline (items có status), tên phần con theo Healing.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Mốc cuối tự tắt đường nối (Figma tắt tay showConnector).</li>
          <li>Bật tắt showDescription, showBadge, showContent, showTimeColumn là prop có nội dung.</li>
          <li>Activity feed là Blocks dựng từ Timeline, không thành component.</li>
        </>
      }
    />
  )
}
