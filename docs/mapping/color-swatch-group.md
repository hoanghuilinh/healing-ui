# Color swatch group: bảng ánh xạ Figma, code

Đọc [Color swatch group 18862:8404](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18862-8404) (size 3 × invalid 2; showLabel, showHint; slot swatches nhận Color swatch type default). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Tách khỏi dòng Color picker của bảng mapping: hàng ô màu đặt trên form, có nhãn và gợi ý, không trong popover. Figma CS-141. So ảnh Figma và code (3 size × invalid) khớp; trang duyệt tạo sau 07:00 18/12 (hết lượt tạo artifact trong ngày).

## Đo từ Figma

- Khung dọc khe 12: .Label sm, hàng ô, .Hint text sm. Rộng mặc định 320, hàng ô xuống dòng khe 8.
- size sm ô Color swatch md 20 · md ô lg 24 · lg ô xl 28. Ô tròn, viền trong alpha-black-10.
- Chọn: vòng fg-primary 2 cách ô 2 (như ColorSwatchItem của Color picker). invalid: hint thành dòng lỗi có icon.
- Bộ màu mẫu: utility neutral, red, orange, amber, green, teal, blue, violet 600; blue đang chọn.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Color swatch group | `ColorSwatchGroup` | Base UI RadioGroup |
| `size` sm · md · lg | `size` | ô 20, 24, 28 |
| `invalid` | `invalid` | aria-invalid, hint lỗi |
| showLabel, .Label | `label` | tên radiogroup (aria-labelledby) |
| showHint, .Hint text | `hint` | aria-describedby |
| slot swatches, Color swatch | `ColorSwatchGroupItem` | Base UI Radio; `color`, `name` (tên màu) |
| Color swatch đứng riêng | `ColorSwatch` (`ui/color-swatch`) | chỉ để nhìn, cài riêng được; Color picker xuất lại cùng tên |
| Color swatch `selected` | radio checked | |
