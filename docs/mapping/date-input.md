# Date input: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Nguồn: Figma Date input 16821:13235 (80 biến thể); shadcn không có component này (ví dụ Date picker có `Input type="date"`); React Aria DateField tham khảo.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `<Input type="date" />` | Date input | `DateInput` | Ô chữ, không dùng ô ngày của trình duyệt (giao diện khác nhau mỗi trình duyệt) |
| (không có) | mode single · range | `mode` | range: hai ô Start date, End date trong một khung, nối bằng gạch ngắn |
| (không có) | size xs · sm · md · lg (mặc định xs) | `size` mặc định xs | Dựng trên InputGroup cùng cỡ |
| (không có) | invalid | `invalid` + lỗi định dạng tự bật | aria-invalid |
| (không có) | state disabled · read-only | `disabled`, `readOnly` | read-only nền bg-secondary, không bóng |
| (không có) | showIconLeading | `showIcon` | Icon lịch |
| (không có) | month, day, year (đoạn) | một textbox, tự chèn "/" | Theo dòng A11y của Figma |
| (không có) | showTimeSelector, showInputHelpIcon | (chưa làm) | Ghép Time picker, InputGroupAddon |
| (không có) | showLabel, showHint | Field, FieldLabel, FieldDescription | Như Input |

## Lên Stable (22/12/2026)

So ảnh 80 biến thể: khớp. Không có ô giờ trong ô ngày (showTimeSelector): dùng Date picker `times`.
