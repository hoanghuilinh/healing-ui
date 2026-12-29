import {
  CalendarEventsDemo,
  CalendarMultipleDemo,
  CalendarPricesDemo,
  CalendarRangeDemo,
  CalendarSingleDemo,
  CalendarSmallDemo,
  CalendarWeekNumbersDemo,
} from "@/components/CalendarDemos"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CALENDAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/calendar")

const PROPS = [
  [
    "mode",
    "single (một ngày) · multiple (nhiều ngày rời) · range (khoảng ngày)",
    "single",
  ],
  [
    "selected, onSelect",
    "ngày đã chọn: Date hoặc null (single), Date[] xếp theo ngày (multiple), { from, to } (range)",
    "",
  ],
  [
    "max",
    "multiple: số ngày chọn được nhiều nhất; đủ rồi thì các ngày khác khoá tới khi bỏ bớt một ngày",
    "không giới hạn",
  ],
  [
    "month, defaultMonth, onMonthChange",
    "tháng đang hiện (điều khiển hoặc không); truyền sẵn thì số ngày có ngay trong HTML từ máy chủ",
    "tháng của ngày chọn, hoặc hôm nay",
  ],
  [
    "numberOfMonths",
    "số tháng đứng cạnh nhau, không đủ chỗ thì xếp dọc; danh sách cuộn thì thêm header static và className flex-col",
    "1",
  ],
  [
    "size",
    'md: ô 40, rộng 280 · sm: ô 32, rộng 224; khung hẹp hơn thì ô co lại. Cỡ khác: className="[--cell-size:3.5rem]"',
    "md",
  ],
  [
    "disabled",
    "hàm (date) => boolean: ngày không chọn được; true: khoá cả lịch",
    "",
  ],
  ["hasEvent", "hàm (date) => boolean: ngày có chấm sự kiện", ""],
  [
    "dayContent",
    "hàm (date) => nội dung riêng dưới số ngày: giá phòng, số chỗ còn lại. Ô cao hơn (48, sm 40) và bo góc thay vì tròn. Viết ngắn, dài hơn ô thì cắt bằng dấu ba chấm",
    "",
  ],
  [
    "showWeekNumber",
    "thêm cột số tuần. Tuần bắt đầu Thứ hai đánh số theo ISO 8601; bắt đầu ngày khác thì tuần có ngày 1/1 là tuần 1 (Mỹ, Ai Cập)",
    "false",
  ],
  [
    "name",
    'tên khi gửi form: "2026-10-08"; nhiều ngày cách nhau dấu phẩy; khoảng "2026-10-08/2026-10-12"',
    "",
  ],
  [
    "required",
    "trong Field: chưa chọn, hoặc khoảng mới có ngày đầu, thì báo lỗi",
    "false",
  ],
  [
    "ref, onBlur",
    "ref: khung của lịch, ref.focus() đưa con trỏ vào ngày đang chọn hoặc hôm nay; onBlur: báo khi rời cả lịch",
    "",
  ],
  [
    "header",
    "interactive: nút tháng và ô chọn tháng, năm · static: chỉ tên tháng",
    "interactive",
  ],
  [
    "onPeriodClick",
    'hàm (period: "month" | "year"): bấm tháng hoặc năm trên đầu lịch thì mở bộ chọn của bạn (Wheel picker trên điện thoại) thay danh sách có sẵn',
    "",
  ],
  [
    "weekStartsOn",
    "ngày đầu tuần, số như Date.getDay(): 0 Chủ nhật · 1 Thứ hai · 6 Thứ bảy (Ai Cập, Iran)",
    "1",
  ],
  [
    "locale",
    'chuỗi Intl cho tên tháng, thứ, chữ số, thứ tự năm tháng, tên đọc của ô; tháng luôn là dương lịch. "ar-EG-u-nu-latn": tiếng Ả Rập với chữ số 0 đến 9',
    "theo LabelsProvider, rồi en-US",
  ],
  [
    "today",
    "ngày coi là hôm nay (demo, test)",
    "ngày trên máy người xem, qua nửa đêm thì đổi",
  ],
  [
    "fromYear, toYear",
    "khoảng năm xem và chọn được; tới hai đầu thì nút Previous month, Next month khoá",
    "hôm nay -100, +10",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export function DueDate() {
  const [date, setDate] = React.useState<Date | undefined>()

  return <Calendar selected={date} onSelect={setDate} />
}`

const COMPOSITION = `Calendar (mode, size, numberOfMonths)
└── mỗi tháng
    ├── đầu lịch: Previous month · [Month ▾] [Year ▾] · Next month
    └── lưới ngày (role=grid): hàng thứ (columnheader) · 6 tuần (gridcell > nút ngày)`

const COMPARE: readonly ComparisonItem[] = [
  [
    "calendar",
    "lưới chọn ngày luôn hiện trên trang hoặc trong một khung đã mở (panel, menu). Chọn nhiều ngày rời trong khung nổi: đặt Calendar vào Popover.",
  ],
  [
    "date-picker",
    "ô bấm mở lịch nổi (Popover, Dialog, Sheet) rồi đóng lại sau khi chọn.",
  ],
  [
    "event-calendar",
    "lịch sự kiện cả trang (tháng, tuần, ngày), không dùng để chọn ngày trong form.",
  ],
]

export default function CalendarPage() {
  return (
    <ComponentDoc
      slug="calendar"
      status="Stable"
      figmaNodeId="19019:23156"
      description={
        <p>
          Lưới chọn ngày theo tháng: một ngày, nhiều ngày rời hoặc một khoảng
          ngày; một, hai hay nhiều tháng. Đầu lịch có nút tháng trước, tháng sau
          và ô chọn tháng, năm. Đây là phần lõi của Date picker; tự dựng, không
          thêm thư viện lịch.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Lưới là bảng role=&quot;grid&quot;, tên là tên tháng (vùng ẩn
            aria-live=&quot;polite&quot; đọc khi đổi tháng); hàng thứ là
            columnheader có abbr đầy đủ (Monday).
          </li>
          <li>
            Chỉ một ô nhận Tab (ngày chọn, hôm nay hoặc ngày 1). Mũi tên đổi
            ngày, Home End về đầu, cuối tuần, PageUp PageDown đổi tháng, Shift
            cộng thêm đổi năm; đi qua tháng khác thì lịch tự chuyển tháng.
          </li>
          <li>
            Mỗi nút ngày có tên đầy đủ (Thursday, October 8, 2026); ngày chọn và
            ngày trong khoảng đọc thêm selected, ô có aria-selected; hôm nay có
            aria-current=&quot;date&quot;, ngày khoá có aria-disabled.
          </li>
          <li>
            Nội dung của dayContent đọc sau tên ngày (Thursday, October 8, 2026,
            850k). Số tuần là tên hàng, đọc là Week 41, không nhận focus.
          </li>
          <li>
            Chọn nhiều ngày hoặc khoảng ngày thì lưới có aria-multiselectable.
            Nút tháng khoá ở đầu, cuối khoảng năm vẫn giữ focus, bàn phím không
            bị đẩy về đầu trang.
          </li>
          <li>
            Ngày chọn có nền brand, hôm nay có viền brand: không chỉ khác màu
            chữ. Ngày ngoài tháng chỉ để nhìn (aria-hidden).
          </li>
        </>
      }
      comparison={<ComparisonList current="calendar" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="single"
            title="Một ngày"
            note="Ngày mẫu như Figma: tháng 10/2026, chọn 8, hôm nay 30."
          >
            <CalendarSingleDemo />
          </Section>
          <Section
            level={3}
            id="multiple"
            title="Nhiều ngày"
            note="mode multiple: bấm lại ngày đang chọn để bỏ. max 5: đủ 5 ngày thì các ngày khác khoá."
          >
            <CalendarMultipleDemo />
          </Section>
          <Section
            level={3}
            id="range"
            title="Khoảng ngày, hai tháng"
            note="mode range, numberOfMonths 2: dải bg-secondary nối hai đầu khoảng; lịch trái không có nút tới, lịch phải không có nút lùi. Điện thoại: hai tháng xếp dọc."
          >
            <CalendarRangeDemo />
          </Section>
          <Section
            level={3}
            id="small"
            title="Cỡ sm, ngày khoá"
            note="size sm (ô 32); thứ bảy, chủ nhật và ngày đã qua không chọn được."
          >
            <CalendarSmallDemo />
          </Section>
          <Section
            level={3}
            id="day-content"
            title="Nội dung trong ô ngày"
            note="dayContent: giá từng đêm dưới số ngày; đêm hết phòng thì khoá và ghi Hết. Viết gọn (850k, 1,2tr) để vừa ô trên điện thoại."
          >
            <CalendarPricesDemo />
          </Section>
          <Section
            level={3}
            id="week-numbers"
            title="Số tuần"
            note="showWeekNumber: tuần 41 của năm 2026 là từ 5 đến 11 tháng 10."
          >
            <CalendarWeekNumbersDemo />
          </Section>
          <Section
            level={3}
            id="events"
            title="Ngày có sự kiện, header tĩnh"
            note="hasEvent: chấm dưới số, trình đọc màn hình nghe thêm has events. header static: chỉ tên tháng, dùng khi nơi khác điều khiển tháng."
          >
            <CalendarEventsDemo />
          </Section>
        </>
      }
      api={[{ name: "Calendar", rows: PROPS }]}
      shadcnMap={CALENDAR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn dựng trên react-day-picker; Healing tự dựng theo APG (không
            thêm thư viện), API giữ gần giống: mode, selected, onSelect,
            numberOfMonths.
          </li>
          <li>
            disabled là hàm thay matcher; tuần mặc định bắt đầu Thứ hai như
            Figma; đầu lịch luôn có ô chọn tháng, năm.
          </li>
          <li>
            mode multiple, đủ max: khoá các ngày còn lại (react-day-picker bỏ
            hết ngày đã chọn, chỉ giữ ngày vừa bấm).
          </li>
          <li>
            Thêm giá, số chỗ vào ô ngày bằng dayContent, không phải viết lại cả
            nút ngày (components DayButton): trạng thái, phím và tên đọc giữ
            nguyên.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Figma desktop mở lưới tháng, năm (.Date picker period grid) từ Month
            year selector; code mở listbox (Select) như dòng A11y của Figma,
            hoặc bộ chọn của bạn qua onPeriodClick.
          </li>
          <li>
            Figma chưa vẽ chọn nhiều ngày rời: code dùng hình ngày chọn của
            single cho từng ngày.
          </li>
          <li>
            showActiveDot (chấm sự kiện, bật tay từng ô) là hasEvent: hàm trả
            lời theo từng ngày.
          </li>
          <li>
            weekNumbers là showWeekNumber; dayContent là hàm trả nội dung theo
            từng ngày, Figma sửa chữ content ở từng ô.
          </li>
        </>
      }
    />
  )
}
