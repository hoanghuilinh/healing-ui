# Wheel picker: bảng ánh xạ Figma, code

Đọc [Wheel picker 14619:3196](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14619-3196) (type time-12h, date-time, duration, date, month-year; slot columns) và Wheel picker column 14619:3135 (alignment 3, value). shadcn không có; tham khảo HIG Picker, APG Spinbutton.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 18/12/2026). Figma CS-152. So ảnh Figma và code khớp; date, date-time, month-year lệch vài px vì cột rộng theo chữ dài nhất (có lý do).

## Đo từ Figma

- Khung rộng 324 (Fill), cao 176 = 5 hàng 32 + đệm trên dưới 8; đệm ngang 12. Dải chọn cao 32, bo radius-md (8), bg-tertiary, giãn hết bề ngang. Cột cách 10, căn giữa.
- Cột: 5 hàng cao 32; hàng chọn Text lg Medium, hàng khác Text md Regular; màu text-primary, mờ 100, 60, 30%.
- Căn: cột trái right, giữa center, phải left. Cột nhãn (hours, minutes) chỉ có chữ ở hàng chọn.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Wheel picker | `WheelPicker` | role group |
| `type` | cách ghép cột | mẫu trong docs |
| slot columns | children | |
| Wheel picker column | `WheelPickerColumn` | spinbutton |
| `alignment` | `align` | |
| `value` | `value`, `defaultValue` | `options` là danh sách giá trị |
| cột nhãn | `WheelPickerLabel` | aria-hidden |

## Khác có lý do

- Hàng lân cận lấy từ `options` (Figma là chữ minh hoạ sửa tay). Không vòng lặp: đầu, cuối danh sách để trống hàng lân cận như cột AM/PM của Figma.
- Cột giữ bề ngang theo chữ dài nhất để không nhảy khi đổi giá trị.
- Tương tác tự dựng (không thư viện): phím APG, cuộn chuột, vuốt dọc, bấm hàng lân cận.

## Sửa 23/12/2026

- Lăn chuột trên cột không cuộn trang theo: nghe sự kiện gốc với `passive: false` (React gắn `wheel` kiểu passive). Mỗi nấc chuột đổi một giá trị; giữ Ctrl để phóng to trang thì cột đứng yên.
- Chỉ chuột trái kéo và chọn được.

## Trượt theo tay (24/12/2026)

Claude tự duyệt theo A13. Trước đây cột nhảy từng hàng; dùng trên điện thoại (Date picker sheet) thì không giống bánh xe.

- Cột đi theo tay từng px; hất tay thì trôi tiếp tối đa 750 ms rồi dừng đúng hàng, qua hàng nào đổi giá trị hàng đó. Giữ yên rồi mới buông thì dừng ngay hàng gần nhất. Chạm vào cột đang trôi là giữ nó lại.
- Kéo quá đầu, quá cuối: cột nhích theo nhiều nhất một hàng rồi về chỗ.
- Bấm, lăn chuột, phím: giá trị đổi ngay, hình trượt 180 ms. Giảm chuyển động (`prefers-reduced-motion`): không trượt, không trôi.
- Bấm hoặc vuốt ở khoảng trống hai bên tính cho cột gần nhất. Trong Drawer, vuốt bánh xe không kéo theo cả ngăn.
- Đứng yên thì hình giống hệt trước (so từng điểm ảnh, sáng và tối).

## Trong Field (25/12/2026, Claude tự duyệt theo A13)

- Nhóm cột mang nhãn, gợi ý của Field; từng cột giữ tên riêng (Hour, Minute). `name` đặt trên từng `WheelPickerColumn`, vì nghĩa của các cột (giờ, phút, năm) do nơi dùng quyết.

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Cột xếp theo trang, vì đa số cột là chữ (tháng, buổi). Hai cột giờ và phút phải đọc 09:30: nơi dùng bọc chúng trong một thẻ `dir="ltr"`, ví dụ trong docs làm sẵn.

## Chạm vào lúc đang trôi (28/12/2026, Claude tự duyệt theo A13)

- Mỗi khung hình của cú trôi được vẽ xong ngay trong khung hình đó (`flushSync`). Trước đây React vẽ sau khung hình vài mili giây: ngón tay chạm vào đúng khoảng đó thì cột nhớ chỗ cũ, giữ ở 32, thả ra lùi về 31. Tìm ra từ một ca đỏ chập chờn trên WebKit của CI; đo trên Chromium: 3 trên 14 khung hình bị, sửa xong 0 trên 14.

## Kéo trên Safari (27/12/2026, Claude tự duyệt theo A13)

- Kéo cột không bôi đen chữ xung quanh (`holdPointer` của `lib/hold-pointer`, lý do ở `docs/ui-rules.md` mục B23).
- Cột bị ép hẹp: giá trị đang chọn cắt ở cuối chữ, kể cả chữ khác chiều trang (`dir="auto"`). Hàng lân cận vẽ bằng `::before`, không đặt được `dir`, nên trên Safari chúng bị cắt ở đầu chữ; chỉ là hàng trang trí, chấp nhận.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref`, `onBlur` ở `WheelPicker` (khung), giá trị ở từng `WheelPickerColumn`. Rời ô trong Field không còn gây lỗi JavaScript (Base UI hỏi `validity` ở phần tử không có).
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
