# Gantt chart: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Gantt chart 19085:3999 (breakpoint desktop 1120, mobile 358), .Gantt row label 19084:3463, .Gantt bar 19084:3450. shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| Header (bg-secondary, cao 40), "Tasks", tuần | hàng columnheader, `label` | Chữ xs tertiary; nhãn tuần "Aug 31" theo `locale` |
| Week (110, mobile 80) | `start`, `weeks` | Cột tối thiểu 110 (mobile 80), giãn theo khung |
| .Gantt row label level=group | việc có `children` | Nút chevron 16, chữ sm semibold primary, aria-expanded |
| .Gantt row label level=task | việc con | Thụt 36, chữ sm secondary, `assignee` (Avatar xs, ẩn dưới 1024) |
| showAssignee | `assignee` | Bỏ trống thì ẩn |
| .Gantt bar type=task | `type` "task" | Cao 28, bo 6, nền utility-50, viền 200, vạch trái 3 utility-600, chữ xs semibold 700 |
| .Gantt bar type=summary | nhóm | Thanh 6 utility-600 bo tròn; tự tính từ việc con |
| .Gantt bar type=milestone | `type` "milestone" | Hình thoi utility-600, chữ xs semibold primary; tâm ở giữa ngày |
| color (10 màu) | `color` | Như Resource schedule |
| Today (.Calendar time marker vertical) | `today` | Chấm 8 và vạch 1 fg-brand-primary-alt; chữ ẩn "Today, Sep 30" |
| x = tuần × 110 | `start`, `end` | Thanh cách mép ngày 2 mỗi bên; `end` tính cả ngày đó |
| breakpoint desktop, mobile | theo 1024 | Cột tên 240 / 118, cuộn ngang, cột tên dính trái |

## Lên Stable (22/12/2026)

So ảnh desktop, mobile: khớp. Ví dụ dùng Avatar `color="blue"` cho giống.

## Cuộn ngang bằng phím (24/12/2026, Claude tự duyệt theo A13)

- Bảng rộng hơn khung mà không có nhóm thu gọn nào (không có nút bên trong) thì khung tự nhận focus để cuộn bằng ← → (`useScrollFocus`, chung với Dialog, Drawer, Resizable). Safari không tự làm việc này.

## Chữ dài (25/12/2026, Claude tự duyệt theo A13)

- Tên mốc nằm bên trái hình thoi khi mốc ở nửa sau và tên không vừa phần còn lại. Thanh ngắn dưới 44 px không vẽ tên: tên đủ nằm ở cột đầu.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung cuộn ngang mở ra, đủ mọi cột tuần; trình duyệt thu trang cho vừa giấy.

- Mỗi hàng là một khối, không bị chia đôi giữa hai tờ giấy.
