# Inline field: bảng ánh xạ Figma, code

Đọc [Inline field 18559:307692](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-307692) (size 3 × type 4 × state 4; text label, value, hex, number). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê gộp vào Blocks Inline edit cùng Property field, Editable heading; Inline field có cấu trúc và API riêng nên thành component (A1b). Figma CS-138. So ảnh Figma và code (6 hàng) khớp sau khi sửa disabled mờ 50% cả ô; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Khung Field: rộng 320 (Fill), bo radius-md 8, nền bg-primary, viền border-control 1 phía trong, shadow-xs; nhãn cách giá trị 8.
- xs cao 32, đệm 8 ngang 6 dọc, Text sm · sm cao 36, đệm 12 ngang 8 dọc, Text sm · md cao 40, đệm 12, Text md; giá trị cách nhau 6 (md 8).
- Nhãn text-tertiary, giá trị text-primary căn phải. hover viền border-control_hover; focused viền border-brand 2, focus-ring-shadow-xs; disabled: cả ô mờ 50% một lần, chữ, icon và ô màu bên trong giữ màu thường (CS-346, CS-348), nút số khoá.
- select: chevron-down 16 fg-quaternary. color: Color swatch 16 trước mã hex. number: số rồi Button utility 4xs tertiary Decrease, Increase.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Inline field | `InlineField` | khung, nhãn là thẻ label thật |
| `size` xs · sm · md | `size` | |
| `state` hover · focused | trạng thái trình duyệt | focused dùng focus-within |
| `state` disabled | `disabled` | |
| text label | `label` | |
| `type` text, text value | `InlineFieldInput` | |
| `type` number, text number | `InlineFieldNumber` | Base UI NumberField; nút Button utility |
| `type` select, text value | `Select` + `InlineFieldSelectTrigger` | mở SelectContent |
| `type` color, text hex | `InlineFieldColor` | mở Color picker trong Popover |

## Trong Field và trong form (25/12/2026, Claude tự duyệt theo A13)

- Inline field có nhãn riêng bên trong ("Width"), nên khi bọc Field thì giữ tên đó; Field cho gợi ý, câu lỗi, giá trị và trạng thái khoá. Một Field một ô; nhiều ô chung tiêu đề (X, Y, W, H) thì dùng FieldSet.
- Viền border-error khi ô lỗi hoặc Field lỗi (Figma không vẽ trạng thái lỗi: lấy theo Input).
- `InlineFieldColor` có `name`: gửi mã màu.

## Khung nổi đóng lúc đang gõ dở (27/12/2026, Claude tự duyệt theo A13)

- Đang gõ dở trong ô nằm ở Popover, Dialog, Drawer mà bấm Esc: chữ gõ dở bỏ đi, giá trị giữ nguyên, ở mọi trình duyệt. Trước đó trên Safari ô tự ghi (`leftByClosing` của `lib/field-scope`, lý do ở `docs/ui-rules.md` mục B23). Bảng tồn kho của block data-table-05 từng mở lại khung vừa đóng vì vậy.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `InlineFieldColor` có `disabled` riêng và `onBlur`. Trước đây khoá cả form thì ô màu vẫn mở được.
- Có danh sách thì `ref`, `onBlur` đặt ở `InlineFieldSelectTrigger`.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
