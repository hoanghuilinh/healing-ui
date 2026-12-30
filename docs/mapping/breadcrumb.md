# Breadcrumb: ánh xạ Figma, shadcn và code

Đọc [Breadcrumb 18272:392](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-392) (`type` text · text-with-line · button · account-dropdowns, `breakpoint` desktop · mobile), [Breadcrumb item 18272:898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-898) (`type`, `kind` page · ellipsis, `separator` chevron · slash · none), .Breadcrumb button base (`current`, `icon`, `state`), shadcn Breadcrumb bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Chữ Text sm Medium text-quaternary; rê chuột text-tertiary_hover; icon 16 fg-quaternary (hover fg-quaternary_hover). Trang hiện tại Semibold text-primary, icon fg-primary.
- Khe giữa mục và dấu phân cách 8 (text) hoặc 4 (button). Dấu chevron-right hoặc slash 16, fg-quaternary.
- type button: mục cao 28, padding 4/8 (chỉ icon 4), bo 6; hover bg-primary_hover; trang hiện tại bg-quaternary. Focus bo 4 (text).
- Ba chấm: Button utility tertiary 4xs (20, text) hoặc 2xs (28, button), icon dots 16.
- text-with-line: padding 8 trên dưới, kẻ 1 trên và dưới. Mobile: chevron-left 16 + tên trang cha, khe 4 (đo lại 23/12/2026; code trước để 6).

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Breadcrumb | `Breadcrumb`, `BreadcrumbList` | `Breadcrumb type separator`, `BreadcrumbList` | |
| Breadcrumb item (kind page) | `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage` | như shadcn | current=true là BreadcrumbPage. |
| separator chevron · slash | `BreadcrumbSeparator` | `BreadcrumbSeparator kind` (mặc định theo Breadcrumb) | li riêng, aria-hidden. |
| kind ellipsis | `BreadcrumbEllipsis` (span) | `BreadcrumbEllipsis` (button, label) | Gắn vào MenuTrigger. |
| breakpoint mobile | (không) | `BreadcrumbBack` | Ghép bằng class tablet:. |
| showIconLeading | (tự đặt) | icon trong BreadcrumbLink | |
| type account-dropdowns (Menu type=account-breadcrumb) | (ví dụ DropdownMenu) | `BreadcrumbDropdown` trong `MenuTrigger` | Không là giá trị type: ghép được với mọi type. |

## Khác (có lý do)

- Dấu phân cách gạch chéo là ký tự "/" (gói icon chưa có slash-divider).
- Nhiều Breadcrumb trên một trang (trang docs) cần aria-label khác nhau.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 4 hàng (mỗi type, desktop và mobile): https://claude.ai/artifact/NU56S4vG7oFAa4FSM88iBy

- Thêm: `BreadcrumbDropdown` (Figma type=account-dropdowns, Menu type=account-breadcrumb): nút Avatar sm rounded, tên Semibold, chevron-expand-y 12, khe 6, cao 24; gắn vào MenuTrigger. Avatar để aria-hidden để tên nút đúng bằng chữ (axe label-content-name-mismatch).
- Sửa: text-with-line kẻ vẽ phía trong (box-shadow inset), cao 36 như Figma (trước 38); BreadcrumbBack là flex nên cao 20 (trước 24 do dòng chữ của nav); BreadcrumbBack theo type button có padding, bo 6, nền khi rê chuột.
- Lệch FB-76 đã hết: Figma bỏ padding trái 8 của text-with-line desktop (CS-330), bản mobile button là một nút có icon 16 (CS-338).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `BreadcrumbDropdown`, `BreadcrumbEllipsis` nhận `disabled`: mờ 50%, trỏ vào không đổi màu. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

- Icon 16 px, fg-quaternary, rê vào thì đậm lên một bậc; trang hiện tại fg-primary.
- Icon của component khác đặt bên trong (Badge, Kbd, Checkbox, nút) giữ cỡ, màu của nó; icon có class màu riêng thì giữ màu đó (ui-rules B31).
