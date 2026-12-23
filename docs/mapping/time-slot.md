# Time slot: bảng ánh xạ Figma, code

Đọc [Time slot 19059:58](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19059-58) (size 2 × selected 2 × state 4), .Time slot group 19061:1446 (type column, wrap) và Time slot picker 19064:1979 (desktop, mobile). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Bảng mapping lúc kiểm kê để cả trang Schedule ở Blocks; ô giờ là radio dùng lại nhiều nơi (picker, Date picker available-times) nên thành component (A1b). Time slot picker là ví dụ ghép trong docs. Figma CS-140. So ảnh Figma và code (2 size × selected × 4 state) khớp; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Rộng 96 (Fill khi xếp cột), bo radius-md 8, chữ Text sm/Medium. 2xs cao 28 đệm 8; xs cao 32 đệm 10.
- Chưa chọn: nền bg-primary, viền border-primary 1, chữ text-secondary; hover nền, viền, chữ _hover; focused focus-ring.
- Đang chọn: nền bg-brand-solid (hover _hover), chữ text-on-brand-solid, viền 2 gradient skeuomorphic, shadow-xs-skeuomorphic (focused focus-ring-shadow-xs-skeuomorphic).
- disabled: chữ text-disabled, viền border-disabled_subtle; đang chọn mà disabled: nền bg-disabled, viền border-disabled.
- Nhóm column: đầu cột .Calendar column header cao 40, ô xếp dọc khe 8. Nhóm wrap: tiêu đề Text sm/Semibold text-secondary, ô xuống dòng khe 8 (3 ô một hàng trên 361).

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Time slot | `TimeSlot` | Base UI Radio |
| `size` 2xs · xs | `size` của `TimeSlotGroup` | truyền qua context |
| `selected` | radio checked | value của nhóm |
| `state` hover, focused | trạng thái trình duyệt | |
| `state` disabled | `disabled` | đọc kèm `unavailableLabel` |
| text time | children | |
| .Time slot group | `TimeSlotGroup` | Base UI RadioGroup |
| `type` column · wrap | `type` | wrap là lưới auto-fill tối thiểu 96 |
| .Calendar column header, Heading | `label` | đầu cột lịch chưa có code (Event calendar) |
| Time slot picker | ví dụ docs | nhiều nhóm dùng chung một state |

Bo góc (23/12/2026): token của nút (`--button-radius-md`, Figma `Button/radius-md`), nên mode ultra-rounded đổi được như Button.
