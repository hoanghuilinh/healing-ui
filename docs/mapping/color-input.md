# Color input: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Color input 18559:306955; shadcn chưa có; dựng trên Input group và Color picker.

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| (không có) | value "#2970FF" | `value`, `defaultValue`, `onValueChange` | Chỉ phát khi mã hợp lệ |
| (không có) | size xs · sm · md · lg (32 đến 44) | `size` | Theo InputGroup |
| (không có) | Swatch 20 tròn đầu ô | nút ô màu mở ColorPicker | aria-haspopup dialog, aria-expanded |
| (không có) | invalid | `invalid`, `onValidityChange` | Gõ sai: aria-invalid khi rời ô, giữ màu cũ |
| (không có) | state disabled, read-only, open | `disabled`, `readOnly` (không mở picker) | open do popover |
| (không có) | showLabel, showHint, showInputHelpIcon | dùng Field, Help icon ngoài | |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (4 cỡ, hover, focused, disabled, read-only, invalid): https://claude.ai/artifact/MSxB4ey6N4fj7WV5V7Utp7
- Sửa: ô màu 20 ở mọi cỡ (xs trước 16); ô màu cách mép 12 (xs 8) và chữ cách mép 40 (xs 36) như Figma (trước 4 và 34): nút ô màu lề trái 6 (xs 2), ô nhập đệm trái 6, không lề âm để vùng bấm 24 không bị đè; popover chọn màu vẫn canh mép trái ô.
- Giữ có chủ đích: ô màu trong Figma tô màu mẫu riêng, code tô đúng giá trị.

## Khung nổi đóng lúc đang gõ dở (27/12/2026, Claude tự duyệt theo A13)

- Đang gõ dở trong ô nằm ở Popover, Dialog, Drawer mà bấm Esc: chữ gõ dở bỏ đi, giá trị giữ nguyên, ở mọi trình duyệt. Trước đó trên Safari ô tự ghi (`leftByClosing` của `lib/field-scope`, lý do ở `docs/ui-rules.md` mục B23).
