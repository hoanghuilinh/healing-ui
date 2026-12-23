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
