# Navigation menu: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Header navigation (18266:7342), Nav button (1165:736), Dropdown header navigation button (9175:550142), Dropdown header navigation trigger (1288:189), Nav menu item (1280:1541); shadcn Navigation Menu (bản Base UI); Base UI NavigationMenu.

## Tách

Header navigation của Figma là cả thanh đầu trang (logo, mục, tìm kiếm, tài khoản, menu mobile). Theo bảng mapping: phần menu liên kết là Navigation menu; phần còn lại là Blocks (App header, Website header).

## Prop

| Figma | Code |
|---|---|
| Nav button (ứng dụng) | `NavigationMenu variant="app"` (mặc định): mục `NavigationMenuLink`, `NavigationMenuTrigger` |
| Dropdown header navigation button (website) | `NavigationMenu variant="website"` |
| Nav button `current` | `NavigationMenuLink active` (aria-current="page") |
| Nav button `showChevron`, Dropdown header navigation button `open` | `NavigationMenuTrigger` (aria-expanded, mũi tên xoay) |
| Nav button `showIconLeading`, `icon` | `NavigationMenuLink icon` |
| Nav button `iconOnly`, `showDot`, `showBadge` | không có: dùng Icon button (dot, count) cạnh danh sách |
| state hover, focused, disabled | tương tác, `disabled` của Trigger |
| Dropdown header navigation trigger panel (Menu: bo radius-2xl, bg-primary, viền border-secondary-alt, shadow-lg, đệm 8, khe 2) | `NavigationMenuContent` trong Popup |
| type simple | một cột `NavigationMenuLink` |
| type simple-2-col, featured-posts, featured-card, ...-with-footer | nội dung tự do trong `NavigationMenuContent` |
| Nav menu item `title`, `description`, `icon`, `showIcon`, `showDescription` | `NavigationMenuLink` children, `description`, `icon` (trong Content) |
| Nav menu item `showBadge`, `showActions`, `iconType=featured` | không là prop: đặt Badge vào children, Featured icon vào `icon` |
| Nav menu item `breakpoint=mobile`, Header navigation `mobileOpen` | Blocks (Drawer chứa danh sách) |

## Số đo

| Phần | app | website |
|---|---|---|
| Mục ngang | cao 32, đệm 10 / 8 (px-md py-sm), khe 4, bo radius-sm, Text sm Medium text-secondary; hover bg-primary-hover, chữ text-secondary-hover; active bg-secondary, Semibold | cao 28, đệm 6 / 4 (px-sm py-xs), khe 2, bo radius-md, Text sm Semibold text-secondary; hover chữ text-secondary-hover |
| Icon | 20, fg-quaternary (active fg-quaternary-hover) | mũi tên 16, fg-quaternary |
| Thẻ trong panel | rộng 320, đệm 12, khe 12, bo radius-md; hover bg-primary-hover; icon 20 fg-quaternary; tiêu đề Text sm Semibold text-primary; mô tả Text sm Regular text-tertiary, cách 4 | như app |

## Khác shadcn

- Thêm `variant` app, website.
- `NavigationMenuLink` có `icon`, `description`; trong panel tự thành thẻ Nav menu item.
- Không có `NavigationMenuIndicator`.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: Nav button https://claude.ai/artifact/99kyrv3WCt5JesxaCN5qwq; nút header website https://claude.ai/artifact/LsWzLKAneK4qRNXnSwKdNf; Nav menu item https://claude.ai/artifact/XGX8aNVednu949N8twf1Kb
- Sửa: chữ của mục ngang đệm 2 mỗi bên (Figma Text padding, slot navigation-menu-label); mũi tên kiểu app 16 (trước 20); thẻ trong panel icon đậm fg-quaternary-hover khi hover, focus, active.
- Khớp: cao, nền current, hover, focus; thẻ panel đệm 12, icon 20.
- Thêm 21/12/2026 (không phá API): prop `anchor`, `collisionPadding`, `popupClassName` cho NavigationMenu, để panel neo vào cả header và rộng bằng màn hình (Figma Full-width header navigation, block navbar-11 đến 20).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Trigger khoá: mờ 50%, trỏ vào không đổi màu, không mở được bằng chuột hay phím. Trước đó class viết `disabled:` không có tác dụng vì Base UI chỉ đặt `data-disabled` và `aria-disabled` ở phần này.
