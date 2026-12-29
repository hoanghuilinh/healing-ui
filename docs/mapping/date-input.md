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
| `<Input type="time" />` cạnh ô ngày | showTimeSelector | `showTime`, `timeFormat` | Ô giờ thứ hai trong khung; đủ ngày và giờ mới có giá trị |
| (không có) | showInputHelpIcon | `children` (InputGroupAddon, InputGroupButton) | Như Input group |
| (không có) | showLabel, showHint | Field, FieldLabel, FieldDescription | Như Input |

## Lên Stable (22/12/2026)

So ảnh 80 biến thể: khớp.

## Kèm giờ, gửi form, câu lỗi (24/12/2026)

Claude tự duyệt theo A13.
- `showTime`: ô giờ đọc chữ gõ tay bằng `lib/time.ts` như Time picker. Mới có một nửa thì `value` là undefined; rời khung mới báo ô còn trống.
- `name` gửi "2026-10-08" (kèm giờ "2026-10-08T10:30") bằng input ẩn, không gửi chữ đang hiện: chữ đổi theo ngôn ngữ, máy chủ không đọc chắc được. Khoảng ngày: `startName`, `endName`. Trong Field (Form của Base UI) đặt `name` ở Field hay ở ô đều gửi ISO, khoảng ngày là "2026-10-08/2026-10-12" (25/12/2026; trước đó `name` ở Field gửi chữ đang hiện).
- Câu lỗi đặt bằng `setCustomValidity`. Field của Base UI chỉ xét ô được gắn sau cùng, nên ô thứ hai mang cả lỗi của ô đầu.
- `value` về undefined thì ô xoá trắng (trước đây ô giữ ngày cũ khi nơi dùng bắt đầu bằng undefined).
- Dán hoặc trình duyệt điền cả ngày: "3/5/2026", "2026-03-05" đều đọc được; chữ số toàn khổ của bộ gõ tiếng Nhật cũng vậy.
- Chữ số của bàn phím tiếng Ả Rập, Ba Tư (27/12/2026): đổi về 0 đến 9 trước khi lọc (`plainDigits` trong `lib/digits`), trước đây gõ vào thì mất. Ô luôn viết 0 đến 9 để đọc lại được, kể cả khi `locale` viết ngày bằng chữ số khác.
- Dấu ngăn lấy từ Intl sau khi bỏ ký tự ẩn: ngày tiếng Ả Rập có dấu U+200F đứng trước "/", trước 27/12/2026 ô hiện 08102026.
- Có giờ hoặc chọn khoảng: hai ô là một nhóm, nhóm mang tên và gợi ý của Field, từng ô có tên riêng (Time, Start date, End date). Khoảng ngày không nhận `id` cho một ô: dùng Field hoặc `aria-label`.

## Khung nổi đóng lúc đang gõ dở (27/12/2026, Claude tự duyệt theo A13)

- Đang gõ dở trong ô nằm ở Popover, Dialog, Drawer mà bấm Esc: chữ gõ dở bỏ đi, giá trị giữ nguyên, ở mọi trình duyệt. Trước đó trên Safari ô tự ghi (`leftByClosing` của `lib/field-scope`, lý do ở `docs/ui-rules.md` mục B23). Ngày gõ đủ thì đã ghi từ lúc gõ, không đổi.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref` ở ô đầu, `onBlur` chạy khi rời cả khung (hai ô của khoảng ngày, ô giờ và các nút trong `children` là một).
- `value`, `defaultValue` nhận `null`: chưa có ngày. `onValueChange` vẫn trả `undefined` khi xoá.
- Gõ sai rồi rời ô: Field hiện câu nêu cách gõ ngay, không cần `validationMode="onBlur"`. Ngày cuối trước ngày đầu thì hiện ngay khi gõ đủ ngày, cùng lúc với viền đỏ.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
