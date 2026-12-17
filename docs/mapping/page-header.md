# Page header: bảng ánh xạ prop

Figma Page header 1239:122640 và Section header 1214:38. Code `registry/healing/ui/page-header.tsx` (PageHeader, SectionHeader). Claude tự duyệt theo A13 (18/12/2026). shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| Page header title, description | `title`, `description` | Text xl Semibold text-primary (h1); Text md text-tertiary; khe 2 |
| showBreadcrumbs | `breadcrumb` | Desktop Breadcrumb; mobile Link xs gray quay lại |
| style avatar | `avatar` | Avatar 2xl 56, khe 12; description là email |
| slot actions, showSearch | `actions` | Button sm khe 12, hoặc InputGroup sm 280 |
| showDivider | `divider` | Kẻ dưới, cách nội dung 16 |
| breakpoint desktop, mobile | tự đổi ở 768 px | Mobile: nút xuống dưới chữ, khe 16 |
| style banner-* | chưa làm | Blocks (ảnh bìa) |
| Section header size sm, md | `size` | sm Text md Semibold; md Text xl Semibold (mobile Text lg) |
| type buttons, button-group, search | `actions` | Button, ButtonGroup, InputGroup |
| showDropdownIcon | `menu` | MenuTrigger + IconButton xs tertiary |
| showTabs | `tabs` | Có tabs thì không kẻ dưới (vạch Tabs line thay) |
| showDivider | `divider` | Cách nội dung 20 |
