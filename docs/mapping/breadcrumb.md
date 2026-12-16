# Breadcrumb: ánh xạ Figma, shadcn và code

Đọc [Breadcrumb 18272:392](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-392) (`type` text · text-with-line · button · account-dropdowns, `breakpoint` desktop · mobile), [Breadcrumb item 18272:898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-898) (`type`, `kind` page · ellipsis, `separator` chevron · slash · none), .Breadcrumb button base (`current`, `icon`, `state`), shadcn Breadcrumb bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Chữ Text sm Medium text-quaternary; rê chuột text-tertiary_hover; icon 16 fg-quaternary (hover fg-quaternary_hover). Trang hiện tại Semibold text-primary, icon fg-primary.
- Khe giữa mục và dấu phân cách 8 (text) hoặc 4 (button). Dấu chevron-right hoặc slash 16, fg-quaternary.
- type button: mục cao 28, padding 4/8 (chỉ icon 4), bo 6; hover bg-primary_hover; trang hiện tại bg-quaternary. Focus bo 4 (text).
- Ba chấm: Button utility tertiary 4xs (20, text) hoặc 2xs (28, button), icon dots 16.
- text-with-line: padding 8 trên dưới, kẻ 1 trên và dưới. Mobile: chevron-left 16 + tên trang cha, khe 6.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Breadcrumb | `Breadcrumb`, `BreadcrumbList` | `Breadcrumb type separator`, `BreadcrumbList` | |
| Breadcrumb item (kind page) | `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage` | như shadcn | current=true là BreadcrumbPage. |
| separator chevron · slash | `BreadcrumbSeparator` | `BreadcrumbSeparator kind` (mặc định theo Breadcrumb) | li riêng, aria-hidden. |
| kind ellipsis | `BreadcrumbEllipsis` (span) | `BreadcrumbEllipsis` (button, label) | Gắn vào MenuTrigger. |
| breakpoint mobile | (không) | `BreadcrumbBack` | Ghép bằng class tablet:. |
| showIconLeading | (tự đặt) | icon trong BreadcrumbLink | |
| type account-dropdowns | (không) | (chưa làm) | Ghép Menu trong BreadcrumbItem. |

## Khác (có lý do)

- Dấu phân cách gạch chéo là ký tự "/" (gói icon chưa có slash-divider).
- Nhiều Breadcrumb trên một trang (trang docs) cần aria-label khác nhau.
