# Rating: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Rating 16521:35559, Rating input 17170:2761, Rating field 18769:2614; Ant Rate, MUI Rating. shadcn không có.

## Rating (hiển thị)

| Figma | Code | Ghi chú |
|---|---|---|
| size sm · md · lg (sao 16, 20, 24; cách 2, 2, 4) | `size` | Giống |
| type stars · compact | `type` | Giống |
| tone default (fg-rating) · neutral (fg-primary) | `tone` | Giống; sao rỗng nền bg-quaternary, viền 1 px fg-quaternary |
| value (text) + padding lớp Stars | `value` (số) | Khác có lý do: code tô theo phần trăm, Figma đặt padding tay |
| showValue | `showValue` | Giống |
| showCount + count (text) | `count` (số) | Có count thì hiện |
| [A11y] role img, aria-label câu đầy đủ | `label` (mặc định "Rated 4.3 out of 5, 2,184 reviews") | Giống |

## Rating input

| Figma | Code | Ghi chú |
|---|---|---|
| size sm · md · lg (mặc định sm) | `size` (mặc định md) | Khác có lý do: sm vùng bấm 20 px dưới 24 (WCAG 2.5.8), Figma Q77 ghi form, mobile dùng md |
| value 0 đến 5 | `value`, `defaultValue`, `onValueChange`, `max` | 0 là chưa chấm |
| state focused | vòng focus quanh nhóm (`has-focus-visible`) | Giống (Q79) |
| state disabled | `disabled` (mờ 50%), thêm `readOnly` | Giống |
| state invalid | `invalid` (viền sao rỗng border-error, aria-invalid) | Giống |
| (không có) | rê chuột xem trước mức | Thêm; đề xuất Figma vẽ state hover |

## Rating field

Không thành component: Field + FieldLabel + RatingInput + chữ diễn giải (aria-live) + FieldDescription hoặc FieldError, như các trường khác. Figma size sm dùng RatingInput md, size md dùng lg.

## Rating scale

| Figma | Code | Ghi chú |
|---|---|---|
| Rating scale type number · emoji + slot options | `RatingScale` `options` (mảng, `{ from, to }`, `"faces"`) | Khác có lý do: type chỉ đổi nội dung mặc định của slot nên thành dữ liệu |
| size xs · sm · md (ô 28, 40, 48) | `size` | Giống |
| showLabels, labelStart, labelEnd | `labelStart`, `labelEnd` (aria-describedby) | Có thì hiện |
| .Rating scale item selected, state | Radio data-checked, hover, focus-visible, disabled | Chọn như Button primary |
| showCaption, caption | `showCaptions`, `caption` (cũng là tên đọc của mặt cảm xúc) | |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Rating https://claude.ai/artifact/AGQv5L2cdMcvxv7PUaE4Ti; Rating input https://claude.ai/artifact/Cs3TB83LQRKKXy3KkzsPXc; Rating scale https://claude.ai/artifact/GaNep3JSyg3z3rwDJsZQGi
- Sửa: sao rỗng có viền 1 px fg-quaternary như Figma (Rating và RatingInput; invalid đổi màu viền sang border-error, bỏ lớp sao outline chồng); lớp rỗng của Rating cắt bỏ phần đã tô.
- Sửa (RatingScale): ô mặt cảm xúc cách 8 px; mặt thứ 5 dùng face-grin như Figma.
- Số theo `locale` (mặc định en-US như Figma: 4.5; vi-VN: 4,5). Giữ có chủ đích: viền code nằm giữa mép sao (Figma phía trong), lệch dưới 1 px.

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Mức đang chọn của Rating scale giữ nền đã chọn khi trỏ vào; thang bị khoá không đổi màu.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- Trong Field, nhãn là tên của nhóm sao. Bấm nhãn đưa focus tới sao đang chọn; trước đó bấm nhãn là chọn sao đầu tiên và mất điểm đã chấm.
- Field khoá thì sao không đổi màu khi rê chuột. Field lỗi thì viền sao rỗng đổi sang border-error.

## Chữ số theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

- Ô số của `RatingScale` hiện chữ số của ngôn ngữ, giá trị gửi đi vẫn là 0 đến 9. `numberOptions(from, to, locale)` nhận thêm ngôn ngữ, bỏ trống thì như cũ.
