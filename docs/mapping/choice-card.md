# Choice card: ánh xạ Figma, shadcn và code

Đọc [Checkbox card 16799:809](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16799-809), [Radio card 124:2838](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=124-2838), [Switch card 17128:16341](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17128-16341) và hai set nhóm (Checkbox card group 16799:810, Radio card group 1142:87213) ngày 17/12/2026. shadcn: mục Choice Card trong docs Field (FieldLabel bọc Field). Claude tự duyệt theo A13.

## Đo từ Figma

- Thẻ: đệm 16, bo 12, nền bg-primary, viền 1 border-secondary. Chọn: viền 2 border-brand. focused: focus-ring. disabled: nền bg-disabled_subtle, viền border-disabled_subtle.
- md: khe 12 (control hoặc icon tới chữ), control 20, tiêu đề Text md Medium text-secondary, mô tả Text md text-tertiary cách 2.
- sm: control cách chữ 8, icon cách chữ 12, control 16, tiêu đề Text sm Medium, mô tả Text sm, cách 0.
- type icon-simple: Featured icon md modern gray đầu thẻ, control cuối thẻ. Switch card: switch cuối thẻ.
- Nhóm: xếp dọc, khe 12.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Checkbox card · Radio card · Switch card | FieldLabel bọc Field | `ChoiceCard control={…}` | Một component; control quyết vai trò ARIA. |
| size sm · md | (không) | `size` | Control nhận size theo thẻ nếu chưa đặt. |
| checked, state | data-checked | trạng thái của control | Viền brand qua `has-data-checked`. |
| type (icon-simple, avatar, payment-icon) | (không) | `icon` | Hàng link Default, Edit của payment-icon là `children`. |
| type icon-card | (không) | `layout="stacked"` | Đầu thẻ (icon, tiêu đề Text lg, control, kẻ dưới vẽ phía trong), thân đệm 16 (mô tả, children), `badge` góc phải thân. |
| type media | (không) | `media` | Hình trên cùng, rộng hết thẻ, cao 160 (sm 120), bo 4 (24/12/2026). |
| supporting text | FieldDescription | `description` | Nối aria-describedby. |
| Checkbox card group · Radio card group | CheckboxGroup, RadioGroup | dùng nhóm có sẵn | Không thêm component nhóm. |

## Khác (có lý do)

- Gói thành component thay vì ghép tay như shadcn: ba set Figma dùng chung một khung, ghép tay dễ lệch viền, khe.
- Nhãn phủ cả thẻ bằng lớp ::after (không bọc cả thẻ trong label) để control vẫn có tên đọc ngắn là tiêu đề.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Radio card https://claude.ai/artifact/TSDbzsX6HKSp2hUq2dKZAt; Checkbox card https://claude.ai/artifact/V1EzLPmAuU2g9j64xs7Kws
- Sửa: rê chuột lên thẻ thì control (radio, checkbox) cũng hiện hover như Figma state=hover.
- Khớp: đệm, cỡ control, viền chọn, focus, disabled. Kiểu icon-card làm ngày 18/12, media ngày 24/12.

## Lên Stable (17/12/2026)

Switch card (ChoiceCard control Switch) Stable, Claude tự duyệt theo A13. Trang so 5 trạng thái: https://claude.ai/artifact/7Lz92mEr1Q15odxPBXrdR9
- Không sửa code. Type icon-simple, avatar dùng prop icon (đã so ở Radio card).

## Thêm layout stacked và children (18/12/2026)

Claude tự duyệt theo A13 (thêm không phá API Stable). Đo Figma Radio card type icon-card: đầu thẻ đệm 12, phải 20, cao 64 (Featured icon md 40, tiêu đề 18/28), kẻ dưới stroke 1 phía trong (2 brand khi chọn); thân đệm 16, giá Display md Semibold, kỳ hạn Text md, mô tả, Badge góc phải cách mép 16 (Figma đặt tuyệt đối; code đặt trong hàng với mô tả để thẻ hẹp không đè chữ). type payment-icon: hàng link (Default, Edit) dưới mô tả cách 12, là `children` nằm trên lớp nhãn phủ nên bấm link không chọn thẻ.

## Thẻ có hình minh hoạ (24/12/2026)

Claude tự duyệt theo A13 (thêm prop, không phá API Stable). Figma Radio card và Checkbox card type=media: đệm 16, hình bo 4 nền bg-secondary cao 160 (sm 120), cách hàng chữ 12; chữ và control cách 4, control cuối hàng, mép trên ngang mép trên của tiêu đề.

- Checkbox card có type media từ 26/12/2026 (CS-347). Switch card không vẽ kiểu này (bật tắt một thiết lập ít khi có ảnh); code vẫn nhận vì cùng một khung thẻ.
- `media` nhận `img`, `video` (phủ kín khung) hoặc hình vẽ bằng phần tử (canh giữa). Bấm vào hình cũng chọn thẻ vì nhãn phủ cả thẻ.
- Hình là phần nhìn: tiêu đề và mô tả phải nói đủ lựa chọn, `alt` để trống khi hình chỉ lặp lại chữ. Hình minh hoạ màu (chọn giao diện sáng, tối) thêm `forced-color-adjust-none` để còn phân biệt được ở chế độ tương phản cao.
- Không dùng cùng layout stacked: Figma không có, và đầu thẻ của stacked đã có icon.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Đo lại từng kiểu thẻ (30/12/2026, Claude tự duyệt theo A13)

- Trang so trước đây chỉ có thẻ chữ, nên thẻ có icon, ảnh, logo thanh toán, hình và kiểu xếp dọc lệch vài px mà không ai thấy. Nay trang so có đủ các kiểu của ba set, ở cả hai cỡ.
- Control đứng đầu: giữa dòng tiêu đề. Control đứng cuối: mép trên ngang mép trên của icon hoặc tiêu đề, cách chữ 4 (Switch 12).
- Icon, ảnh, logo cách chữ 12 ở cả hai cỡ (trước cỡ sm là 8). Khung md desktop kiểu avatar, payment-icon của Figma từng vẽ 16, khung điện thoại cùng kiểu và mọi kiểu khác 12: giữ 12, Figma đã sửa theo (CS-356).
- `children` (hàng link) cách mô tả 8 ở sm, 12 ở md (trước 10).
- Kiểu xếp dọc: tiêu đề và giá `text-secondary` (trước text-primary); sm: đầu thẻ cao 56, tiêu đề Text md, giá cách mô tả 4. Điện thoại: `badge` nằm trên giá, cách 16.
