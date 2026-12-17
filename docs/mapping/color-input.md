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
