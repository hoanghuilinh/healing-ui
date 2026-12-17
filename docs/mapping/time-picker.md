# Time picker: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Time picker 17010:24086, .Time picker menu 17010:22117; shadcn chưa có; tham khảo Material 3 Time picker, Ant TimePicker; Base UI Popover.

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `value`, `onChange` | value "09:30 AM" | `value`, `defaultValue`, `onValueChange` chuỗi "HH:mm" 24 giờ | Như input type=time: lưu và so sánh dễ; hiển thị theo `format` |
| Ant `use12Hours` | .Time picker menu format 12h · 24h | `format` mặc định 12h | 24h bỏ cột Period |
| Ant `minuteStep` | cột phút bước 5 | `minuteStep` mặc định 5 | Giá trị lệch bước vẫn hiện |
| (không có) | size xs · sm · md (32, 36, 40) | `size` | Ô dùng `selectTriggerVariants` |
| (không có) | invalid, state disabled, read-only | `invalid`, `disabled`, `readOnly` | |
| (không có) | slot icon (clock) | `icon` | |
| (không có) | placeholder "Select time" | `placeholder` | |
| (không có) | showLabel, showHint, showDescription | dùng Field (FieldLabel, FieldDescription) với aria-labelledby, aria-describedby | Tên đọc tự ghép giá trị |
| (không có) | menu: cột rộng 64, ô 36 bo 4, chọn bg-brand-solid đậm 600, đường ngăn border-secondary | Giống | |
| [A11y] | combobox mở dialog, mỗi cột listbox; ↑↓, Tab, Enter, Esc; không tự đóng | Giống; chưa gõ trực tiếp hh:mm | Ghi ở mục Khác Figma |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/GZsxMKEKfpRnfMUxdg9M7F
- Khớp: ba cỡ 32, 36, 40; placeholder, khoá, chỉ đọc, hover, focus, lỗi, mở; icon đồng hồ 16 (xs, sm), 20 (md). Không đổi code.
- Giữ: mũi tên ChevronDown (Figma chevron-down-small; bộ icon chưa có bản small, FB-62 chờ Linh, như Select).
