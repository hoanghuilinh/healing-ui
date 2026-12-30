# Menu: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Menu 18279:2654](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18279-2654) (24 biến thể), [Menu item 11546:537565](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11546-537565) (26) và [Menu header 3281:382878](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3281-382878) (4) ngày 16/12/2026. Thuộc tính Figma: Menu `type` (12 kiểu nút mở: button-simple, button-advanced, icon-simple, icon-advanced, button-link, integrations, account-button, account-avatar, account-card-md, account-card-sm, account-card-xs, account-breadcrumb), `open`, `title`, `showChevronDropdown`, slot `items`. Menu item: `state` default · hover · focused · active · open · disabled, `divider`, `tone` default · danger, `size` sm · md, `label`, `shortcut`, `description`, `showLeading` + slot `leading`, `showTrailing` + slot `trailing` (Switch, Radio, Checkbox sm, Badge), `showShortcut`, `showChevron`, `showDescription`. Menu header: `type` avatar-group · header · subheading · search, `title`, `description`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 2 hàng https://claude.ai/artifact/SLyZyrco1z2S8qXyWqr2kn: khớp kích thước, vị trí mọi dòng; đã sửa menu cách nút 4 thành 8 theo Figma; lệch nhỏ: nút mở Figma có viền focus khi mở, code chỉ có viền khi dùng phím); code `registry/healing/ui/menu.tsx`, trang `/docs/components/menu`.** Trang so sánh 11 mục: https://claude.ai/artifact/PLqu8HVUtWvAScbY828HQk.

Nguồn: shadcn bản Base UI (`dropdown-menu.tsx`: DropdownMenu, Portal, Trigger, Content, Group, Label `inset`, Item `inset` `variant` default · destructive, CheckboxItem, RadioGroup, RadioItem (dấu đầu dòng), Separator, Shortcut, Sub, SubTrigger, SubContent), docs Base UI Menu (Root, Trigger, Portal, Positioner, Popup, Item, LinkItem, CheckboxItem, RadioGroup, RadioItem, Group, GroupLabel, Separator, SubmenuRoot, SubmenuTrigger; `closeOnClick`, `openOnHover`, `modal`), APG Menu Button.

## Số đo Figma

Khung menu: bo radius-xl 12, bg-primary, viền 1 px border-secondary_alt, shadow-lg; padding dọc 6 (spacing-sm), ngang 0; rộng mẫu 216 (menu mở) và 240 (dòng). Dòng: lùi ngang 6 (spacing-sm), phần trong bo radius-sm, padding trái 10 (spacing-lg), phải 6, dọc 6 (sm, cao 32) hoặc 8 (md, cao 36); phần đầu với chữ cách 8, các phần sau cách 4. Chữ Text sm Semibold text-secondary (hover text-secondary_hover); icon đầu 16 fg-quaternary. Hover, open: nền bg-primary_hover; focused: nền hover + viền trong 2 px focus-ring; active: nền bg-primary_pressed; disabled: mờ 50%. Danger: chữ text-error-primary (hover text-error-primary_hover), icon fg-error-primary. Phím tắt Text xs Medium text-quaternary, lùi phải 4. Chevron menu con 16 fg-quaternary. Mô tả Text xs Regular text-tertiary. Vạch ngăn: cao 9, 1 px border-secondary hết bề ngang. Tiêu đề nhóm (Menu header subheading): padding 6 / 16 / 2 / 16, Text xs Semibold text-brand-secondary.

## Quyết định (Claude tự duyệt theo A13)

