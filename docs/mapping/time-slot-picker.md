# Time slot picker: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Time slot picker 19064:1979 (breakpoint desktop, mobile). shadcn không có component này (gần nhất là ví dụ Calendar kèm danh sách giờ).

| Figma | Code | Ghi chú |
|---|---|---|
| breakpoint desktop | Màn từ 1024 và khung từ 640 | Mỗi ngày một cột `.Time slot group type=column`, khe 12; số cột `columns` (mặc định 5) |
| breakpoint mobile | Màn dưới 1024 hoặc khung hẹp hơn 640 | Dải 7 ngày (`.Calendar column header`): hôm nay nền bg-secondary, ngày chọn nền brand, chấm 4 fg-brand-primary khi còn giờ |
| slot times (Time slot) | `slots` (`start`, `disabled`) | Giờ kín vẫn hiện, đọc "unavailable" |
| Morning, Afternoon | Morning, Afternoon, Evening | Code thêm Evening (từ 17 giờ) |
| một ô selected | `value`, `onValueChange` | Mỗi nhóm là radiogroup, nhóm khác để trống |
| (không có) | `day`, `onDayChange` | Ngày đang xem ở mobile |
| Time slot size | `size` xs (mặc định), 2xs | Theo Time slot |

## Lên Stable (22/12/2026)

So ảnh desktop, mobile: khớp. Vạch dọc ở mép phải đầu cột trong Figma là phần thừa của .Calendar column header, code không vẽ.

## Bố cục theo khung (25/12/2026, Claude tự duyệt theo A13)

Như [Event calendar](event-calendar.md): hai bố cục đều có trong HTML, CSS ẩn phần không dùng, nên trang vẽ đúng ngay từ máy chủ và picker đặt trong cột hẹp trên màn rộng dùng bản mobile.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- `name` gửi "2026-10-09T09:30"; `required`, `disabled` và tên nhóm (`aria-label`, nhãn của Field) như các ô khác.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `disabled` khoá luôn các nút ngày: mờ 50%, trỏ vào không có nền.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Thêm `ref`, `onBlur`; `ref.focus()` vào khung giờ đang chọn, chưa chọn thì vào khung đầu tiên. Nhập lại thì dải ngày cũng về đầu.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
