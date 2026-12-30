# Select: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Select 3281:377673](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3281-377673) (336 biến thể) và [.Select menu item 3281:380429](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3281-380429) (144) ngày 16/12/2026. Thuộc tính Figma: `size` xs · sm · md · lg; `type` default · badge · icon-leading · country · integration · avatar-leading · dot-leading; `invalid`; `state` placeholder · filled · hover · focused · open · disabled · read-only; `showLabel`, `showHint`, `showDescription` + `description`, `value`, `placeholder`, `icon`, `showScrollBar`. Menu item: `size` sm · md · lg, `selected`, `type`, `state` default · hover · focused · disabled, `label`, `description`, `showDescription`, `icon`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 6 hàng https://claude.ai/artifact/2ENnTyfEHH8vvnBmP9QRKx: khớp kích thước mọi hàng; lệch nhỏ: mũi tên là chevron-down vì bộ icon chưa có chevron-down-small, thanh cuộn của trình duyệt thay thanh cuộn vẽ riêng, chấm dot-leading theo màu Dot success); code từ 16/12/2026, `registry/healing/ui/select.tsx`, trang `/docs/components/select`.** Trang so sánh 11 mục: https://claude.ai/artifact/Qh6zTjaDgFE53AG5XPUCUm.

Nguồn: shadcn bản Base UI (`select.tsx`: Select là Root, SelectTrigger size sm · default, SelectValue, SelectContent alignItemWithTrigger true, SelectItem, SelectGroup, SelectLabel, SelectSeparator, SelectScrollUp/DownButton), docs Base UI Select (Root `items`, `readOnly`; Trigger, Value, Icon, Portal, Positioner, Popup, List, Item, ItemText, ItemIndicator, Group, GroupLabel, Separator).

## Số đo Figma

Ô giống Input: cao 32, 36, 40, 44; padding trên dưới 6, 8, 8, 10; trái 8, 12, 12, 12; phải 8, 10, 12, 12; Text sm (xs, sm), md (md, lg); radius-md; bg-primary, viền 1 px border-control, shadow-xs; hover border-control_hover; focused, open viền 2 px border-brand (focused thêm focus ring, open chỉ shadow-xs); lỗi border-error + icon circle-warning 16 fg-error-secondary trước mũi tên; disabled ô mờ 50%; read-only bg-secondary, không bóng. Mũi tên chevron-down-small 16 (lg 20) fg-quaternary. Giá trị và chữ phụ (text-tertiary) cách 6; phần đầu (icon 20, Dot md, avatar, cờ, integration 24) cách 8. Nhãn Label sm cách ô 6.

Menu: cách ô 4, rộng 320 (bằng ô), cao tối đa 224 (xs, sm), 256 (md), 320 (lg); lùi 4 (xs, sm) hoặc 6 (md, lg), bo radius-lg hoặc radius-xl; bg-primary, viền border-secondary_alt, shadow-lg; thanh cuộn vẽ riêng. Dòng: ô xs, sm dùng dòng sm (36, Text sm); md dòng md (40, Text md); lg dòng lg (44, padding 10 / 10 / 10 / 8); padding 8, bo radius-sm, cách 8; hover bg-primary_hover; focused thêm viền trong 2 px focus-ring; selected nền bg-primary_hover và check 16 fg-brand-primary bên phải; disabled mờ 50%.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên, phần con | Select, Trigger, Value, Content, Item, Group, Label, Separator, ScrollUp/Down | Select, .Select menu item | Giữ tên shadcn. Bỏ ScrollUp/DownButton (menu cuộn bằng thanh cuộn như Figma). |
| 2 | Cỡ | size sm · default ở Trigger | size xs · sm · md · lg cho ô và menu | `size` ở `Select` (ô và menu cùng cỡ, qua context), 4 cỡ như Input. Khác shadcn vì menu cũng đổi cỡ theo ô. |
| 3 | Vị trí menu | đè lên ô (alignItemWithTrigger true) | mở dưới ô, cách 4, rộng bằng ô | `alignItemWithTrigger` mặc định false, `sideOffset` 4, rộng `--anchor-width`. Vẫn bật lại được. |
| 4 | Ô | w-fit, style shadcn | như Input | Cùng viền, nền, bóng, focus, lỗi, khoá, chỉ đọc với Input; rộng 100% khung cha. Đang mở chỉ viền brand 2 px (không focus ring). |
| 5 | Nhãn, gợi ý | Field bên ngoài | showLabel, showHint (nested Label, Hint) | Field, FieldLabel, FieldDescription, FieldError bên ngoài như Input; Field invalid làm ô lỗi và hiện icon. |
| 6 | type | không có | 7 loại phần đầu | Nội dung tự do: icon, Dot đặt trước chữ trong SelectItem; SelectValue nhận hàm để hiện giống vậy trong ô. Avatar xs đặt trước tên (aria-hidden, tên đã có bằng chữ); cờ, logo integration là hình tự chọn. type badge ở Figma hiện như default. |
| 7 | Chữ phụ | không có | showDescription, description | `SelectItem description`; trong ô dùng hàm của SelectValue. |
| 8 | Dòng | check bên phải, nền accent khi trỏ | selected nền hover + check brand; focused viền trong 2 px | Theo Figma: highlighted và selected nền bg-primary_hover; dùng phím (focus-visible) thêm viền trong 2 px focus-ring; check 16 fg-brand-primary. |
| 9 | Nhóm | Group, Label, Separator | .Select menu item type=group-label, separator (thêm 23/12/2026, CS-338) | Giữ của shadcn: SelectLabel Text xs Semibold text-tertiary, SelectSeparator 1 px border-secondary. Figma vẽ theo code. |
| 10 | Chỉ đọc | | read-only: nền xám, không bóng | Base UI readOnly: menu mở xem được, không đổi được. |
| 11 | Thanh cuộn | trình duyệt | showScrollBar, thanh vẽ riêng | Thanh cuộn mảnh của trình duyệt (scrollbar-width thin); không vẽ riêng vì khác hệ điều hành. |
| 12 | Danh sách trống | không có | .Select menu item type=empty (thêm 26/12/2026, CS-349) | Chưa có lựa chọn nào (đang tải, danh sách rỗng): một dòng "No options" text-tertiary, `role="status"`, đổi chữ qua `LabelsProvider`. Figma vẽ theo code. |

