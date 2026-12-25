# Sidebar: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Sidebar (18273:24635), Nav item (1152:89220), Nav sub item (18951:4074), Nav section header (18951:4054); shadcn Sidebar (bản Base UI), rút gọn.

## Prop

| Figma | Code |
|---|---|
| Sidebar `style` flush · floating | `Sidebar variant` flush · floating |
| `type` simple | SidebarContent + SidebarMenu |
| `type` sections-dividers | `SidebarSeparator` giữa các nhóm |
| `type` sections-subheadings | `SidebarGroup` + `SidebarGroupLabel` |
| `type` slim, `showCollapse` | `collapsible="icon"` (mặc định), `SidebarTrigger`; thu gọn còn 68 |
| `open` (dual-tier, slim: cột phụ) | không là prop: cột phụ là một `Sidebar` nữa cạnh rail `SidebarRailButton`, dựng thành Blocks (dual-tier, workspace) |
| `breakpoint` mobile, `open` | dưới 768 px tự thành Drawer trái; `SidebarTrigger` mở. `SidebarProvider drawerBelow="desktop"`: dưới 1024 px |
| slot items, footerItems | `SidebarContent`, `SidebarFooter` |
| .Nav featured card, .Nav account card | Blocks (đặt trong SidebarFooter) |
| Nav item `current` | `SidebarMenuButton isActive` (aria-current trên liên kết) |
| Nav item `size` sm · md | `size` sm 32 · md 36 (mặc định md) |
| Nav item `iconOnly` | tự khi thu gọn: 36 × 36, tooltip bên phải |
| Nav item `showBadge` | `SidebarMenuBadge` |
| Nav item `showIconTrailing` (chevron) | icon trong children (ví dụ ChevronDownIcon xoay khi Collapsible mở) |
| Nav item `showAction`, slot action | `SidebarMenuAction` (3xs 24, cạnh mục; Figma cũng 24 từ CS-338, FB-75) |
| Nav item `surface` white · gray · gray-lighter | `Sidebar surface`, đặt một lần cho cả thanh |
| Nav item `showDot`, `chat` | `Dot` trong children, trước icon |
| Nav sub item `current`, `size`, `showBadge` | `SidebarMenuSubButton isActive`, `size`, badge trong children |
| Nav section header `label`, `showAction` | `SidebarGroupLabel` children, `action` |

## Số đo

| Phần | Giá trị |
|---|---|
| Thanh | rộng 280 (Sidebar/width), thu gọn 68 (width-slim); flush: bg-primary, viền phải border-secondary; floating: lùi 4 ở trái, trên, dưới (sát phải, phần nội dung tự có đệm), bo radius-xl, viền border-secondary, shadow-xs |
| Header | đệm 20, khe 20; thu gọn đệm ngang 12 |
| Content, Footer | đệm ngang 16 (thu gọn 12); Footer đệm dưới 16, khe 12; mục cách 2 |
| Nav item | cao 36 (sm 32), đệm 8, khe 8, bo radius-md; icon 20 fg-quaternary (hover fg-quaternary-hover); Text sm Medium text-secondary; hover bg-primary-hover, chữ text-secondary-hover; current bg-secondary (trỏ bg-secondary-hover), Semibold text-primary. Màu theo surface: mục 24/12/2026 bên dưới |
| Nav sub item | đường dẫn 1 px border-secondary ở x 18 (giữa icon cha); current 2 px fg-brand-primary; nội dung từ x 28, đệm 8, chữ thẳng cột với nhãn cha (x 36) |
| Nav section header | cao 28, đệm 8 / 8 / 4, Text xs Semibold text-tertiary |

## Khác shadcn

- variant flush, floating (shadcn sidebar, floating, inset); collapsible icon, none.
- Rút gọn: không có SidebarRail, SidebarInput, SidebarMenuSkeleton, SidebarGroupAction, SidebarGroupContent.
- Mobile là Drawer của Healing; rộng 280 và 68 theo Figma.
- Không dùng cookie lưu trạng thái.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Nav item và khung Sidebar https://claude.ai/artifact/De73qz9rXSJMBRAUkxZgFg; Nav sub item https://claude.ai/artifact/Pu6W7GY6PKGzHkU3KK941H
- Sửa: mục đang chọn icon fg-secondary như Figma (trước fg-quaternary); chân thanh đệm dưới 20, bỏ đệm trên (thu gọn dưới 16).
- Khớp: Nav item sm, md, hover, focus, badge, chỉ icon; Nav sub item; đầu thanh, nội dung.

## Nav item (vertical) (17/12/2026)

`SidebarRailButton` theo [Nav item (vertical) 14402:182579](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14402-182579) (current, state, surface, style; showText). Claude tự duyệt theo A13; Figma CS-145.

