# Number input: ánh xạ Figma, Base UI và code

Đọc [Number input 16821:36515](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16821-36515) (`controls` horizontal · vertical, `size` xs · sm · md · lg, `invalid`, `state` placeholder · filled · hover · focused · disabled · read-only; showLabel, showHint) và Base UI NumberField ngày 17/12/2026. shadcn không có (chỉ Input type number). Claude tự duyệt theo A13.

## Đo từ Figma

- Khung như Input: cao 32, 36, 40, 44; bg-primary, viền 1 border-control, shadow-xs, bo 8; hover border-control_hover; focused viền 2 border-brand, focus-ring-shadow-xs; invalid border-error; disabled mờ 50%; read-only nền bg-secondary.
- horizontal: Icon button tertiary cùng size hai bên (vuông 32 đến 44, icon minus, plus 16 ở xs, 20 ở sm, md, lg, fg-quaternary); số căn giữa, chữ Text sm (xs, sm) hoặc Text md (md, lg).
- vertical: số căn trái, padding như Input; cột mũi tên rộng 28 (lg 30), viền trái border-control, hai nút chia đôi, ngăn bằng viền; icon chevron-up-small, chevron-down-small 12 (lg 14), quay vào vạch ngăn: cách giữa vạch 2 px (lg 4).

## Ánh xạ

| Figma | Base UI | Code | Ghi chú |
|---|---|---|---|
| Number input | `NumberField.Root`, `Group`, `Input`, `Increment`, `Decrement` | `NumberInput` | Một component gọn. |
| controls | (ghép tay) | `controls` | |
| size | | `size` | |
| invalid | Field invalid | `invalid`, hoặc Field invalid | |
| state read-only, disabled | `readOnly`, `disabled` | như Base UI | |
| showLabel, showHint | Field | `Field`, `FieldLabel`, `FieldDescription`, `FieldError` | Như Input. |

## Khác (có lý do)

- A11y của Figma ghi role spinbutton; Base UI dùng ô textbox có aria-roledescription "Number field" (đọc đúng số đã định dạng như 150.000 ₫), phím mũi tên, Page Up, Down, Home, End vẫn như spinbutton. Giữ theo Base UI (code quyết hành vi).
- Nút − và + mặc định tên Decrease, Increase; đổi bằng `decrementLabel`, `incrementLabel` hoặc LabelsProvider (nhóm `number-input`, cả câu tả vai trò của ô). `locale` theo LabelsProvider, rồi en-US.
- Mũi tên dùng chevron-up, chevron-down thường cỡ 12 (14 ở lg) vì gói icon chưa có bản small (FB-62).

- `aria-label`, `aria-labelledby`, `aria-describedby` đặt thẳng lên `NumberInput` tới ô gõ (25/12/2026; trước đó nằm ở khung ngoài nên ô không có tên). `inputProps` vẫn dùng cho thuộc tính khác của ô.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (16 hàng, 64 mẫu): https://claude.ai/artifact/AL4Lj5nb5reL5UnVeLLD4r
- Sửa: cột mũi tên (controls vertical) giữ viền border-control khi lỗi và khi focus như Figma (trước tô đỏ khi lỗi); hover thì viền cột và đường ngăn đổi border-control_hover cùng khung.
- Lệch giữ: khe trắng trong vòng focus Chrome vẽ hơi xanh 1 px (cùng token với Input); đường ngăn hai mũi tên Figma nhạt hơn do vector nét giữa rơi nửa pixel.

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Ô lỗi nằm trong Field lỗi giữ viền đỏ khi trỏ vào (trước đổi sang xám); ô bị khoá, chỉ đọc không đổi màu, kể cả nút tăng giảm và đường ngăn.
- Ô bị khoá mờ 50% một lần: nút tăng giảm và placeholder bên trong giữ màu thường như Figma (26/12/2026; trước đó hai nút vừa mờ vừa đổi sang fg-disabled nên gần như mất hẳn).

## Giữ focus (26/12/2026, Claude tự duyệt theo A13)

- Hai nút tăng giảm vẽ bằng `ButtonRoot`: trình đọc màn hình đứng ở nút, bấm tới `min`, `max` thì nút khoá mà focus không rơi. Bàn phím không dừng ở hai nút này, mũi tên lên xuống trong ô làm cùng việc.

## Khung nổi đóng lúc đang gõ dở (27/12/2026, Claude tự duyệt theo A13)

- Đang gõ dở trong ô nằm ở Popover, Dialog, Drawer mà bấm Esc: chữ gõ dở bỏ đi, giá trị giữ nguyên, ở mọi trình duyệt. Trước đó trên Safari ô tự ghi (`leftByClosing` của `lib/field-scope`, lý do ở `docs/ui-rules.md` mục B23).

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Chưa có số là `null`; `""` hiện thành 0.
- Gõ dở mà form nhập lại bằng `form.reset()` lúc con trỏ còn trong ô: số về đầu, chữ gõ dở bỏ. Ô số của Base UI không nhận giá trị từ ngoài khi đang gõ, nên component dựng lại ô (`useFreshInput`).
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
