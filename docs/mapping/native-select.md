# Native select: ánh xạ Figma, shadcn và code

Đọc shadcn Native Select bản Base UI ngày 17/12/2026. Figma không có set riêng (bảng mapping: "Rẻ, dùng lại style Select"): khung lấy từ SelectTrigger đã Stable. Claude tự duyệt theo A13.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| (khung Select trigger) | `NativeSelect` | `NativeSelect size` | Thẻ select bọc Base UI Field.Control: FieldLabel tự gắn nhãn, Field invalid tự tô lỗi. |
| (không) | `NativeSelectOption` | `NativeSelectOption` | |
| (không) | `NativeSelectOptGroup` | `NativeSelectOptGroup` | |
| Select size xs, sm, md, lg | size sm, default | `size` xs, sm, md, lg | Cùng cỡ Select, Input để đứng chung hàng. |

## Khác (có lý do)

- Chưa chọn (option value rỗng) chữ text-quaternary: thẻ select là chữ thật nên axe đòi 4.5:1 (không như ::placeholder của Input).
- Menu mở là của hệ thống: không vẽ trong Figma, không tuỳ biến mục.