| Figma | Code | Ghi chú |
|---|---|---|
| style full-active | `variant="full"` | ô đệm 8 bo 8, icon 20; hover bg-primary_hover; current bg-tertiary |
| style icon-active | `variant="icon"` | khung icon 40 bo 8, icon 24; current khung bg-primary-alt, 6 lớp bóng như mục đang chọn của surface gray-lighter |
| surface white, gray-lighter | (nền của rail) | không là prop: full đặt trên nền trắng, icon trên nền xám |
| current | `isActive` | chữ Semibold text-primary; liên kết thì aria-current |
| showText | `hideLabel` | false trong Figma là hideLabel; nhãn vẫn là tên đọc |
| label, icon | children, `icon` | nhãn Text xs, cắt một dòng |

Style icon-active trong Figma trước đây không đổi gì khi hover; CS-145 tô khung icon bg-primary_hover (FB-87). Màu đó trùng rail xám nên từ 24/12/2026 code dùng bg-secondary_hover. Icon mục hiện tại giữ fg-quaternary như Figma.

## Nav item dropdown (17/12/2026)

[Nav item dropdown 1152:90366](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1152-90366) (open, current, state) là một Nav item làm nút mở và danh sách Nav item bên dưới, dùng trong menu mobile của Header navigation (Blocks). Code ghép: `Collapsible` chứa `SidebarMenuButton` làm `CollapsibleTrigger` (aria-expanded, aria-controls có sẵn), `CollapsibleContent` là `SidebarMenu` các `SidebarMenuButton` (như ví dụ nhóm con ở trang Sidebar). Không tách component vì không có hành vi riêng. Figma CS-146.

## Viền focus (23/12/2026)

- Vùng cuộn nới 4 px trên, dưới (vị trí mục không đổi) để vòng của mục đầu, mục cuối không bị cắt.
- Mục, mục con đang focus nổi lên trên nền của mục kế (trang hiện tại, hover).

## Nền xám, chấm trạng thái, ngăn kéo (24/12/2026)

Claude tự duyệt theo A13. Figma đặt `surface` ở từng Nav item; code đặt ở `Sidebar`, các phần bên trong nhận qua context.

| surface | Nền thanh | Trỏ | Trang hiện tại | Trỏ vào trang hiện tại |
|---|---|---|---|---|
| white | bg-primary | bg-primary-hover | bg-secondary | bg-secondary-hover |
| gray | bg-secondary | bg-secondary-hover | bg-tertiary | giữ nguyên |
| gray-lighter | bg-secondary-alt | bg-secondary-hover | bg-primary-alt, 6 lớp bóng (gờ tối dưới, 4 bóng đổ, viền 1 px border-secondary) | giữ nguyên |

- gray: màu trỏ và màu trang hiện tại bằng nhau như Figma; phân biệt bằng chữ Semibold và `aria-current`.
- gray-lighter ở giao diện tối: Figma từng có mục đang chọn trùng màu nền thanh và một vệt trắng ở mép trên; CS-343 đổi sang nền bg-primary-alt, viền border-secondary như code, bỏ vệt trắng. Khung icon của rail khi trỏ là bg-secondary-hover ở cả hai bên.
- Mục con, nút phụ (`SidebarMenuAction`), nút thu gọn (`SidebarTrigger`) đặt trong thanh cũng theo surface: màu trỏ của nền trắng trùng nền xám thì không thấy gì.
- `Dot size="md"` với `className="p-px"` là ô 10, hình 8 như Figma; đặc là chưa đọc, `variant="outline"` là đã đọc. Chấm ẩn với trình đọc, nên số tin chưa đọc có chữ ẩn trong tên mục.
- Ngăn kéo trên điện thoại rộng 296 (Figma mobile open), không quá 85% màn hình, đổi bằng `--sidebar-width-mobile`. Trước đó không đặt bề rộng nên co theo nội dung.
- Mục đang chọn giữ màu chữ và nền của nó khi trỏ (white: bg-secondary-hover như Figma). Trước đó rail mất nền đang chọn.
- Thu gọn: mục 36 nằm giữa thanh 68 (từ 16 đến 52) và logo 24 từ 22 đến 46 như Figma; trước đó mục lệch trái 4 px. Đầu thanh, phần cuộn, chân thanh có bề ngang của thanh đã thu gọn (`--sidebar-collapsed`) ngay từ khung hình đầu, nên icon đứng yên suốt lúc thanh trượt; trước đó logo nhảy ra giữa thanh rồi trượt về.
- floating thu gọn: thẻ 64 trong khung 68 như Figma (trước đó 60).

## Nhãn dài, huy hiệu cạnh nút (25/12/2026, Claude tự duyệt theo A13)

- Nhãn dài có dấu ba chấm kể cả khi sau nó còn huy hiệu, mũi tên. Trước đó chỉ phần tử cuối được cắt nên nhãn đẩy huy hiệu ra ngoài.
- `SidebarMenuBadge` đặt cạnh `SidebarMenuButton` như shadcn cũng đúng chỗ (nổi ở cuối dòng); đặt trong nút vẫn là cách chính.
