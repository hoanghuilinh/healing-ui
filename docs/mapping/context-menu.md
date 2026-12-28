# Context menu: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Context menu 11547:540792](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11547-540792) ngày 16/12/2026: `type` simple · advanced, `open` false · true (4 biến thể). Menu mở là khung Menu (bo 12, padding dọc 6) với Menu item size md, rộng 216 (simple) và 240 (advanced); con trỏ 20 × 20, menu cách con trỏ 10 sang phải. [Mobile context menu 18266:338] là `size="mobile"`, thẻ xem trước và nền kính xem cuối trang.

**Trạng thái: Stable (17/12/2026, Claude tự duyệt theo A13); code `registry/healing/ui/context-menu.tsx`, trang `/docs/components/context-menu`.**

Nguồn: shadcn bản Base UI (`context-menu.tsx`: ContextMenu, Trigger, Content, Item `inset` `variant`, CheckboxItem, RadioGroup, RadioItem, Label, Separator, Shortcut, Group, Sub, SubTrigger, SubContent), docs Base UI Context Menu (Root, Trigger, Portal, Positioner tại con trỏ, Popup; phần con còn lại là phần con của Menu).

| # | Mục | shadcn | Figma | Code (đề xuất, đã làm) |
|---|---|---|---|---|
| 1 | Tên | ContextMenu | Context menu | Giữ ContextMenu (bảng mapping, khớp shadcn, Base UI). |
| 2 | Phần con | ContextMenuItem… viết lại style | Menu item | Bí danh của phần con Menu (`ContextMenuItem = MenuItem`…): Base UI dùng chung Menu.Item, style một chỗ, sửa Menu là Context menu theo. Tên ContextMenu* giữ như shadcn. |
| 3 | Size | một cỡ | Menu item md | `size` sm · md ở ContextMenu như Menu; mặc định sm như Menu, ví dụ cơ bản dùng md như Figma. |
| 4 | Vị trí | tại con trỏ | cách con trỏ 10 (hình con trỏ 20) | Sát điểm bấm (Base UI, lệch vài px); 10 px trong Figma là chỗ cho hình con trỏ. |
| 5 | type | | simple, advanced | Nội dung mẫu (có icon hay không), không phải prop. |
| 6 | Bàn phím | như Base UI | Shift+F10, phím Menu (description) | Vùng bấm cần `tabIndex={0}` để nhận focus; Shift+F10, phím Menu gửi contextmenu. Ghi ở Accessibility. |
| 7 | danger, inset | variant destructive, inset | tone danger | Như Menu: `tone="danger"`, bỏ inset. |

Thêm `MENU_CONTENT_CLASS`, `MenuSizeContext` vào export của `menu.tsx` (thêm, không phá API Menu Stable) để Context menu dùng chung khung và size.

## Lên Stable (17/12/2026)

Trang so Figma và code (simple, advanced mở sẵn): https://claude.ai/artifact/P8bQi5dUcqFN5CwxzEB82w. Khớp, không đổi code. Lệch còn lại: khử răng cưa viền. Mobile context menu 18266:338 là set riêng (giai đoạn 8 Mobile), không chặn Stable. Claude tự duyệt theo A13.


## Mobile context menu (18/12/2026)

Claude tự duyệt theo A13. Figma Mobile context menu 18266:338 (kiểu iOS, nhấn giữ) là `ContextMenu size="mobile"`: rộng 250, dòng 44, icon 20 đặt cuối dòng (className ml-auto, iconPosition trailing). Base UI ContextMenu đã mở bằng nhấn giữ trên màn cảm ứng.

- Thẻ xem trước (showPreview, slot preview) và material glass: làm ngày 24/12/2026, xem dưới.
- Kiểm: test rộng 250, lề 16, dòng 44, icon 20 cách mép phải 16; ảnh chụp so bằng mắt với Figma: khớp.

## Thẻ xem trước, nền kính (24/12/2026)

Claude tự duyệt theo A13.

| Figma | Code | Ghi chú |
|---|---|---|
| showPreview, slot preview (250 × 160, bo 12, cách menu 8) | `ContextMenuContent preview={<ContextMenuPreview>…</ContextMenuPreview>}` | chỉ để nhìn (`aria-hidden`), không đặt nút bên trong; màn thấp thì thẻ co trước (160 xuống 80) rồi menu mới cuộn |
| Scrim của mẫu Message 18393:4844 | tự có khi dùng `preview` | nền tối 50% và làm mờ; dùng bg-overlay vì alpha-black-50 đổi thành trắng ở giao diện tối |
| material glass (alpha-white-80, blur 24 trong Figma) | `material="glass"` | chữ đỏ đậm hơn một bậc: nền kính lấy màu của thứ nằm sau, kiểm 4,5:1 trên cả nền đen và nền trắng |

- `ContextMenuTrigger` mặc định `tabIndex={-1}`: vùng bấm chuột phải không nhận focus thì sau khi menu mở, trình duyệt vẽ vòng focus bàn phím mỗi khi rê chuột qua dòng.
- Bản mobile (cả Menu) có viền mảnh vẽ ngoài khung: mở trên trang ở giao diện tối thì vẫn thấy mép. Figma thêm viền này ngày 25/12/2026.
- Không vẽ Reaction picker phía trên như mẫu của trang Message: đó là phần của khung chat.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.
