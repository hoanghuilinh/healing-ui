# Segmented control: ánh xạ Figma, shadcn và code

Đọc [Segmented control 18271:273](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18271-273) (12 biến thể: `size` xs · sm · md · lg, `type` default · overlay · overlay-light; `showLabel`, slot `items`) và [Segmented control item 15671:161](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15671-161) (192 biến thể: `size`, `selected`, `state`, `iconOnly`, `type`; `label`, `showIcon`, `icon`, `showBadge`, `accessibleLabel`). shadcn không có component này (đọc Tabs, Toggle group bản Base UI ngày 16/12/2026). Claude tự duyệt theo A13.

## Đo từ Figma

- Rãnh: padding 2, cách 2, viền 1, bo Segmented control/radius (10; Ultra rounded tròn). default: bg-secondary, border-secondary. overlay: bg-overlay-control, border-overlay, Overlay/backdrop-blur. overlay-light: bg-overlay-control-light.
- Mục: cao 26, 30, 34, 38 (thanh 32 đến 44), padding ngang 6 (xs), 8 (sm), 10 (md, lg), cách 4, rộng tối thiểu 80, bo radius-item (7). Chữ Text sm (lg: Text md) Medium text-quaternary; icon 16 (xs, sm), 20 (md, lg) fg-quaternary.
- hover: bg-primary_hover, text-secondary_hover. selected: bg-primary, viền 1 border-secondary, shadow-sm, chữ Semibold text-secondary; selected hover bg-primary_hover. focused: focus-ring (selected: focus-ring-shadow-sm). disabled: mờ 50%, chữ và icon giữ màu thường (cả ba type, CS-348).
- overlay: chữ text-white; hover bg-overlay-control_hover; selected bg-overlay-control-light_pressed, chữ text-black, shadow-xs. overlay-light: chữ text-black; hover bg-overlay-control-light; selected như overlay.
- iconOnly: mục vuông bằng chiều cao, chữ ẩn, cần accessibleLabel và Tooltip.
- A11y Figma: role=radiogroup có tên, mục role=radio aria-checked; mũi tên đổi, Tab vào mục chọn.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Segmented control | (không có) | `SegmentedControl` (Base UI RadioGroup) | value, defaultValue, onValueChange như Radio group. |
| size | | `size` xs · sm · md · lg | Mặc định xs như Figma. |
| type | | `type` default · overlay · overlay-light | |
| showLabel | | `Label` id + `aria-labelledby` | Hoặc Field. |
| Segmented control item | | `SegmentedControlItem` (Base UI Radio) | |
| selected | | value của nhóm | |
| state | | (CSS) | hover, focus-visible, data-disabled. |
| iconOnly | | `iconOnly` + aria-label | |
| showIcon, icon | | icon làm con | |
| showBadge | | `CountBadge` làm con | Số đặt vào aria-label của mục. |

## Khác (có lý do)

- Không theo shadcn vì shadcn không có; tách khỏi Toggle group (aria-pressed, nhiều giá trị) và Tabs (chuyển khung nội dung) theo luật A1b (khác vai trò ARIA).
- Mọi mục rộng bằng nhau (Figma đặt Fill): rãnh ôm nội dung thì mục nào cũng rộng bằng mục dài nhất, tối thiểu 80; rãnh `w-full` thì chia đều. Mục chỉ có icon giữ cỡ vuông.
- overlay hover, selected dùng token đầy đủ (Figma thêm opacity 0.7, 0.8 trên fill); lệch rất nhỏ.

## Lên Stable (17/12/2026)

Trang so Figma và code (3 type × 4 size): https://claude.ai/artifact/6qUbQoTxXFeXPpwBSSJnxz. Khớp, không đổi code; overlay-light trên nền trắng gần như không thấy (lớp trong mờ), xem thêm trên nền ảnh ở trang docs. Claude tự duyệt theo A13.

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Mục đang chọn giữ nền, màu chữ đã chọn khi trỏ vào (Figma selected + hover). Lỗi cũ nặng nhất ở type overlay: mục đang chọn thành chữ đen trên nền tối.
- Mục bị khoá không đổi màu khi trỏ vào.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Mờ 50% ở cả ba type. Trước đó type default chỉ đổi chữ sang text-disabled, ở giao diện sáng trùng đúng màu chữ của mục chưa chọn nên nhìn không ra là khoá. Figma đã sửa theo (CS-348).

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Icon fg-quaternary, rê vào thì đậm lên; mục đang chọn theo type.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).
