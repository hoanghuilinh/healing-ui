# Color picker: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Color picker 12423:52680 (type solid-color), Color swatch 12423:52815, .Color swatch handle, .Color inputs; shadcn chưa có; tham khảo Ant ColorPicker, react-colorful (không cài).

| Tham khảo | Figma | Code | Ghi chú |
|---|---|---|---|
| Ant `value`, `onChange` | (mã HEX) | `value`, `defaultValue`, `onValueChange` "#RRGGBB(AA)" | Chữ hoa có # như Figma |
| Ant `disabledAlpha` | Transparency slider | `alpha` mặc định true | Ô % đi kèm |
| (không có) | Colorspace 280×280 bo 8, tay nắm 20 | vùng màu vuông, slider 2 chiều | aria-valuetext theo Figma A11y |
| (không có) | Color slider (hue) cao 12 | thanh hue, slider 0 đến 360° | |
| (không có) | Icon button hút màu | nút EyeDropper, chỉ khi trình duyệt có | |
| (không có) | .Color inputs: Select định dạng + HEX + % | `formats` (hex, rgb, hsl), `defaultFormat`: select gốc + HEX hoặc 3 ô số + % | Thêm 17/12/2026 (A13); giá trị phát ra vẫn là hex |
| Ant `presets` | Saved styles: tiêu đề Saved, Link Add, Color swatch 20 | `swatches`, `swatchesAction` | Radio group, ô chọn có vòng brand |
| (không có) | showTabs (Solid, Gradient, Image) | chưa làm | |
| (không có) | type minimal-picker | `variant="minimal"` | Thêm 17/12/2026 (A13): rộng 312, đệm 16, không vùng màu, ô HEX có chấm màu |
| (không có) | type palette-picker, gradient-stops, image-upload, *-swatches, sliders | chưa làm | palette-picker: ô 20 px sát nhau dưới mức 24 × 24 (WCAG 2.5.8), cần Figma đổi trước; gradient, image cần thiết kế API riêng |
| (không có) | Color swatch | `ColorSwatch` | Ô cờ khi trong suốt, viền trong alpha-black-10 |
