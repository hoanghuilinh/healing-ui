# Input group: bảng ánh xạ (A11 bước 1 đến 3)

Đọc 8 type có phần đi kèm của [Input 1090:57817](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1090-57817) ngày 14/12/2026 (type default là `Input`, đã code). Thuộc tính Figma liên quan: `type` password · payment-input · phone-number · leading-dropdown · leading-text · trailing-button · trailing-dropdown · search; `showIconLeading` + `icon`, `leadingText`, `leadingDropdownValue`, `trailingDropdownValue`, `showClear`, `showCharacterCounter` + `counter`, `showShortcut` + `shortcut`, `showInputHelpIcon`, slot `trailing`.

**Trạng thái: đã code (Aligned, 14/12/2026), `registry/healing/ui/input-group.tsx`, trang `/docs/components/input-group`.** Linh duyệt trang so sánh "Field và Input group" 14/12/2026 (16 mục; mục 1 đến 9 là Field, đã code ở PR #47; mục 10 đến 16 dưới đây). Trang so sánh là artifact riêng của tài khoản cũ: https://claude.ai/artifact/RmZXdaUEpCMVrGbLbotEkS. Nội dung đã duyệt chép đủ ở đây, không cần mở trang đó.

## Quyết định đã duyệt (mục 10 đến 16)

| # | Mục | Quyết định |
|---|---|---|
| 10 | Cấu trúc | Như shadcn: `InputGroup` vẽ viền, bóng, vòng focus (chung token với Input; focus bằng `has-[:focus]`), Input bên trong bỏ viền. Đủ 6 phần: `InputGroup`, `InputGroupInput`, `InputGroupTextarea`, `InputGroupAddon` (align inline-start · inline-end · block-start · block-end), `InputGroupText`, `InputGroupButton`. `size` đặt ở InputGroup (xs đến lg như Input) truyền xuống ô, chữ, nút. Một component cho cả 8 type (type nào cũng là ghép addon). |
| 11 | Icon, chữ đầu cuối | Icon: `<InputGroupAddon><MagnifierIcon /></InputGroupAddon>`, icon HL 16 (xs, sm) hoặc 20 (md, lg), màu `fg-quaternary`, aria-hidden. leading-text: `InputGroupText` trong addon `variant="segment"` (vạch ngăn và nền như Figma). payment-input là ví dụ trong docs (icon thẻ), không thành prop. |
| 12 | Nút trong ô | `InputGroupButton` là Button hoặc Icon button của Healing, size tự theo InputGroup. Hai kiểu: nút nằm trong ô (hierarchy tertiary) và nút dính cạnh phải (`variant="segment"`, như Figma trailing-button). |
| 13 | Password, search | Ô mật khẩu có thước đo và ô tìm kiếm đầy đủ là component riêng: Password input, Search bar. Input group giữ hai ví dụ ghép tay. Nút mắt: Icon button `aria-pressed`, tên "Show password", icon eye, eye-slash. search: `type="search"`, nút xoá là Icon button chỉ hiện khi có chữ. Phím tắt đặt Kbd trong InputGroupText. |
| 14 | Dropdown, số điện thoại | leading-dropdown, trailing-dropdown, phone-number để sau khi có Select: lúc đó thêm ví dụ, không đổi API. **Đã làm 16/12/2026 (Claude tự duyệt theo A13):** Select đặt trong InputGroupAddon; nhóm tự bỏ viền, nền, bóng, padding ô Select, chữ text-tertiary cách mũi tên 2, mũi tên 12 (xs, sm) hoặc 16; phím focus vào Select thì khung viền brand. Không thêm phần con. Bọc Field được từ 25/12/2026: nhãn, gợi ý, lỗi, giá trị của Field thuộc về ô gõ, Select giữ tên và giá trị riêng ([field.md](field.md)). phone-number Figma chỉ có cờ: bộ icon chưa có cờ nên ví dụ dùng dropdown mã vùng. |
| 15 | Nút xoá, bộ đếm, Help icon | Nút xoá: ví dụ dùng InputGroupButton (mục 13). Bộ đếm ký tự: ở hàng gợi ý của Field, không nằm trong ô; chỗ bên phải là prop `aside` của `FieldDescription`, `FieldError`; `aria-live="polite"` khi gần chạm giới hạn. Help icon trong ô: `InputGroupButton` mở Popover có `openOnHover` (trước 26/12/2026 là `tooltip`, không mở được bằng chạm). |
| 16 | Lỗi | InputGroup đổi viền, vòng focus khi ô bên trong có `aria-invalid` hoặc Field lỗi, như Input. Icon circle-warning (`fg-error-secondary`, aria-hidden) tự hiện cuối ô khi lỗi như Figma; type password không hiện để chừa nút mắt. Lỗi vẫn đọc từ FieldError. Icon 16 px ở mọi cỡ, cách mép phải 8 (xs) hoặc 12 như Figma (25/12/2026; trước đó theo cỡ icon của nhóm nên ra 20 ở sm, md, lg). |

## Ghi chú khi code

- Input bên trong group: dùng lại `inputVariants` (registry/healing/ui/input.tsx) nhưng bỏ viền, bóng, vòng focus; group nhận các trạng thái đó (hover, focus, `aria-invalid`, `in-data-invalid`, disabled, read-only).
- Icon chỉ từ `@healing-icons/react` (đã có: `MagnifierIcon`, `EyeIcon`, `EyeSlashIcon`, `CircleXmarkIcon`, `LockIcon`, `CreditCardIcon`, `CircleWarningIcon`).
- Theo A11: code, trang `/docs/components/input-group`, `tests/input-group.spec.ts`, mục so ảnh, registry, CHANGELOG, figma-map; sau khi trang lên site: Figma dòng `Code:` cho Input (nói 8 type là Input group, link trang mới), một đợt CS.

## Đã làm khi code (14/12/2026)

- Viền vẽ ở lớp `::after` của InputGroup (nằm trên phần con), để nút segment có nền không che viền ngoài.
- Nút inline nhỏ hơn ô một bậc: ô xs, sm dùng nút 2xs (28); md dùng xs (32); lg dùng sm (36). Nút segment cùng size với ô, bỏ bóng, chỉ còn vạch ngăn trái.
- Addon không segment: ô bớt padding phía đó còn 8 px (spacing-md); addon chứa nút sát mép 4 px (spacing-xs), nên nền của nút khi trỏ vào cách đều ba mép; icon vì thế cách mép phải 10 px ở xs, sm, md, Figma 8, 12, 12 (giữ).
- Khoá: thêm prop `disabled` ở InputGroup (không có trong 16 mục; Linh duyệt 14/12/2026 qua "Duyệt tất cả theo đề xuất"): đặt `aria-disabled` cho nhóm và khoá ô, nút bên trong. Lý do: axe báo chữ trong addon của nhóm khoá thiếu tương phản; `aria-disabled` cho biết cả nhóm đang khoá (shadcn dùng `data-disabled` trên nhóm cho cùng việc).
- Icon lỗi: luôn có trong DOM, chỉ hiện khi ô có `aria-invalid` hoặc Field cha lỗi; ẩn với ô `type=password` và khi có addon block.
- InputGroupTextarea dùng chung kiểu với Textarea (`textareaVariants` kèm `bare`: bỏ viền, nền, bóng, vòng focus), từ khi có Textarea.
- `InputGroupTextarea rows` là số dòng tối thiểu, khi cần cao hơn mức tối thiểu của cỡ, như Textarea ([textarea.md](textarea.md), 26/12/2026).
- Bộ đếm ký tự (mục 15): `FieldDescription` prop `aside`, ví dụ "Bộ đếm ký tự" trên trang (aria-live polite khi còn 10 ký tự).
- Dropdown, số điện thoại: xong 16/12/2026 (mục 14). Help icon: InputGroupButton có icon circle-question mở Popover (26/12/2026; trước đó Icon button tự hiện Tooltip). Phím tắt: đã dùng Kbd (14/12/2026). Khoảng giữa phần đầu và chữ gõ như Figma từ 30/12/2026: sau icon 8; sau ô chọn 8, 8, 10, 12 theo cỡ; sau chữ như "$" 6, 6, 8, 8 (trước đó 8 ở mọi chỗ).

## Lên Stable (17/12/2026)

Trang so Figma và code 2 hàng (8 type, md, placeholder và có giá trị): https://claude.ai/artifact/XUt4abbdSAQjxZp9xFPiKC. Khớp 6/8; payment-input (Figma logo Mastercard, code icon credit-card vì chưa có bộ logo thanh toán) và phone-number (Figma cờ, code dropdown mã vùng, mục 14) là lệch đã chốt. Claude tự duyệt theo A13.

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Số điện thoại, số thẻ, địa chỉ web, tên có @: cả khung đặt `dir="ltr"`, theo hướng dẫn của Wikimedia Codex (giữ mã vùng ở chỗ cũ, giữ nguyên cách viết địa chỉ). Không tự đoán theo nội dung: khung không biết phần đầu là mã vùng hay đơn vị tiền.
- Ô rời kiểu tel, email, url, number có luật chung trong tokens (`typedNumbers`): chữ giữ thứ tự, đứng ở đầu dòng của trang.

## Màu và cỡ icon (30/12/2026, Claude tự duyệt theo A13)

- Icon fg-quaternary, 16 px ở xs, sm; 20 px ở md, lg. Icon có class cỡ riêng thì giữ cỡ đó.
- Trước đó cỡ sm để icon 20 px vì trang duyệt chỉ có cỡ md. Combobox và Time picker từng tự sửa riêng ở chỗ của mình; nay sửa ở Input group nên Password input, Date input, ô tìm trong block cũng đúng, hai chỗ vá kia bỏ đi. Trang duyệt có thêm ba hàng xs, sm, lg.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).

## Đoạn chữ ở đầu, cuối ô (30/12/2026, Claude tự duyệt theo A13)

- Đoạn chữ có nền riêng (https://, .com): đệm phía có vạch ngăn đã gồm vạch 1 px, nên bề rộng đoạn chữ và chỗ bắt đầu của ô gõ đúng như Figma.
