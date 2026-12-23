# Event calendar: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Event calendar 8022:24550 (type month-view, week-view, day-view, agenda-view; breakpoint desktop, mobile). shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| type month-view | `view="month"` | Ô 183×157 ở 1280, tối đa 3 chip, `+N more` mở Popover |
| type agenda-view | `view="agenda"` | 30 ngày từ ngày đang xem, chỉ ngày có sự kiện |
| type week-view | `view="week"` | Lưới giờ 96 mỗi giờ (ô 30 phút 48), cột giờ 72, tiêu đề cột 40, hàng All day; mobile 3 ngày |
| type day-view | `view="day"` | Desktop cột phải 328 (lịch nhỏ, slot `aside`); mobile dải 7 ngày |
| .Calendar time marker | vạch giờ (`now`) | Desktop chữ giờ ở cột giờ; mobile chỉ ở cột hôm nay |
| showAllDay | `allDay` của sự kiện | Hàng All day chỉ hiện khi có sự kiện cả ngày |
| breakpoint desktop, mobile | Tự theo bề ngang | Dưới 1024 dùng bố cục mobile (chấm màu, danh sách ngày chọn) |
| .Calendar header | header | Date icon (desktop), tháng, badge Week N, ButtonGroup, SegmentedControl, Add event, tìm |
| .Calendar event/Month view: color, showDot, selected | `color`, `dot`, `selectedEventId` | Chip utility 50/200/700; chọn nền 700 |
| .Calendar agenda item | mục agenda | Cột giờ, thanh màu, tên, mô tả, `attendees` |

## Lên Stable (22/12/2026)

So ảnh 4 view (day, week, month, agenda): khớp. Khung hẹp thì đầu trang xuống dòng, giờ trong chip tháng ẩn.

## Viền focus (23/12/2026)

Vùng cuộn của lưới giờ có vòng trong 2 px, vẽ ở lớp trên cùng của khung bọc: cột giờ và sự kiện không che cạnh nào.