## Prop

| Figma | Code |
|---|---|
| `size` | `Select size` |
| `state` placeholder, filled | `SelectValue placeholder`, giá trị chọn |
| `state` hover, focused, open | tương tác |
| `state` disabled, read-only | `Select disabled`, `readOnly` |
| `invalid` | `Field invalid` (hoặc aria-invalid trên SelectTrigger) |
| `showLabel`, `showHint` | `FieldLabel`, `FieldDescription` |
| `value`, `description`, `showDescription` | nhãn của dòng, `SelectItem description` |
| `type`, `icon` | children của SelectItem, hàm children của SelectValue |
| `showScrollBar` | tự có khi menu dài |

## Biến thể trigger (17/12/2026, Claude tự duyệt theo A13)

Đọc [Inline select 14485:92421](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14485-92421) và [Compact select 14485:92143](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14485-92143). Bảng mapping gộp thành `variant` của `SelectTrigger` (chỉ khác hình trigger; menu, phím, ARIA như Select).

| Figma | Code | Đo |
|---|---|---|
| Inline select size sm · md | `variant="inline"`, `size` sm · md ở Select | cao 20 Text sm (icon 16, khe 4) · 24 Text md (icon 20, khe 6); chevron 16 (sm) · 20 (md) fg-quaternary, hover fg-quaternary_hover, mở chevron quay lên (Figma chevron-up, vẫn fg-quaternary); focused bg-primary + focus-ring góc vuông; disabled mờ 50%, chữ text-placeholder |
| Compact select size xs · sm · md | `variant="compact"`, `size` xs · sm · md | cao 32, 36, 40; đệm 6, 8, 10 (chỉ chữ: trái 10, 12, 12); khe 2, 4, 4; bo 8, 8, 10; icon, chevron 20; hover bg-primary_hover + border-control_hover; focused focus-ring; invalid chỉ viền border-error; đã chọn icon fg-primary; mở chevron quay lên |
| type icon · basic | icon đặt trước `SelectValue className="sr-only"` · `SelectValue` | Chỉ icon: cần aria-label, giá trị vẫn đọc qua SelectValue ẩn |
| type country | (chưa) | Chờ bộ icon cờ |
| Compact select for input | Select trong `InputGroupAddon` (trang Input group, mục Dropdown) | |

## Lên Stable (17/12/2026)

