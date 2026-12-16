# Pagination: ánh xạ Figma, shadcn và code

Đọc [Pagination 1115:68622](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1115-68622) (10 `type` page-* và card-*, `shape`, `breakpoint`, `size` sm · md), [Pagination compact 18798:1694](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18798-1694) (`type` numbers · range, `size` 2xs · xs · sm, showFirstLast), [Pagination item 18798:1320](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18798-1320) (`size`, `style` subtle · brand · neutral, `shape`, `current`, `state`), shadcn Pagination bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Ô số: 28 · 32 · 36 vuông, padding ngang 4, bo 8 (circle tròn); chữ Medium text-quaternary (xs ở 2xs, sm ở xs, sm); hover bg-primary_hover, text-secondary.
- Ô hiện tại: Semibold; subtle bg-quaternary text-primary; brand bg-brand-solid text-on-brand-solid (viền gradient, shadow-xs skeuomorphic); neutral bg-inverse-solid text-primary_on-inverse.
- page-default: kẻ trên 1, padding trên 20 (sm); Link gray sm có mũi tên hai bên; ô số xs (size sm) hoặc sm (md), khe 2.
- card-*: padding 12/24/16/24; Button secondary sm có mũi tên. mobile: Icon button secondary sm hai bên, chữ "Page 1 of 10" Text sm Medium text-secondary.
- compact: Icon button secondary cùng size ô, khe 8; range Text xs text-secondary.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Pagination, Pagination compact | `Pagination` | `Pagination size itemStyle shape` | type là cách ghép (docs). |
| slot pages | `PaginationContent`, `PaginationItem` | như shadcn | |
| Pagination item | `PaginationLink isActive` | `PaginationLink isActive` | size, style, shape ở Pagination. |
| Ellipsis (ô label "…") | `PaginationEllipsis` | `PaginationEllipsis` | |
| Previous link · button · icon | `PaginationPrevious` | `PaginationPrevious variant disabled` | Tương tự Next. |
| First, Last (showFirstLast) | (không) | `PaginationFirst`, `PaginationLast` | |
| details, range | (không) | `PaginationDetails` | aria-live polite. |
| breakpoint mobile | (không) | class tablet: | |

## Khác (có lý do)

- Không có prop `type`: 12 type khác nhau ở cách sắp các phần, ghép bằng phần con giữ API nhỏ và linh hoạt (như shadcn).
- Chưa làm: card-advanced (Select số dòng, ô nhập trang), card-button-group (ô viền liền), viền gradient skeuomorphic của style brand.
- Pagination dot group, dot indicator (carousel) để cho Carousel.
