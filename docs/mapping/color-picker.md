# Color picker: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Color picker 12423:52680 (type solid-color), Color swatch 12423:52815, .Color swatch handle, .Color inputs; shadcn chưa có; tham khảo Ant ColorPicker, react-colorful (không cài).

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `value`, `onChange` | (mã HEX) | `value`, `defaultValue`, `onValueChange` "#RRGGBB(AA)" | Giá trị phát ra có #; ô nhập hiện mã không # như Figma (gõ có # vẫn nhận) |
| Ant `disabledAlpha` | Transparency slider | `alpha` mặc định true | Ô % đi kèm |
| (không có) | Colorspace 280×280 bo 8, tay nắm 20 | vùng màu vuông, slider 2 chiều | aria-valuetext theo Figma A11y |
| (không có) | Color slider (hue) cao 12 | thanh hue, slider 0 đến 360° | |
| (không có) | Icon button hút màu | nút EyeDropper, chỉ khi trình duyệt có | |
| (không có) | .Color inputs: Select định dạng + HEX + % | `formats` (hex, rgb, hsl), `defaultFormat`: select gốc + HEX hoặc 3 ô số + % | Thêm 17/12/2026 (A13); giá trị phát ra vẫn là hex |
| Ant `presets` | Saved styles: tiêu đề Saved, Link Add, Color swatch 20 | `swatches`, `swatchesAction` | Radio group, ô chọn có vòng fg-primary 2 (Figma Selected ring) |
| (không có) | showTabs (Solid, Gradient, Image) | chưa làm | |
| (không có) | type minimal-picker | `variant="minimal"` | Thêm 17/12/2026 (A13): rộng 312, đệm 16, không vùng màu, ô HEX có chấm màu |
| (không có) | type palette-picker | `variant="palette"` | Thêm 22/12/2026 (A13): rộng 380, lưới 17 × 11 ô 20; WCAG 2.5.8 đạt nhờ ngoại lệ Equivalent (ô mã màu ngay dưới). Ô chọn thêm viền tối 1 ngoài vòng trắng để thấy trên ô sáng |
| (không có) | type gradient-stops, image-upload, *-swatches, sliders | chưa làm | gradient, image cần thiết kế API riêng |
| (không có) | Color swatch | `ColorSwatch` | Ô cờ khi trong suốt, viền trong alpha-black-10 |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/71eDw59hcWRTYHnj9LJsvY
- Sửa: ô chọn định dạng tách riêng rộng 72, cách nhóm ô mã 12, nhãn "Hex"; ô mã hiện không # và có chấm màu 16 (cả bản đầy đủ); ô % rộng 56, "100%" liền; vòng ô màu đã chọn fg-primary (trước brand); minimal bo 12 (trước 16).
- Giữ có chủ đích: nút X góc trên của Figma solid-color do khung chứa lo (Popover của Color input); tab Solid, Gradient, Image chưa làm. Figma ghi mã 7F56D9 nhưng tay nắm và ô chọn là 155DFC (dữ liệu mẫu lệch, không ảnh hưởng code).

## Lên Stable (17/12/2026)

Color swatch (ColorSwatch, ColorSwatchItem) Stable, Claude tự duyệt theo A13. Trang so 5 hàng: https://claude.ai/artifact/7ubBgnqPEJ8TKeCij3V7uF
- Thêm ColorSwatchItem (radio có hover, focus, đã chọn như Figma); ô màu đã lưu trong Color picker dùng nó.
- Chưa làm: type=action (ô dấu cộng), ghi câu hỏi trên trang so.

## Color picker dropdown (18/12/2026)

Claude tự duyệt theo A13. Figma Color picker dropdown 12424:15898 thành `ColorPickerPopover` (file registry riêng `color-picker-popover`, tài liệu ở mục Dropdown trang Color picker).

| Figma | Code | Ghi chú |
|---|---|---|
| type swatch-sm, swatch-md | `trigger="swatch-sm"`, `"swatch-md"` | Ô màu 20, 28; đang mở có vòng fg-primary 2 cách ô 2 (như Color swatch selected) |
| type swatch-button | `trigger="button"` | Như Button secondary sm: cao 36, đệm 8 · 12, khe 4, ô màu 16, chữ sm Semibold text-secondary, mũi tên 16 |
| type swatch-button-link | `trigger="link"` | Ô màu 16 cách chữ 6, chữ sm Semibold text-tertiary, mũi tên 12 cách chữ 4 |
| type hex-input | `ColorInput` | Đã có |
| type select + label | `trigger="select" label` | Như Select sm có Label; tên đọc = nhãn + giá trị (aria-labelledby); `valueLabel` đổi mã thành tên màu |
| open, Dropdown alignment wrapper | Base UI Popover | Cách nút 8, mép phải thẳng mép phải nút (`align` end; select start) |
| Close button trong Color picker | không có | Figma đặt trên hàng tab mà code chưa có tab; Esc, bấm ra ngoài, bấm lại nút mở để đóng, focus trả về nút mở |
| showPercentageInput | `alpha` | Như ColorPicker |

Color picker modal 12427:142023: `ColorPickerModal` (file `color-picker-modal`, 22/12/2026, A13), ColorPicker palette trong hộp thoại giữa màn hình; mở thì focus ô đang chọn.