Inline select (SelectTrigger variant="inline") Stable, Claude tự duyệt theo A13. Trang so 5 trạng thái × 2 cỡ: https://claude.ai/artifact/FxMMcpM8ZKpWmLDmZwYXUA
- Sửa: chevron cỡ md 20 (trước 16); mở thì chevron quay lên, giữ fg-quaternary (trước đổi brand); vòng focus góc vuông như Figma.
- Multi-select (12206:577041) không lên Stable được bằng trang so: set vẽ ô Select có menu tìm và nút Cancel, Apply, còn code dùng Combobox multiple (gộp set chờ Linh, FB-68).

## Lên Stable (17/12/2026)

Compact select (SelectTrigger variant="compact") Stable, Claude tự duyệt theo A13. Trang so 6 trạng thái × 2 kiểu × 3 cỡ: https://claude.ai/artifact/NAcBYCYooeFo4ZsidWk7bN
- Sửa: đã chọn thì icon fg-primary (luật cũ data-filled không bắt); mở thì chevron quay lên.
- Giữ: chevron to hơn Figma vì gói icon chưa có chevron-down-small (FB-62); Figma focused vẽ chevron quay lên, code chỉ quay khi mở.

## Select menu (17/12/2026)

Select menu 14500:40322 là khung menu đang mở (slot content, thanh cuộn) dùng trong Inline select, Compact select; code là `SelectContent`. Figma bo radius-md lệch menu của Select state=open: CS-123 gắn radius-lg, FB-86. Stable cùng Select, Claude tự duyệt theo A13.

## Sửa sau Stable (23/12/2026)

- `SelectValue` là khối chữ khi chỉ có chữ nên chữ dài hiện "…"; có icon, ảnh thì vẫn là hàng khe 8. Trước đây luôn là hàng flex nên `text-overflow` không có tác dụng, chữ bị cắt ngang.

## Màu khi trỏ chuột (24/12/2026, Claude tự duyệt theo A13)

- Dòng đang chọn luôn có nền bg-primary_hover như Figma `.Select menu item` (selected=true ở mọi state). Trước đó class viết `data-selected:`, dạng ngắn của shadcn chỉ khớp giá trị `true` còn Base UI ghi giá trị rỗng, nên nền này chưa từng hiện; nay viết `data-[selected]:`.
- Ô bị khoá, chỉ đọc không đổi màu khi trỏ (`hover-off`); ô lỗi giữ viền đỏ; ô chỉ đọc đang focus giữ viền brand.

## Lựa chọn dài (25/12/2026, Claude tự duyệt theo A13)

- Lựa chọn dài xuống dòng (shadcn giữ một dòng và cắt): hai lựa chọn giống nhau ở đầu câu mà bị cắt thì không phân biệt được. Chữ phụ không vừa cùng hàng thì xuống dưới nhãn. Ô chọn vẫn một dòng có dấu ba chấm.
- Bảng chọn vẫn rộng bằng ô như Figma và shadcn.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- Chưa có lựa chọn nào thì bảng chọn hiện câu "No options" (`role="status"`, đổi qua LabelsProvider: `select.empty`). Base UI Select không có phần Empty như Combobox, shadcn mở ra một khung trống.
- Dùng CSS (`peer-empty/list`) chứ không đếm phần tử con: lựa chọn có khi nằm sâu trong component của nơi dùng.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Lựa chọn khoá không có nền khi chuột trỏ vào; đi bằng mũi tên tới thì vẫn có nền. Khác shadcn (`pointer-events-none`): giữ con trỏ `not-allowed` và chỗ cho `title` nói lý do khoá.

## Nút nhỏ, vùng bấm phủ cả thẻ (28/12/2026, Claude tự duyệt theo A13)

- Như [Menu](menu.md): nút mở có vùng bấm rộng hơn hình thì nhấn chỗ nào trong vùng đó, bảng chọn cũng mở và ở lại.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `ref`, `onBlur` đặt ở `SelectTrigger`. `onBlur` không còn chạy lúc danh sách mở ra.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- Inline select: icon đầu cũng đậm lên `fg-quaternary_hover` khi trỏ vào, như mũi tên. Compact select chưa chọn gì: như vậy.
- Cỡ: icon trước giá trị và icon trong dòng menu 16 px ở xs, sm, 20 px ở md, lg (Figma `type=icon-leading` và `.Select menu item`). Trước đây 20 px ở mọi cỡ, không ai thấy vì trang duyệt chỉ có icon ở md; nay hàng `leading` có đủ bốn cỡ. Chấm trước giá trị: `Dot size="sm"` ở xs, sm, `md` ở md, lg, do nơi dùng chọn; Select tự thêm khung 1 px mỗi bên (khung 8, 10 như `.Dot`), nên chữ đứng đúng chỗ của Figma.
