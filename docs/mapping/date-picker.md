# Date picker: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Nguồn: Figma Date picker dropdown 1150:16803, .Date picker menu 1150:1925, .Date picker list item 1150:62; shadcn Date Picker (bản Base UI, pattern ghép Popover + Calendar).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| Popover + Button + Calendar tự ghép | Date picker dropdown (open, type, state, breakpoint, size) | `DatePicker` một component | Figma có đủ phần nên đóng gói |
| `mode="single"` | type single-date (328×504) | `mode` single (mặc định) | Lịch md, ô gõ ngày + Today, Cancel, Apply chia đôi |
| `mode="range"` + `numberOfMonths={2}` | type dual-dates (808×452) | `mode="range"` | Desktop: cột preset 152, hai tháng có vạch ngăn; dưới 1024: một tháng, preset là Select sm (Figma modal: tablet dùng bản mobile vì 808 tràn ở 768) |
| (không có) | .Date picker list item (Today, Yesterday...) | `presets` (true, false, mảng) | Mục chọn nền bg-secondary, aria-pressed |
| (không có) | type available-times (528×456; mobile 328, giờ là Select) | `times` (mảng hoặc hàm theo ngày) | Từ 768 là cột 200 bên phải; `value` gồm cả giờ, đủ ngày và giờ mới Apply được |
| `selected`, `onSelect` | state placeholder · filled | `value`, `defaultValue`, `onValueChange` | Đổi khi Apply; chữ nút "Oct 8, 2026 – Oct 14, 2026" |
| Button variant outline | Button secondary, icon calendar | Button secondary, `iconLeading` CalendarIcon | |
| (không có) | size xs · sm · md | `size` mặc định xs như Figma | |
| (không có) | Date input sm trong chân | Input sm, MM/DD/YYYY | Date input theo đoạn sau |
| PopoverContent align start | menu căn mép phải nút | `align="end"` | |
| (không có) | modal 1547:269867 · sheet 19029:15585 | `presentation` dropdown · modal · sheet | Cùng nội dung, khung Popover, hộp thoại (nền mờ), Bottom sheet. Sheet range: một tháng có nút chuyển thay vì nhiều tháng cuộn dọc; chưa có month-year (Wheel picker) |

## Lên Stable (22/12/2026)

So ảnh single, dual-dates, available-times ở desktop và mobile: khớp cỡ 328, 808, 528. Bổ sung `times`, `hasEvent`.
