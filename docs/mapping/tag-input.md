# Tag input: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Tag input 16820:2661; Mantine TagsInput. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| layout single-line | `TagInput` | Giống |
| layout multi-line (resize, mô tả, đếm ký tự) | `layout="multi-line"`; bộ đếm qua FieldDescription aside | Thêm 17/12/2026 (A13): đếm số thẻ so với max; góc kéo là resize của trình duyệt |
| style inner · outer | `variant` | Giống |
| size xs · sm · md · lg (32, 36, 40, 44) | `size` (mặc định md) | Như Input mặc định md |
| invalid + thẻ lỗi mẫu | `invalid` (cả ô) + `validate` (từng thẻ) | Thêm: thẻ sai tự lỗi |
| state disabled | `disabled` | Giống |
| slot tags | `value`, `defaultValue`, `onValueChange` | Dữ liệu thay slot |
| slot trailing + showTrailing | `trailing` | Có thì hiện |
| showLabel, showHint, Label, Hint | Field, FieldLabel, FieldDescription, FieldError bên ngoài | Như Input |
| showInputHelpIcon | chưa có prop riêng | Đặt Help icon ở trailing |
| [A11y] combobox | textbox | Khác có lý do: chưa có danh sách gợi ý; cần gợi ý dùng Combobox multiple |
| Enter, dấu phẩy; Backspace; mũi tên; aria-live | Giống | |
