# Combobox: ánh xạ Figma, shadcn và code

Đọc [Combobox 16826:15221](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16826-15221) (`multiple` false · true, `size` xs · sm · md · lg, `invalid`, `state` placeholder · filled · hover · focused · open · disabled; showShortcut, showDescription, showCreate, showScrollBar), [Multi-select 12206:577041](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-577041) (trùng Combobox multiple theo bảng mapping), shadcn Combobox bản Base UI và Base UI Combobox ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Ô như Input: cao 32, 36, 40, 44; padding xs 6/8, sm 6/12, md 8/12, lg 10/12; bo 8; khe 8.
- Đầu ô: icon magnifier-outline 16 (xs, sm), 20 (md, lg). Cuối ô: Shortcut (chữ xs, viền, bo 2 hoặc 4).
- multiple: chip là Tag action=x-close, icon=avatar; Tag sm ở xs, sm; Tag md ở md, lg; khe 6; một dòng.
- open: danh sách cách ô 6, rộng bằng ô, lùi 4 (xs, sm) hoặc 6 (md, lg), bo 10 hoặc 12, cao 224 (xs) đến 256 (md); dòng .Select menu item cùng cỡ như Select.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Combobox | `Combobox` | `Combobox size` | size ở gốc như Select. |
| multiple | `multiple` | `multiple` + `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxValue` | |
| magnifier-outline | (không) | `ComboboxInput icon` (mặc định kính lúp) | |
| showShortcut, shortcut | (không) | `ComboboxInput shortcut` | Kbd; ẩn khi đang gõ. |
| (không) | `showTrigger` (mặc định bật), `showClear` | `showTrigger` (mặc định tắt), `showClear` | Figma không có mũi tên. |
| showDescription | (không) | `ComboboxItem description` | |
| showCreate, createLabel | (không) | ghép ComboboxItem có icon plus (demo) | Không thành prop. |
| invalid | `aria-invalid` | `aria-invalid` hoặc Field invalid | Icon cảnh báo tự hiện. |
| state open | `ComboboxContent` | `ComboboxContent` (sideOffset 6) | |
| (không) | `ComboboxEmpty`, nhóm | `ComboboxEmpty`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxSeparator` | FB-68. |
| Multi-select 12206:577041 | `ComboboxTrigger`, `ComboboxInput` trong `ComboboxContent` | `ComboboxTrigger` + `ComboboxValue placeholder max` | Cùng component, cách mở khác. Gộp set chờ Linh. |
| Multi-select value, supportingText | `ComboboxValue` | `ComboboxValue max` | "+2" chỉ để nhìn, trình đọc nghe đủ nhãn. |
| .Multi-select menu item | `ComboboxItem` | `ComboboxItem indicator="checkbox"` | Ô tick 16, lg 20; nhãn Medium; không tô nền dòng đã chọn. |
| Menu header (Search) | `ComboboxInput` trong bảng | `ComboboxInput` trong `ComboboxContent` | Cao 44, lg 48; tự bỏ khung riêng. |
| Menu footer (Cancel, Apply) | (không) | `ComboboxFooter` | Cao 56 (xs, sm), 60 (md, lg). |
| state no-results, emptyTitle, emptyDescription | `ComboboxEmpty` | `ComboboxEmpty` + `EmptyState size="xs"` | |

## Khác (có lý do)

- Không cần `useComboboxAnchor`: khung ô và khung chip là `Combobox.InputGroup` của Base UI nên danh sách tự neo và rộng bằng khung.
- Chip xuống dòng khi nhiều (Figma một dòng), để không giấu giá trị đã chọn.
- Chưa làm: Autocomplete (gõ tự do có gợi ý, Base UI Autocomplete), danh sách ảo hoá cho hàng nghìn mục.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 5 hàng: https://claude.ai/artifact/FNVc4VNqrMwd9wnZTKMJPC

- Sửa: khoảng icon kính lúp và chữ 8 như Figma (trước 12: `data-slot="combobox-input"` làm luật `pl-md` của InputGroup không bắt); icon cỡ sm 16 như Figma (trước 20).
- Thêm: `ComboboxChips shortcut` (Figma multiple có Shortcut wrapper), ẩn khi đang gõ.
- Lệch giữ lại: Figma sm placeholder và sm filled lệch nhau 4 px vị trí chữ (code theo filled); Kbd ⌘K rộng hơn 2 px; thanh cuộn của hệ điều hành thay thumb vẽ.

## Thêm ô bấm (23/12/2026)

Thanh lọc (Figma Filter bar) dùng Multi-select: ô bấm như Select, bảng có ô tìm, ô tick, Cancel và Apply. Code trước chỉ có ô gõ, nên thêm `ComboboxTrigger` (có trong shadcn), `ComboboxFooter`, `ComboboxItem indicator`, `ComboboxValue max`. Đo từ Figma, khớp ở cả 4 cỡ: bảng cao tối đa 372, 372, 408, 472; ô tìm 44, 44, 44, 48; chân bảng 56, 56, 60, 60; cách ô bấm 4 (ô gõ vẫn 6).

- Khác Figma có lý do: Figma ghi Space chọn dòng; focus nằm trong ô tìm nên Space gõ dấu cách, Enter chọn hoặc bỏ dòng đang trỏ.
- Trỏ dòng bằng phím hiện thêm viền trong 2 px focus-ring (Figma `.Multi-select menu item` và `.Select menu item` state=focused); trước chỉ đổi nền, rất khó thấy. Áp dụng cho mọi Combobox.
- Tên của ô tìm: `aria-label` của nó, không có thì nhãn của Field, không có Field thì placeholder. Base UI gắn nhãn của Field lên cả ô tìm và nhãn đó thắng `aria-label`, nên nơi dùng đặt tên riêng thì bỏ nhãn đó đi (29/12/2026). Bảng nổi luôn mang nhãn của Field.
- Áp dụng và Huỷ là việc của nơi dùng: giữ một bản nháp, mở bảng thì chép giá trị đang dùng, chỉ Áp dụng mới ghi lại (mẫu "Ô bấm, ô tìm trong bảng").

## Phím Esc và nối với Input group (23/12/2026)

- Base UI xoá chữ và mọi giá trị đã chọn khi bấm Esc lúc danh sách đang đóng, và giữ phím không cho Dialog đóng. Healing bỏ phần đó: Esc chỉ đóng danh sách; danh sách đã đóng thì phím đi tiếp ra ngoài. Bỏ chọn bằng nút X, xoá hết chữ, hoặc Backspace trên chip. Lý do: Esc là phím "thoát", không phải "xoá" (APG cho phép xoá nhưng mất cả nhóm lựa chọn vì một phím là quá đắt).
- Ô gõ giữ `data-slot="input-group-control"` để khung Input group vẽ viền focus, lỗi, khoá như mọi ô khác (thay cho cách sửa ngày 17/12).

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Dòng đang chọn luôn có nền bg-primary_hover (Figma `.Select menu item` selected=true), viết `data-[selected]:`: cùng nguyên nhân với Select.
- Ô bị khoá, chỉ đọc không đổi màu khi trỏ (`hover-off`).

## Chọn nhiều: hàng đầu (25/12/2026, Claude tự duyệt theo A13)

- Kính lúp, phím tắt, icon lỗi canh giữa hàng đầu của ô như Figma, thẻ xuống mấy hàng cũng vậy (trước đó thấp hơn hoặc cao hơn 2 px, icon lỗi dính viền trên). Kính lúp 16 ở xs, sm; 20 ở md, lg.

## Lựa chọn dài (25/12/2026, Claude tự duyệt theo A13)

- Như [Select](select.md): lựa chọn dài xuống dòng, chữ phụ không vừa thì xuống dưới nhãn.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Lựa chọn khoá như Select: chuột trỏ vào không có nền, mũi tên tới thì có.
- Ô khoá mờ 50% một lần: thẻ của `ComboboxChips` giữ màu thường, nút X của thẻ không đổi màu khi trỏ.

## Nút nhỏ, vùng bấm phủ cả thẻ (28/12/2026, Claude tự duyệt theo A13)

- Như [Menu](menu.md), khi ô tìm nằm trong khung nổi (nút mở là một nút, không phải ô gõ) và Combobox có `modal`: lúc thả chuột, lớp chặn trang đã che nút. Không `modal` (mặc định) thì vốn đã đúng, chỗ thả vẫn là nút.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Form nhận giá trị một lần. Trước đây trong Field có `name`, ô chữ cũng mang tên đó nên form nhận thêm nhãn đang hiện.
- `ref`, `onBlur` đặt ở `ComboboxInput`, `ComboboxChipsInput` hoặc `ComboboxTrigger`, tuỳ phần nào người dùng bấm vào. Chưa chọn là `null`; `""` bị coi là đã chọn.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.

## Cỡ icon (30/12/2026, Claude tự duyệt theo A13)

- Icon trong ô bấm (`ComboboxTrigger`) và icon trong dòng danh sách 16 px ở xs, sm, 20 px ở md, lg, như Select. Trước đây 20 px ở mọi cỡ. Bảng chung: ui-rules B31.
