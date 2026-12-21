# Event calendar: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Event calendar 8022:24550 (type month-view, week-view, day-view, agenda-view; breakpoint desktop, mobile). shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| type month-view | `view="month"` | Ô 183×157 ở 1280, tối đa 3 chip, `+N more` mở Popover |
| type agenda-view | `view="agenda"` | 30 ngày từ ngày đang xem, chỉ ngày có sự kiện |
| type week-view, day-view | (chưa) | Làm sau; Segmented control chỉ hiện view có code |
| breakpoint desktop, mobile | Tự theo bề ngang | Dưới 1024 dùng bố cục mobile (chấm màu, danh sách ngày chọn) |
| .Calendar header | header | Date icon (desktop), tháng, badge Week N, ButtonGroup, SegmentedControl, Add event, tìm |
| .Calendar event/Month view: color, showDot, selected | `color`, `dot`, `selectedEventId` | Chip utility 50/200/700; chọn nền 700 |
| .Calendar agenda item | mục agenda | Cột giờ, thanh màu, tên, mô tả, `attendees` |
