# Calendar: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Nguồn: Figma .Date picker calendar 19019:23156, .Date picker cell 7365:57922, Month year selector 14008:26063, Month year selector button 19019:22989; shadcn Calendar (bản Base UI, dựng trên react-day-picker); APG Date Picker Dialog (lưới ngày).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `mode="single"` · `"range"` · `"multiple"` | ngày chọn, hai đầu khoảng (type selected), ngày trong khoảng (type active, connector) | `mode` single (mặc định), range | Chưa làm multiple (Figma chưa có hình) |
| `selected`, `onSelect` | | Giống; range là `{ from, to }` | Bấm lần hai trước ngày đầu thì đảo |
| `month`, `defaultMonth`, `onMonthChange` | header interactive | Giống | |
| `numberOfMonths` | dual-dates: hai lịch cạnh nhau, lịch trái không có nút tới, lịch phải không có nút lùi | `numberOfMonths` 1 · 2 | Chỗ nút ẩn giữ trống để tiêu đề căn giữa |
| `captionLayout="dropdown"` | Month year selector (hai nút, mở lưới hoặc listbox) | Luôn có: hai Select (listbox) tháng, năm | Figma desktop mở lưới tháng, năm (.Date picker period grid); code dùng listbox như dòng A11y của Figma |
| `disabled` (matcher) | state disabled (chữ mờ) | `disabled: (date) => boolean` | aria-disabled, vẫn nhận focus để đi bằng phím |
| `weekStartsOn` | Mo đầu tuần | `weekStartsOn` mặc định 1 (Thứ hai) | shadcn mặc định Chủ nhật |
| `showOutsideDays` | ngày tháng khác hiện mờ 50% (state disabled) | Luôn hiện, mờ, không bấm được | |
| `buttonVariant` | | (không có) | Nút tháng cố định Button utility tertiary |
| (không có) | size sm (ô 32) · md (ô 40) | `size` mặc định md | sm: nút tháng, năm đệm 6, cách 2 để "September 2026" vừa 224 px (Figma đệm 8, cách 8: tràn 10 px, FB-163) |
| `locale` (date-fns) | | `locale` chuỗi Intl; mặc định theo LabelsProvider, rồi en-US | Không cần date-fns. Thứ, tháng, thứ tự năm tháng theo ngôn ngữ (ja, zh: năm trước) |
| (không có) | hôm nay: nền bg-secondary, viền border-brand | `today` (mặc định ngày máy) | Prop để demo, test cố định ngày |
| (không có) | showActiveDot (chấm sự kiện) | `hasEvent: (date) => boolean` | Chấm 5; tên ngày đọc thêm "has events" |
| (không có) | header interactive · static | `header` mặc định interactive | static: chỉ tên tháng, md semibold |
| [A11y] | grid, columnheader có abbr, gridcell aria-selected, aria-current=date; mũi tên, PageUp/Down, Shift, Home/End; một ô tabindex 0 | Giống | Tiêu đề tháng ẩn (aria-live polite) làm tên lưới |

## Lên Stable (22/12/2026)

So ảnh 4 biến thể .Date picker calendar: khớp. Bổ sung hai phần trước đây thiếu: chấm sự kiện (`hasEvent`), `header="static"`.
