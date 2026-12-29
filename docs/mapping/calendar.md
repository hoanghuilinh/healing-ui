# Calendar: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Nguồn: Figma .Date picker calendar 19019:23156, .Date picker cell 7365:57922, Month year selector 14008:26063, Month year selector button 19019:22989; shadcn Calendar (bản Base UI, dựng trên react-day-picker); APG Date Picker Dialog (lưới ngày).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `mode="single"` · `"multiple"` · `"range"` | ngày chọn, hai đầu khoảng (type selected), ngày trong khoảng (type active, connector) | `mode` single (mặc định), multiple, range | Figma chưa vẽ multiple: mỗi ngày dùng hình ngày chọn của single |
| `selected`, `onSelect` | | Giống; multiple là `Date[]` xếp theo ngày, range là `{ from, to }` | Range: bấm lần hai trước ngày đầu thì đảo |
| `max` | | `max` (chỉ multiple) | Đủ thì khoá ngày khác; react-day-picker bỏ hết lựa chọn cũ, dễ mất công chọn |
| `month`, `defaultMonth`, `onMonthChange` | header interactive | Giống | |
| `numberOfMonths` | dual-dates: hai lịch cạnh nhau, lịch trái không có nút tới, lịch phải không có nút lùi; sheet range: các tháng xếp dọc | `numberOfMonths`, số bất kỳ | Chỗ nút ẩn giữ trống để tiêu đề căn giữa. Xếp dọc: `header="static"`, `className="flex-col gap-3xl"` |
| `captionLayout="dropdown"` | Month year selector (hai nút, mở lưới hoặc listbox) | Luôn có: hai Select (listbox) tháng, năm; `onPeriodClick` thì là nút, nơi dùng mở bộ chọn của mình | Figma desktop mở lưới tháng, năm (.Date picker period grid); code dùng listbox như dòng A11y của Figma |
| `startMonth` · `endMonth` | | `fromYear` · `toYear` | Giới hạn thật: nút tháng khoá ở hai đầu (vẫn giữ focus), phím không đi quá |
| `disabled` (matcher) | state disabled (chữ mờ) | `disabled: (date) => boolean` | aria-disabled, vẫn nhận focus để đi bằng phím |
| `weekStartsOn` | Mo đầu tuần | `weekStartsOn` 0 đến 6, mặc định 1 (Thứ hai) | Số như react-day-picker, date-fns; shadcn mặc định Chủ nhật |
| `showOutsideDays` | ngày tháng khác hiện mờ 50% (state disabled) | Luôn hiện, mờ, không bấm được | |
| `buttonVariant` | | (không có) | Nút tháng cố định Button utility tertiary |
| (không có) | size sm (ô 32) · md (ô 40) | `size` mặc định md | sm: nút tháng, năm đệm 6, cách 2 để "September 2026" vừa 224 px (Figma cùng số đo từ CS-336) |
| `locale` (date-fns) | | `locale` chuỗi Intl; mặc định theo LabelsProvider, rồi en-US | Không cần date-fns. Thứ, tháng, thứ tự năm tháng theo ngôn ngữ (ja, zh: năm trước) |
| (không có) | hôm nay: nền bg-secondary, viền border-brand | `today` (mặc định ngày trên máy người xem, qua nửa đêm thì đổi) | Prop để demo, test cố định ngày. HTML từ máy chủ chưa biết hôm nay: lịch có tháng truyền vào thì đủ số ngày, chỉ thiếu viền hôm nay; không có thì khung trống đúng cỡ |
| (không có) | showActiveDot (chấm sự kiện) | `hasEvent: (date) => boolean` | Chấm 5; tên ngày đọc thêm "has events" |
| `components={{ DayButton }}`, `<CalendarDayButton>` | | `dayContent: (date) => ReactNode` | Một dòng Text xs dưới số ngày; nơi dùng chỉ viết phần thêm vào, nút ngày giữ nguyên trạng thái, phím, tên đọc |
| `showWeekNumber` | | `showWeekNumber` | Thứ hai: ISO 8601 · ngày khác: tuần có ngày 1/1 là tuần 1 (Mỹ, Ai Cập) |
| `numerals` (react-day-picker) | | theo `locale` | "ar-EG" viết ٢٠٢٦, "ar-EG-u-nu-latn" viết 2026 |
| `[--cell-size:--spacing(12)]` | ô 40 · 32 | Giống: biến `--cell-size` | Bề rộng tháng bằng cỡ ô nhân số cột |
| (không có) | header interactive · static | `header` mặc định interactive | static: chỉ tên tháng, md semibold |
| [A11y] | grid, columnheader có abbr, gridcell aria-selected, aria-current=date; mũi tên, PageUp/Down, Shift, Home/End; một ô tabindex 0 | Giống | Tiêu đề tháng ẩn (aria-live polite) làm tên lưới |

## Lên Stable (22/12/2026)

So ảnh 4 biến thể .Date picker calendar: khớp. Bổ sung hai phần trước đây thiếu: chấm sự kiện (`hasEvent`), `header="static"`.

## Nhiều ngày, nhiều tháng, khoảng năm (24/12/2026)

Claude tự duyệt theo A13.