| # | Mục | shadcn | Figma | Đề xuất |
|---|---|---|---|---|
| 1 | Tên | DropdownMenu, phần con DropdownMenu… | Menu, Menu item, Menu header | `Menu` và phần con bỏ chữ Dropdown (bảng mapping, luật tên 1: APG, Base UI, Material, Apple gọi Menu). |
| 2 | Phần con | Trigger, Content, Item, CheckboxItem, RadioGroup, RadioItem, Group, Label, Separator, Shortcut, Sub, SubTrigger, SubContent | Menu item (state, divider, tone), Menu header | Giữ đủ phần con của shadcn (bỏ Portal: MenuContent tự gắn). Menu item divider=true là MenuSeparator; Menu header subheading là MenuLabel. |
| 3 | Cỡ | một cỡ | size sm · md (32, 36) | `size` ở `Menu` qua context, mặc định sm như Figma. |
| 4 | Nguy hiểm | variant destructive | tone danger | `tone="danger"` (cùng tên với Button, Badge). Chữ text-error-primary, icon fg-error-primary. |
| 5 | Nút mở | Trigger render | type 12 kiểu | MenuTrigger `render` gắn Button, IconButton, Link; các kiểu account-card, integrations là Blocks (bảng mapping). |
| 6 | Dòng | nền accent khi trỏ | hover, focused (viền 2 px), active, open | highlighted: nền bg-primary_hover, chữ text-secondary_hover; dùng phím thêm viền trong 2 px focus-ring; đang nhấn bg-primary_pressed; SubTrigger mở giữ nền hover. |
| 7 | Bật tắt, chọn một | dấu đầu dòng, `inset` cho dòng thường | phần cuối Switch, Checkbox, Radio | MenuCheckboxItem: dấu check 16 fg-brand-primary cuối dòng; MenuRadioItem: chấm brand cuối dòng. Bỏ `inset`. Switch ở phần cuối là `indicator="switch"` (24/12/2026, xem cuối trang). |
| 8 | Chữ phụ | không có | showDescription | `description` ở MenuItem, MenuCheckboxItem, MenuRadioItem: dòng dưới nhãn, thẳng chữ (lùi 24 khi có icon). |
| 9 | Phím tắt | MenuShortcut (span) | shortcut Text xs Medium text-quaternary | Giữ `MenuShortcut` là span chữ (không dùng Kbd) như Figma; chỉ để nhìn. |
| 10 | Rộng, vị trí | rộng bằng nút, mở dưới, cách 4 | rộng 216 đến 240, mở dưới | Mở dưới, canh trái, cách 8 (theo Figma: mọi type trong set đều cách nút 8; đo lại khi lên Stable 16/12/2026); rộng theo nội dung 216 đến 320 (không theo nút: menu mở từ nút ba chấm vẫn đủ rộng). |
| 11 | Menu header | không có | avatar-group, header, search | subheading là MenuLabel (màu brand như Figma). header và avatar-group là `MenuHeader` (title, description, avatar; thêm 17/12/2026, CS-124); search là Combobox (ô gõ trong role=menu xung đột phím gõ nhảy dòng). |

## MenuHeader (17/12/2026)

Thêm `MenuHeader` (Figma Menu header type header, avatar-group): title, description, avatar tuỳ chọn; sát mép trên menu, cao 64, viền dưới border-secondary vẽ phía trong, cách dòng đầu 6 (Menu items đệm 6). Stable, Claude tự duyệt theo A13: trang so 2 hàng khớp (chỉ khác ảnh avatar mẫu) https://claude.ai/artifact/AzVcCjuy65tQBdi6ZVbEJY. Figma CS-124 thêm dòng Code. search không làm trong Menu: ô gõ trong role=menu xung đột phím gõ nhảy dòng, dùng Combobox.

## Menu slot (17/12/2026)

Menu slot 15475:18127 là bề mặt menu nổi: trong code là khung `MenuContent` (xuất `MENU_CONTENT_CLASS` cho menu tuỳ biến như Context menu). Bo, viền, bóng, rộng đã so cùng Menu. Thêm theo description Figma: cao tối đa 320 rồi cuộn (trước chỉ giới hạn theo màn hình). showSearch dùng Combobox. Stable, Claude tự duyệt theo A13; Figma CS-125.

## MenuAccountItem (17/12/2026)

Thêm `MenuAccountItem` (Figma Dropdown account list item 12471:593498): menuitemradio trong MenuRadioGroup; avatar 40, tên Text sm Semibold, email text-tertiary, vòng radio 16 góc trên phải; đệm ngoài 6 ngang 2 dọc, trong 8, bo sm, cách nhau 6; cao 60. Đã chọn: vòng brand-control và chấm trắng như Radio (Figma chỉ có chưa chọn). Stable, Claude tự duyệt theo A13: https://claude.ai/artifact/RCwXhWKnLQ19QEApsUeBmV. Figma CS-126.


## Size mobile (18/12/2026)

Claude tự duyệt theo A13. Figma Mobile dropdown menu item 15575:83749 (trùng role có chủ ý với Menu item, bản 44 px) là `size="mobile"` của Menu và Context menu.

| Figma | Code | Ghi chú |
|---|---|---|
| cao 44, đệm dọc 12, không lề ngang | MenuItem size mobile | khung lề ngang 16, không lề dọc, rộng tối thiểu 250; viền mảnh vẽ ngoài khung (24/12/2026, Figma không viền: nền tối và chế độ tương phản cao thì mất mép menu) |
| icon 20 fg-quaternary, cách chữ 8 | icon size-5 | |
| state active nền bg-tertiary | data-highlighted, active: bg-tertiary | nền trải hết bề ngang khung (Figma chỉ trong mục) để vùng sáng không sát chữ |
| layout stacked: mô tả Text xs Medium text-quaternary dưới nhãn | `description` | layout inline: dùng MenuShortcut |
| state selected: check 20 fg-brand-primary | MenuCheckboxItem, MenuRadioItem | dấu 20 ở size mobile |
| divider | MenuSeparator | |

