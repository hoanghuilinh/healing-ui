# Chip: ánh xạ Figma, shadcn và code

Đọc [Chip 13696:6812](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13696-6812) (400 biến thể: `type` 5, `selected`, `state` 5, `size` 4, `leading` default · avatar; showIconLeading, showCheck, showCount) và [Chip group 18142:3093](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18142-3093) (`layout` wrap · scroll) ngày 17/12/2026. shadcn không có Chip; tham khảo Toggle group và M3 Chip. Claude tự duyệt theo A13.

## Đo từ Figma

- Bo tròn (9999). Cao 24, 32, 36, 40 (3xs, xs, sm, md); đệm ngang 10, 12, 12, 16; khe 6, 4, 4, 6; chữ Text xs, sm, sm, md Medium; icon 16 (md 20).
- gray: nền bg-secondary, viền 1 border-secondary, chữ text-secondary, icon fg-quaternary; hover bg-secondary_hover; active bg-tertiary.
- white: như gray, nền bg-primary, hover bg-primary_hover.
- Chọn (gray, white): nền bg-brand-primary_alt, viền 1,5 border-brand, chữ Semibold text-brand-secondary, icon fg-brand-secondary; dấu check đầu chip fg-brand-primary, hover, active fg-brand-secondary_hover (slot `chip-check`, sửa 30/12/2026); hover, active bg-brand-secondary.
- solid chọn: nền bg-brand-solid (hover _hover), chữ text-on-brand-solid, viền gradient 2 + shadow-xs-skeuomorphic như Button primary.
- overlay: kính bg-overlay-control, chữ trắng, blur 24; chọn đảo sang bg-overlay-control-light, chữ đen. overlay-light ngược lại. Focus: focus-ring-inverse.
- disabled: nền bg-disabled_subtle, viền border-disabled_subtle, chữ text-disabled (overlay: mờ 50%).
- focused: focus-ring-shadow-xs.
- avatar: Avatar 16, 20, 20, 24; lề trái 4, 6, 8, 8; không icon, không dấu check.
- showCount: Badge soft gray sm.
- Chip group: khe 8 hai chiều; scroll: một hàng cuộn ngang, lề 16.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Chip | (Toggle) | `Chip` | Base UI Toggle, aria-pressed. |
| selected | `pressed` | `pressed`, `defaultPressed`, hoặc value của ChipGroup | |
| type | (không) | `type` gray · white · solid · overlay · overlay-light | |
| size | `size` | `size` 3xs · xs · sm · md | Mặc định xs (Figma để 3xs vì kéo từ Assets). |
| state | (không) | trạng thái trình duyệt | |
| leading=avatar | (không) | `avatar` | |
| showIconLeading, iconLeading | (không) | `icon` | |
| showCheck | (không) | `showCheck` | Mặc định true. |
| showCount | (không) | `count` | Badge soft gray sm. |
| Chip group | `ToggleGroup` | `ChipGroup layout multiple size type` | |

## Khác (có lý do)

- Size mặc định xs thay 3xs: Figma ghi "thường dùng xs hoặc sm"; 3xs cần khe 8 để đạt vùng chạm.
- ChipGroup chọn một vẫn là aria-pressed (Base UI Toggle group) thay radiogroup như A11y Figma: cùng cách với Toggle group; đề xuất sửa dòng A11y của Chip group (FIGMA_FEEDBACK).
- Suggestion chip và Dropdown chip là component riêng cùng tệp, xem mục ngay dưới.

## Suggestion chip, Dropdown chip (17/12/2026, Claude tự duyệt theo A13)

Đọc [Suggestion chip 18366:7898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18366-7898), [Dropdown chip 18124:19586](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18124-19586), [Filter chip 13788:9426](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13788-9426).

| Figma | Code | Ghi chú |
|---|---|---|
| Suggestion chip type gray · white, size, iconLeading | `SuggestionChip` type, size, icon | Base UI Button, không aria-pressed; hình như Chip chưa chọn |
| Dropdown chip selected | `DropdownChip` value, count, selected | Viền brand 1,5, nền bg-brand-primary_alt; tiêu chí text-secondary Medium, giá trị Semibold text-brand-secondary |
| state open | data-popup-open từ Menu | Nền bg-tertiary, mũi tên quay lên |
| clearButton, showClear | `onClear`, `clearLabel` | Nút riêng cạnh nút mở (không lồng, không chồng); 24 px thay 16, 20 của Figma để đạt vùng bấm 24 (WCAG 2.5.8), icon 12, ở md 16, như Figma, màu fg-brand-primary, trỏ hoặc đang mở fg-brand-secondary_hover (sửa 30/12/2026) |
| showCount | `count` | Badge strong brand sm |
| leading avatar | (chưa) | Thêm khi cần |
| Filter chip | `DropdownChip` | Trùng Dropdown chip (bảng mapping) |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (11 hàng: Chip 5 type, trạng thái, avatar; Suggestion chip; Dropdown chip): https://claude.ai/artifact/11cehnJ5jRARc155qsLKJ2
- Sửa: Chip (gray, white, solid) đã chọn mà khoá bỏ màu brand như Figma (nền, viền disabled_subtle, chữ disabled); icon nút xoá của Dropdown chip 12 (md 16, đọc lại 30/12/2026). Có test.
- Giữ có lý do: nút xoá 24 px (WCAG 2.5.8); icon đầu khi khoá màu fg-disabled (Figma để brand ở Dropdown chip).
- Chờ: mũi tên chevron nhỏ (FB-62).

## Hàng cuộn ngang (24/12/2026)

`ChipGroup layout="scroll"`: mở ra thì chip đang chọn đã nằm trong khung; bấm chip nằm khuất một phần hay sát mép thì hàng cuộn cho nó vào giữa (giảm chuyển động: cuộn ngay). Lề cuộn 16 như Figma. Claude tự duyệt theo A13.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- `ChipGroup` có `name`, `required`: gửi các giá trị đang chọn, cách nhau dấu phẩy. Trong Field thì nhãn là tên của nhóm; bấm nhãn đưa focus tới chip đầu, không chọn hay bỏ chip nào.
- Khoá một chip hay cả nhóm trong lúc lưu: chip vừa bấm bằng bàn phím giữ focus tới khi người dùng đi chỗ khác (như Toggle group, 26/12/2026).

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Hàng chip cuộn ngang xuống dòng trên giấy, hiện đủ chip.
