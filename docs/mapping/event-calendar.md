# Event calendar: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Figma: Event calendar 8022:24550 (type month-view, week-view, day-view, agenda-view; breakpoint desktop, mobile). shadcn không có component này.

| Figma | Code | Ghi chú |
|---|---|---|
| type month-view | `view="month"` | Ô 183×157 ở 1280, tối đa 3 chip, `+N more` mở Popover |
| type agenda-view | `view="agenda"` | 30 ngày từ ngày đang xem, chỉ ngày có sự kiện; cột ngày rộng 160 như Figma, tên thứ dài hơn thì cả danh sách rộng thêm theo (28/12/2026) |
| type week-view | `view="week"` | Lưới giờ 96 mỗi giờ (ô 30 phút 48), cột giờ 72, tiêu đề cột 40, hàng All day; mobile 3 ngày |
| type day-view | `view="day"` | Desktop cột phải 328 (lịch nhỏ, slot `aside`); mobile dải 7 ngày |
| .Calendar time marker | vạch giờ (`now`) | Desktop chữ giờ ở cột giờ; mobile chỉ ở cột hôm nay |
| showAllDay | `allDay` của sự kiện | Hàng All day chỉ hiện khi có sự kiện cả ngày |
| breakpoint desktop, mobile | Tự theo bề ngang | Màn dưới 1024, hoặc khung lịch hẹp hơn 640, dùng bố cục mobile (chấm màu, danh sách ngày chọn) |
| .Calendar header | header | Date icon (desktop), tháng, badge Week N, ButtonGroup, SegmentedControl, Add event, tìm |
| .Calendar event/Month view: color, showDot, selected | `color`, `dot`, `selectedEventId` | Chip utility 50/200/700; chọn nền 700 |
| .Calendar agenda item | mục agenda | Cột giờ, thanh màu, tên, mô tả, `attendees` |

## Lên Stable (22/12/2026)

So ảnh 4 view (day, week, month, agenda): khớp. Khung hẹp thì đầu trang xuống dòng, giờ trong chip tháng ẩn.

## Viền focus (23/12/2026)

Vùng cuộn của lưới giờ có vòng trong 2 px, vẽ ở lớp trên cùng của khung bọc: cột giờ và sự kiện không che cạnh nào.

## Bố cục theo khung, chữ dài (25/12/2026, Claude tự duyệt theo A13)

- Hai bố cục đều có trong HTML, CSS ẩn phần không dùng (`desktop:@[640px]/calendar`). Trước đó JavaScript chọn bố cục nên trang vẽ bản desktop trên điện thoại rồi mới nhảy sang bản mobile, và lịch đặt trong cột hẹp trên màn rộng vẫn dùng bản desktop.
- Mốc khung là 640, không phải 720: màn 1024 có sidebar còn khoảng 696 px cho lịch, vẫn đủ bảy cột.
- Đầu trang: tiêu đề và ngày không đủ một dòng thì hàng nút xuống dòng dưới. Nút tìm đứng cạnh nút Add event ở bố cục mobile như Figma.
- Tên sự kiện xuống dòng tới hết chiều cao ô; ô rộng dưới 48 px giữ một dòng có dấu ba chấm. Dòng giờ hiện đủ hoặc ẩn hẳn, không cắt thành "9:…".
- Nhãn giờ ở cột trái ẩn khi nhãn giờ hiện tại nằm sát nó, để hai dòng chữ không đè nhau.

## Hôm nay (26/12/2026, Claude tự duyệt theo A13)

- Áp dụng chung cho Date picker, Calendar, Event calendar, Day planner, Time slot picker, Resource schedule, Gantt chart: hôm nay và giờ hiện tại đọc qua `lib/today`, theo máy người xem. Quy tắc ở `docs/ui-rules.md` mục B11.
- HTML từ máy chủ vẽ đủ khung, nút và phần theo ngày được truyền vào; phần theo hôm nay để trống đúng cỡ rồi hiện khi trang chạy. Trước đó cả component nằm trong `Suspense`: trang hiện một khung trống, nút của Date picker mờ một nhịp.
- Chấp nhận: ở view tháng trên điện thoại, ngày hôm nay có sự kiện thì phần danh sách dưới lưới cao thêm khi trang chạy. Truyền `date` hoặc `today` thì không có bước này.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- `views` có một view thì ẩn Segmented control. Figma vẽ đủ bốn view nên không có trường hợp này.
- `defaultView` không còn mặc định cứng: `views` không có month thì mở view đầu tiên. Trước đây `views={["week"]}` vẫn mở ở tháng, một view không có trong danh sách.

## Lịch tháng trong khung thấp trên điện thoại (29/12/2026, Claude tự duyệt theo A13)

Bản điện thoại xếp lưới ngày rồi tới danh sách sự kiện của ngày đang chọn. Khung thấp hơn tổng hai phần thì cả vùng cuộn, lưới ngày giữ đủ chiều cao (`shrink-0 grow`). Trước đó lưới bị ép, có khi còn 0 px, danh sách nằm đè lên: thấy ở ngay lịch tuần của trang docs khi đổi sang Month trên điện thoại.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Dạng danh sách: mỗi ngày là một hàng `flex` (cột ngày 160), sự kiện không bị chia đôi. Trên màn hình vẫn là lưới chung cột ngày.
- Khung có chiều cao cố định thì in đúng khoảng giờ đang thấy, nguyên một khối, cả trên giấy ngang. Thêm `print:h-auto` cho khung cha để in cả ngày.
- Lưới giờ (tuần, ngày) là hàng `flex` trên giấy thay cho lưới một hàng: Firefox đẩy cả hàng lưới sang tờ sau, khung thì đứng yên, nên trên giấy ngang chỉ còn chưa đầy hai giờ. Cột ngày vẫn thẳng với tên ngày (test đo ở cả hai dạng). Cột bên của lịch ngày là `print:overflow-clip`.
- Lịch tháng đi cùng tiêu đề của nó, một tuần không bị chia đôi giữa hai tờ. Trên giấy ngang lưới tháng chia được giữa hai tuần, vì cả tháng cao hơn tờ giấy.
- Khung không có chiều cao cố định (dạng danh sách, tháng) thì tự mở, chia được sang nhiều tờ: ngay trước khi in, lịch ghi `data-print-fit="true"` nếu không giấu gì.
