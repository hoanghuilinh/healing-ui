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

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Figma không có set riêng (khung như Select, đã Stable), nên không có trang so hình: test đặt Native select cạnh Select từng size (trang /review/native-select) và so cao, bo góc, cỡ chữ, bóng, cỡ và vị trí mũi tên.
- Sửa: mũi tên cỡ sm cách mép phải 10 như Select (trước 12).

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Nhập lại thì về `defaultValue` đang có; nơi dùng giữ `value` thì đứng yên ở `value`. Thẻ `select` trần trong React không làm được vậy: React chỉ viết thuộc tính `selected` lúc mới vẽ, nên trình duyệt đưa danh sách về lựa chọn cũ hoặc mục đầu tiên (https://github.com/facebook/react/issues/30580). Component đánh dấu lại các mục ngay trong sự kiện nhập lại.
