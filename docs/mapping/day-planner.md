# Day planner: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Day planner 19064:3355 (breakpoint desktop 448, mobile 361). shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| Month year selector button | `title` | Mặc định chữ tháng, năm; truyền nút chọn tháng nếu cần |
| Week (.Calendar column header, showDot) | dải 7 ngày | Nút aria-pressed; chấm 4 fg-brand-primary khi ngày có sự kiện; hôm nay nền bg-secondary |
| .Schedule hour label (state current) | trục giờ | 64 mỗi giờ; giờ hiện tại nền bg-brand-primary, chữ text-brand-secondary; `now` |
| .Schedule event card | thẻ (`events`) | Viền border-secondary, bo 12, đệm 12; thanh màu 4 utility-600 theo `color` |
| title, description, showDescription | `title`, `description` | Chữ sm semibold, xs tertiary |
| showAttendees | `attendees` | Avatar group |
| time | `start`, `end` | Icon clock 16 fg-quaternary, chữ xs tertiary; từ thẻ rộng 320 nằm cùng hàng người tham dự |
| showNote, note | `note` | Nền bg-secondary, bo 8, đệm 8 10 |
| showMenu | `eventActions` | Figma Icon button 2xs tertiary "More options" |
| breakpoint desktop, mobile | Tự theo bề ngang thẻ (container query) | |
| (không có) | Thẻ gần giờ tự đẩy xuống cách 8 | Figma không vẽ trường hợp chồng |

## Lên Stable (22/12/2026)

So ảnh desktop 448 và mobile 361: khớp. Đầu trang mặc định là chữ tháng, truyền `title` khi cần nút chọn tháng.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Thẻ gần giờ tự đẩy nhau xuống bằng CSS (`anchor()`), nên HTML từ máy chủ đã đúng chỗ. JavaScript vẫn đo lại cho trình duyệt chưa có `anchor()` và để danh sách cao đủ thẻ cuối.
