# Time picker: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Time picker 17010:24086, .Time picker menu 17010:22117; shadcn chưa có; tham khảo Material 3 Time picker, Ant TimePicker; Base UI Popover.

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `value`, `onChange` | value "09:30 AM" | `value`, `defaultValue`, `onValueChange` chuỗi "HH:mm" 24 giờ | Như input type=time: lưu và so sánh dễ; hiển thị theo `format` |
| Ant `use12Hours` | .Time picker menu format 12h · 24h | `format`, mặc định theo ngôn ngữ của LabelsProvider (tiếng Anh 12h) | 24h bỏ cột Period |
| Ant `minuteStep` | cột phút bước 5 | `minuteStep` mặc định 5 | Giá trị lệch bước vẫn hiện; gõ tay nhận đúng phút đã gõ |
| (không có) | size xs · sm · md (32, 36, 40) | `size` | Khung là `InputGroup`, cùng hình với Select |
| (không có) | invalid, state disabled, read-only | `invalid`, `disabled`, `readOnly` | |
| (không có) | slot icon (clock) | `icon` | |
| (không có) | placeholder "Select time" | `placeholder` | |
| (không có) | showLabel, showHint, showDescription | dùng Field (FieldLabel, FieldDescription, FieldError) | Tự nối; câu lỗi gõ sai do ô đưa ra |
| (không có) | menu: cột rộng 64, ô 36 bo 4, chọn bg-brand-solid đậm 600, đường ngăn border-secondary | Giống | |
| [A11y] | combobox mở dialog, mỗi cột listbox; ↑↓, Tab, Enter, Esc; không tự đóng; gõ trực tiếp hh:mm | Giống | Đọc chữ gõ tay: `lib/time.ts` (`readTime`), dùng chung với Date input |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/GZsxMKEKfpRnfMUxdg9M7F
- Khớp: ba cỡ 32, 36, 40; placeholder, khoá, chỉ đọc, hover, focus, lỗi, mở; icon đồng hồ 16 (xs, sm), 20 (md). Không đổi code.
- Giữ: mũi tên ChevronDown (Figma chevron-down-small; bộ icon chưa có bản small, FB-62 chờ Linh, như Select).

## Gõ thẳng vào ô (24/12/2026)

Claude tự duyệt theo A13. Ô đổi từ nút sang ô gõ (mẫu Date Picker Combobox của APG), khung là `InputGroup`.
- `onValueChange` có thể nhận null (xoá trắng, hoặc chữ không phải giờ); `ref` là ô gõ (`HTMLInputElement`).
- Câu lỗi đặt bằng `setCustomValidity`: form của trình duyệt tự chặn, `FieldError` không cần children vẫn hiện đúng câu.
- `name` ở Field hay ở ô đều gửi "09:30" (25/12/2026; trước đó `name` ở Field gửi chữ đang hiện, đổi theo ngôn ngữ).
- Bấm nhãn chỉ đưa con trỏ vào ô, không mở menu (như ô chọn của trình duyệt).
- Gõ chữ số tiếng Ả Rập, Ba Tư, toàn khổ đều đọc được, cả khi gõ trong danh sách giờ phút (27/12/2026).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Danh sách giờ phút đang mở không in.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `onBlur` chạy khi rời cả ô lẫn bảng giờ. Gõ sai rồi rời ô: Field hiện câu nêu cách gõ ngay, không cần `validationMode="onBlur"`.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
