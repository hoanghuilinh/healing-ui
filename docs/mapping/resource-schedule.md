# Resource schedule: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Resource schedule 19062:2215 (scale hours, days; breakpoint desktop 1320, mobile 361). shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| scale hours, days | `scale` | hours: cột mỗi giờ từ `startHour` tới `endHour`; days: 7 ngày của tuần chứa `date` |
| Header (bg-secondary, cao 40) | hàng columnheader | Chữ xs medium tertiary; cột hôm nay (days) chữ text-brand-secondary |
| "Team & rooms" | `resourceLabel` | |
| .Schedule resource (cao 64, cột 200) | `resources` | avatar, name sm medium, description xs tertiary; mobile cột 64, avatar trên `shortName` |
| .Calendar event/Day and week view | `events` | Nền utility-50, viền utility-200, chữ utility-700 theo `color`; chọn thì đảo nền 700 |
| .Calendar time marker orientation=vertical | `now` | Chấm 8 và vạch 1 fg-brand-primary-alt |
| Cột hôm nay (days) | tự theo `today` | Nền bg-secondary-alt |
| breakpoint desktop, mobile | theo 1024 | Mobile cột thời gian tối thiểu 72, cuộn ngang, cột tên dính trái |
| (không có) | `selectedEventId`, `onEventSelect` | Figma chỉ vẽ trạng thái chọn của event |

## Lên Stable (22/12/2026)

So ảnh view ngày, tuần, desktop và mobile: khớp.

## Cuộn ngang bằng phím (24/12/2026, Claude tự duyệt theo A13)

- Lịch trống (không có sự kiện nào để focus) mà rộng hơn khung thì khung tự nhận focus để cuộn bằng ← → (`useScrollFocus`, chung với Dialog, Drawer, Resizable).

## Chữ dài (25/12/2026, Claude tự duyệt theo A13)

- Tên người, tên cột dài có dấu ba chấm. Ô sự kiện hẹp dưới 56 px ẩn dòng giờ thay vì cắt thành "9:…".

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung cuộn ngang mở ra, đủ mọi cột giờ; trình duyệt thu trang cho vừa giấy.

- Mỗi hàng là một khối, không bị chia đôi giữa hai tờ giấy.
