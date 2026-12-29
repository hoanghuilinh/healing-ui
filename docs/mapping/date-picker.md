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
| PopoverContent align start | menu căn mép phải nút | `align` mặc định `end` | Trong Field mặc định `start`, thẳng với nhãn và các ô khác (25/12/2026) |
| (không có) | modal 1547:269867 · sheet 19029:15585 | `presentation` dropdown · modal · sheet | Khung Popover, hộp thoại (nền mờ), Bottom sheet |
| Ví dụ "Responsive" của Drawer, Combobox: tự viết `useMediaQuery("(min-width: 768px)")` chọn Popover, Dialog hay Drawer | dropdown trên desktop, sheet trên mobile | `presentation="auto"` | Từ 768 là dropdown, hẹp hơn là sheet; mặc định vẫn là dropdown |
| (không có) | sheet type single, month-year | `presentation="sheet"` | month-year là bước Select month của sheet single (bấm tháng hoặc năm trên đầu lịch), không phải mode riêng |
| (không có) | sheet type range (cao 720, tháng xếp dọc, chân tóm tắt hai dòng) | `mode="range" presentation="sheet"` | Cuộn được cả khoảng năm; `presets` là hàng Chip trên lịch (Figma chưa vẽ), chỉ hiện khi truyền |
| `startMonth` · `endMonth` | | `fromYear` · `toYear` | Cũng là khoảng cuộn của sheet |
| (không có) | | `name` · `startName` · `endName` | Gửi form ngày dạng ISO, như Date input |

## Lên Stable (22/12/2026)

So ảnh single, dual-dates, available-times ở desktop và mobile: khớp cỡ 328, 808, 528. Bổ sung `times`, `hasEvent`.

## Sheet như Figma, gửi form (24/12/2026)

Claude tự duyệt theo A13. Đo trên Figma: single 506 + 34 vùng an toàn, month-year 346 + 34, range 720 (đã gồm vùng an toàn); tháng 280 × 344 cách 20; chân 77, nút lg.

- Range vẽ 7 tháng quanh chỗ đang xem, phần còn lại là khoảng trống đúng chiều cao. Không nối thêm tháng rồi sửa vị trí cuộn: iPhone đang trôi theo đà sẽ khựng lại. Đo từng khung hình khi hất tay: không trống, không giật lùi.
- Chân range: dòng trên là khoảng ngày, dòng dưới là số ngày; mới có ngày đầu thì nhắc "Select end date". Khoảng không nằm trong năm nay thì ghi cả năm. Apply cần ít nhất ngày đầu.
- Bước Select month: focus vào đúng cột vừa bấm (tháng hoặc năm), Cancel, Apply đưa focus về nút đó; chiều cao ngăn đổi êm 300 ms, giảm chuyển động thì đổi ngay. Tiếng Nhật, Trung, Hàn: năm đứng trước.
- Ngày bị khoá (`isDateDisabled`, ngoài khoảng năm) gõ tay hay bấm Today cũng không Apply được; ngày có sẵn trong giá trị thì giữ được.
- Đặt `value` về `undefined` thì nút mở trống theo (trước đây còn ngày cũ).
- Số ngày tính theo lịch, không theo giờ: khoảng có giờ, hay đi qua ngày đổi giờ mùa hè, vẫn đúng.

## Tên đọc và Field (25/12/2026, Claude tự duyệt theo A13)

- Tên của nút mở là nhãn rồi tới ngày ("Due date Oct 8, 2026"), dù nhãn đến từ Field, `Label htmlFor` hay `aria-label`. Trước đó nhãn thay mất ngày nên trình đọc màn hình không biết đang chọn ngày nào.
- `id`, `required` (trong Field): thêm mới. Khoảng ngày mới có một đầu thì báo thiếu đầu còn lại.
- Trong Field dọc nút rộng hết cột như Input, chữ nằm bên trái. Bấm nhãn đưa focus vào nút, không mở lịch.
- Mở dropdown, modal bằng phím hay chuột thì focus vào ngay ngày đang chọn, chưa chọn thì hôm nay (mẫu hộp chọn ngày của WAI-ARIA). Trước đó focus vào nút lùi tháng, tooltip của nút che mất nút mở. Mở bằng chạm và sheet: focus ở khung, như mọi phần nổi của Base UI.

