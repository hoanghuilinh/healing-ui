# Time slot picker: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Time slot picker 19064:1979 (breakpoint desktop, mobile). shadcn không có component này (gần nhất là ví dụ Calendar kèm danh sách giờ).

| Figma | Code | Ghi chú |
|---|---|---|
| breakpoint desktop | Tự theo bề ngang (từ 1024) | Mỗi ngày một cột `.Time slot group type=column`, khe 12; số cột `columns` (mặc định 5) |
| breakpoint mobile | Dưới 1024 | Dải 7 ngày (`.Calendar column header`): hôm nay nền bg-secondary, ngày chọn nền brand, chấm 4 fg-brand-primary khi còn giờ |
| slot times (Time slot) | `slots` (`start`, `disabled`) | Giờ kín vẫn hiện, đọc "unavailable" |
| Morning, Afternoon | Morning, Afternoon, Evening | Code thêm Evening (từ 17 giờ) |
| một ô selected | `value`, `onValueChange` | Mỗi nhóm là radiogroup, nhóm khác để trống |
| (không có) | `day`, `onDayChange` | Ngày đang xem ở mobile |
| Time slot size | `size` xs (mặc định), 2xs | Theo Time slot |

## Lên Stable (22/12/2026)

So ảnh desktop, mobile: khớp. Vạch dọc ở mép phải đầu cột trong Figma là phần thừa của .Calendar column header, code không vẽ.
