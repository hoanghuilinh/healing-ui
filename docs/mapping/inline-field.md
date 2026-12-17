# Inline field: bảng ánh xạ Figma, code

Đọc [Inline field 18559:307692](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-307692) (size 3 × type 4 × state 4; text label, value, hex, number). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê gộp vào Blocks Inline edit cùng Property field, Editable heading; Inline field có cấu trúc và API riêng nên thành component (A1b). Figma CS-138. So ảnh Figma và code (6 hàng) khớp sau khi sửa disabled mờ 50% cả ô; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Khung Field: rộng 320 (Fill), bo radius-md 8, nền bg-primary, viền border-control 1 phía trong, shadow-xs; nhãn cách giá trị 8.
- xs cao 32, đệm 8 ngang 6 dọc, Text sm · sm cao 36, đệm 12 ngang 8 dọc, Text sm · md cao 40, đệm 12, Text md; giá trị cách nhau 6 (md 8).
- Nhãn text-tertiary, giá trị text-primary căn phải. hover viền border-control_hover; focused viền border-brand 2, focus-ring-shadow-xs; disabled chữ text-disabled, nút số khoá, ô màu mờ 50%.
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