## Vừa mọi màn hình (25/12/2026, Claude tự duyệt theo A13)

- Màn 320 px: lịch co theo khung (xem calendar.md), ô chọn giờ co theo cột.
- Điện thoại dọc, nút nằm giữa màn: trên dưới đều không đủ 504 px. Trước đó khung thò xuống dưới mép màn 200 px, phải cuộn trang mới thấy Apply; nay `sticky` đẩy khung vào trong màn, đè lên nút. Đủ chỗ ở một phía thì vẫn thả xuống hoặc lật lên như cũ.
- Màn thấp hơn khung (điện thoại xoay ngang, hộp thoại lúc bàn phím ảo mở): lịch cuộn, chân có Cancel, Apply đứng yên. `scroll-padding` bằng chiều cao chân để đi bằng phím không tới một ngày đang nằm dưới chân. Ngoài chân mà không còn 10rem cho lịch (phóng to 400%) thì chân cuộn cùng lịch.
- Viền của khung vẽ bằng lớp `after:` phía trên nội dung, vì chân đứng yên cần nền riêng.

## Tự chọn khung theo màn hình (26/12/2026, Claude tự duyệt theo A13)

- `presentation="auto"`: màn từ 768 thả xuống dưới nút, điện thoại mở sheet. Hai khung cùng nội dung, nên khoảng định sẵn có sẵn trong sheet (hàng Chip) mà không cần truyền `presets`.
- Nút mở luôn là trigger của Popover, sheet là một Drawer không có trigger riêng. Bản thử đầu tiên đổi cả cụm theo cỡ màn hình: nút bị dựng lại lúc trang nối xong JavaScript, cú chạm sớm trên điện thoại rơi mất, và đang focus nút mà kéo cửa sổ qua mốc 768 thì mất focus.
- Khung chọn lúc mở rồi giữ tới lần mở sau: xoay máy khi đang chọn ngày thì khung đứng yên, ngày nháp còn nguyên.
- Tám block có Date picker (data-table-01 đến 03, filter-bar-01, 05, 06, 08, dashboard-02) dùng `auto`.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- `presets={[]}` như `false`: trước đây còn một cột trống bên trái lịch.
- Ngày không còn giờ nào (`times` trả về mảng rỗng): câu "No times available" (`role="status"`) nằm dưới tiêu đề Available times, ở màn hẹp thì thay ô chọn giờ. Trước đây chỉ có một cột trống, người dùng tưởng đang tải.

## Số tuần, nội dung riêng trong ô ngày (26/12/2026, Claude tự duyệt theo A13)

- `showWeekNumber`, `dayContent` nhận như Calendar và chuyển thẳng xuống mọi tháng, cả dropdown, modal, sheet (lý do và cách trình bày: calendar.md).
- Khung nổi rộng theo tháng (`--cell-size` nhân số cột), không còn bề rộng cố định: có số tuần thì mỗi tháng thêm một cột, có nội dung thì ô rộng 48. Không có hai prop này thì khung vẫn đúng 328 và 808 như Figma.
- Đo ở 1280, 800, 375, 320 px: không khung nào tràn; màn hẹp thì ô co lại, 320 px còn 30 đến 36 px mỗi ô.

## Ngày đầu tuần (27/12/2026, Claude tự duyệt theo A13)

- `weekStartsOn` (0 đến 6, mặc định 1): lịch ở mọi khung, cùng khoảng This week, Last week. Khoảng tự viết nhận ngày đầu tuần ở tham số thứ hai: `range(today, weekStartsOn)`.
- Chữ số và tên tháng theo ngôn ngữ: calendar.md.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Lịch đang mở (khung nổi, hộp thoại, ngăn kéo trên điện thoại) không in, trang phía sau vẫn in đủ: người in cần ô ngày đã chọn, không cần lịch.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref`, `onBlur` ở nút mở; đang chọn trong lịch chưa tính là rời ô. `value`, `defaultValue` một ngày nhận `null`: chưa có ngày.
- Cỡ mặc định vẫn là `xs`: đứng cạnh Input trong form thì đặt `size="md"`.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