- Sửa test kèm: đo MenuAccountItem sau khi hiệu ứng mở xong (trước đo giữa hiệu ứng nên lệch 0,6 px).

## Dòng có công tắc (24/12/2026)

Claude tự duyệt theo A13. Figma Menu item 11546:537565 `showTrailing` có Switch sm ở cuối dòng.

- `MenuCheckboxItem indicator="check" | "switch"` (Context menu dùng chung). check là lựa chọn hiển thị (Lưới, Thước), chỉ thấy dấu khi bật; switch là thiết lập có hiệu lực ngay (Thông báo, Chế độ tối), luôn thấy công tắc.
- Cả dòng là một `menuitemcheckbox`: công tắc chỉ để nhìn (`aria-hidden`), không đặt component Switch vào trong vì hai điều khiển lồng nhau thì trình đọc màn hình đọc hai lần và phím Tab, Space tranh nhau. Vì vậy menu.tsx vẽ lại hình công tắc 36 × 20 bằng cùng token với Switch, test so từng thuộc tính với Switch thật để hai bên không lệch.
- Công tắc canh giữa cả dòng như Figma (dòng có mô tả cao 48, công tắc cách trên 14); nhãn và mô tả dài xuống dòng trước công tắc, cách ít nhất 8.

## Nhãn dài, màn hẹp (25/12/2026, Claude tự duyệt theo A13)

- Menu không rộng hơn màn hình trừ 32 px: ở 320 px (hoặc phóng to 400%) khung 320 trước đây lòi ra ngoài. Nhãn dài xuống dòng cạnh icon, phím tắt giữ nguyên ở cuối dòng.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Dòng khoá: trỏ hay nhấn chuột vào không có nền; đi bằng mũi tên tới thì vẫn có nền để biết đang đứng ở đâu. Context menu, Menubar dùng chung.
- Khác shadcn: shadcn chặn chuột bằng `pointer-events-none`. Healing giữ con trỏ `not-allowed` và để `title` hay Tooltip nói lý do khoá vẫn hiện được.

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Menu con mở về phía cuối dòng: `side` mặc định của `MenuSubContent` là `inline-end` (trước là `right`), `data-side` cũng đổi theo. Phím mở menu con là mũi tên chỉ về phía đó.

## Nút nhỏ, vùng bấm phủ cả thẻ (28/12/2026, Claude tự duyệt theo A13)

- Thẻ tài khoản của thanh bên: nút mở menu nhỏ ở cuối thẻ, vùng bấm phủ cả thẻ bằng `after:absolute after:inset-0`. Nhấn vào ảnh hay tên thì menu hiện rồi đóng ngay lúc thả chuột, ở cả ba trình duyệt. Đo trên thẻ rộng 248: từ mép trái tới khoảng 115 px là đóng, phần gần nút thì mở được. Chạm bằng ngón tay thì không bị (đo trong Chromium): lúc chạm, trình duyệt gửi nhấn và thả liền nhau.
- Vì sao: Base UI mở menu lúc nhấn, rồi hỏi lúc thả chuột còn ở nút mở không; ra ngoài thì đóng (nhấn, kéo tới một mục rồi thả là cách chọn nhanh). Nó tính cỡ của `::before`, `::after` nhưng coi như luôn nằm giữa nút ([mã nguồn](https://github.com/mui/base-ui/blob/master/packages/react/src/utils/getPseudoElementBounds.ts)), nên vùng bấm lệch về một phía là tính sai.
- Nay Menu, Select, Combobox hỏi thẳng trình duyệt dưới con trỏ có nút mở không (`releasedOnTrigger` của `lib/hit-area`), có thì giữ khung. Nhấn vào thẻ rồi kéo ra ngoài mới thả vẫn là đổi ý như cũ. Bao giờ Base UI sửa thì gỡ được.
- Bộ test không thấy lỗi này suốt mấy tuần vì Playwright nhấn và thả trong cùng một khoảnh khắc: lúc thả thì khung chưa hiện. Người thật giữ chuột khoảng một phần mười giây.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung nổi đang mở thì không in: class `print:hidden` đặt ở phần định vị (Positioner), nên class của nơi dùng trên khung không bật lại được. Trước đó khung đứng sai chỗ, che mất chữ của trang (bản in dàn trang lại, khung giữ toạ độ của màn hình). shadcn không có quy tắc nào cho bản in.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Icon 20 px, fg-quaternary; mục danger fg-error-primary.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).

## Mũi tên của nút mở (30/12/2026, Claude tự duyệt theo A13)

- Set Menu vẽ nút mở kiểu button-simple với mũi tên 16 px, còn set Button cỡ sm dùng icon 20 px. Mã theo set Button (nút mở là Button thật), nên mũi tên 20 px: một cỡ nút chỉ có một cỡ icon.
