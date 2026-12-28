# Page header: bảng ánh xạ prop

Figma Page header 1239:122640 và Section header 1214:38. Code `registry/healing/ui/page-header.tsx` (PageHeader, SectionHeader). Claude tự duyệt theo A13 (18/12/2026). shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| Page header title, description | `title`, `description` | Text xl Semibold text-primary (h1); Text md text-tertiary; khe 2 |
| showBreadcrumbs | `breadcrumb` | Desktop Breadcrumb; mobile Link xs gray quay lại |
| style avatar | `avatar` | Avatar 2xl 56, khe 12; description là email |
| slot actions | `actions` | Button sm khe 12 |
| showSearch | `search` | Ô tìm sau nhóm nút, rộng 280; mobile rộng hết hàng. Section header: đặt trong `actions` |
| showDivider | `divider` | Kẻ dưới, cách nội dung 16 |
| breakpoint desktop, mobile | tự đổi ở 768 px | Mobile: nút xuống dưới chữ, khe 16 |
| style banner-* | `cover` | Ảnh bìa bo 12, cách mép 4, cao 240 (mobile 160); phần dưới rộng tối đa 1280, lề `--container-padding` (20, mobile 16) |
| style banner-avatar | `cover`, `avatar` | Avatar 6xl `ring` đè lên ảnh bìa 40, cột chữ bên phải cách 20, thấp hơn ảnh bìa 24. Mobile: avatar 96 đè 48, breadcrumb cuối hàng avatar |
| style banner-avatar-centered | `cover`, `avatar`, `align="center"` | Đè 64 (mobile 48); mọi phần ở giữa, khe 20 (mobile 16), chữ rộng tối đa 576; breadcrumb dưới cùng, mobile ở bên trái avatar |
| style banner-simple, banner-simple-centered | `cover`, `align` | Cách ảnh bìa 24 (start), 32 (center), mobile 20 |
| Section header size sm, md | `size` | sm Text md Semibold; md Text xl Semibold (mobile Text lg) |
| type buttons, button-group, search | `actions` | Button, ButtonGroup, InputGroup |
| showDropdownIcon | `menu` | MenuTrigger + IconButton xs tertiary |
| showTabs | `tabs` | Có tabs thì không kẻ dưới (vạch Tabs line thay) |
| showDivider | `divider` | Cách nội dung 20 |

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- `SectionHeader` là một khối và luôn đi cùng nội dung sau nó (`print:break-after-avoid`): tiêu đề đứng một mình ở cuối tờ thì người đọc mất ngữ cảnh. `PageHeader` không cần, nó đứng đầu trang.