- `mode="multiple"`: bấm lại ngày đang chọn để bỏ; `onSelect` trả danh sách đã xếp. Không làm "Date picker nhiều ngày" hay `mode="month"`: cần trong khung nổi thì đặt Calendar vào Popover, chưa có màn hình nào của Figma dùng.
- Tên đọc của ngày chọn, ngày trong khoảng thêm ", selected": focus nằm trên nút, còn `aria-selected` nằm trên ô, không phải trình đọc nào cũng đọc.
- `fromYear`, `toYear` trước đây chỉ thu danh sách năm, nút tháng và phím vẫn đi ra ngoài: nay là giới hạn thật. Tháng đang hiện nằm ngoài khoảng (giá trị cũ) thì khoảng nới tới năm đó, lịch không trống.
- Từ ba tháng tĩnh trở lên coi là danh sách cuộn: mỗi tháng giữ nguyên phần tử khi nơi dùng đổi `month` (focus không mất), không đọc tên tháng mỗi lần cuộn.
- Giá trị kèm giờ không làm lệch dải khoảng ngày: mọi phép so chỉ theo ngày.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- `name`: gửi "2026-10-08"; chọn nhiều thì cách nhau dấu phẩy; khoảng là "2026-10-08/2026-10-12".
- `required` (trong Field): báo lỗi khi chưa chọn; khoảng mới có ngày đầu thì nhắc "Select end date".
- Field khoá thì khoá cả ngày, nút tháng và ô chọn tháng năm.

## Khung hẹp (25/12/2026, Claude tự duyệt theo A13)

- Ô ngày rộng một phần bảy tháng (40 và 32 như Figma khi đủ chỗ), khung hẹp hơn thì co lại mà vẫn tròn. Trước đó ô cứng 40: Date picker trên màn 320 px bị cắt mất cột Chủ nhật và nút tháng sau, không cuộn tới được.
- Nhiều tháng cạnh nhau không đủ chỗ thì xếp dọc, như shadcn.
- `tests/reflow.spec.ts` mở mọi khung nổi của trang docs ở 320 px, báo khung ra ngoài màn và chữ bị cắt.

## Số tuần, nội dung riêng trong ô ngày (26/12/2026, Claude tự duyệt theo A13)

Hai phần shadcn có mà Healing còn thiếu, hình theo lịch sẵn có. Figma vẽ cùng ngày (CS-349): `.Date picker calendar` 19019:23156 có `weekNumbers`, `dayContent`; `.Date picker cell` 7365:57922 có `dayContent` và chữ `content`.

- `showWeekNumber`: cột đầu mỗi hàng, Text xs màu text-quaternary như nhãn giờ của Event calendar, tiêu đề cột chỉ để đọc ("Week"). Tuần nằm hẳn ở tháng sau thì mờ và ẩn với trình đọc màn hình như các ngày của nó. Hàm `weekOfYear` nằm ở `lib/time`, đối chiếu với cách đếm khác trên 70 năm không lệch ngày nào.
- Event calendar dùng chung hàm đó: `weekStartsOn={0}` thì nhãn "Week 41" đếm theo tuần đang vẽ. Trước đây luôn đếm theo ISO, nên ngày Chủ nhật mang số của tuần trước.
- `dayContent`: ô 48 (sm 40), bo 10 thay vì tròn vì chữ hai dòng không vừa hình tròn; dải khoảng ngày bo cùng góc. Mọi ô chừa sẵn một dòng nên số ngày thẳng hàng cả khi ngày đó không có nội dung. Chấm sự kiện chuyển lên góc trên.
- Ngày đang chọn: nội dung theo màu chữ trên nền brand, kể cả chữ nơi dùng tự tô màu (chữ xanh lá trên nền brand không đọc được).
- Tên đọc: tên ngày, trạng thái, rồi tới nội dung. Vì vậy nút không còn `aria-label` mà ghép từ chữ ẩn và nội dung.
- Date picker truyền cả hai xuống lịch; khung nổi, hai lịch của khoảng ngày và sheet tự rộng theo.

## Chữ số, tên tháng, ngày đầu tuần theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

- Số ngày, số tuần viết bằng chữ số của `locale` như tên tháng và năm. Trước đây "ar-EG" có năm ٢٠٢٦ cạnh các ngày 1, 2, 3. Dự án muốn 0 đến 9 thì truyền "ar-EG-u-nu-latn".
- Tên tháng, năm luôn là dương lịch (`dateLocale` trong `lib/time`): "fa-IR" theo mặc định của Intl đọc tháng Mehr 1405 trên đầu các ô của tháng 10/2026. Lịch Thái, Nhật chỉ đếm năm khác nên giữ cách viết của ngôn ngữ. Lưới ngày theo lịch Ba Tư hay Hồi giáo chưa có.
- `weekStartsOn` nhận mọi ngày: tuần ở Ai Cập, Iran bắt đầu Thứ bảy. Không tự suy từ `locale`: hàm của trình duyệt (`getWeekInfo`) chưa có ở mọi bản đang hỗ trợ (Firefox từ 153, Safari từ 17), và một ngôn ngữ dùng ở nhiều nước (tiếng Ả Rập: Ai Cập Thứ bảy, Ả Rập Xê Út Chủ nhật, Maroc Thứ hai).
- Áp dụng cho cả Date picker, Event calendar, Day planner, Time slot picker, Resource schedule, Gantt chart, Calendar heatmap.

## Ngày tới bằng bàn phím luôn hiện trọn (27/12/2026, Claude tự duyệt theo A13)

- Firefox và Safari không cuộn tới phần tử đã lộ một phần, nên ở màn hình thấp ngày của hàng cuối nằm dưới chân của Date picker. Nay ngày vừa nhận focus tự cuộn vào hẳn vùng thấy được; Chrome vốn đã làm vậy.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Mỗi tháng là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `onBlur` chạy một lần, khi rời cả lịch; trước đây chạy mỗi lần đổi ngày. `ref.focus()` đưa con trỏ vào ngày đang chọn, chưa chọn thì vào hôm nay.
- `selected` (chọn một ngày) nhận `null`. `disabled` nhận `true` để khoá cả lịch.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
