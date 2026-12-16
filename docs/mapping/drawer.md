# Drawer: ánh xạ Figma, shadcn và code

Đọc [Drawer 17022:6965](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17022-6965) (`type` default · floating · inline, `size` sm · md · lg, `breakpoint` desktop · mobile; `showHeader`, `showFooter`, slot content), [Drawer header 13951:5846](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5846) (`type` basic · left-icon, `showDescription`; showBack, showClose, showNumber, showButton, showDivider), [Drawer footer 13951:5884](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5884) (`type` stretch · basic · checkbox · toggle · stepper · link-button · information), shadcn Sheet và Drawer bản Base UI ngày 17/12/2026, Base UI Drawer. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng sm 384, md 448, lg 576 (width-sm, md, xl); mobile 369 (chừa 24 bên trái). Cao hết màn hình.
- default: dính cạnh phải, nền bg-primary, viền trái border-secondary_alt, shadow-xl, trên Background overlay. floating: cách mép 8, bo radius-2xl.
- Background overlay: bg-overlay, lớp con opacity 70%, background blur 16 (CSS blur 8).
- Header: padding 20, tiêu đề Text lg Medium text-primary, mô tả Text sm text-tertiary cách 4; cao 68 (chỉ tiêu đề) hoặc 92; nút X Close button 3xs; đường kẻ dưới.
- Nội dung: lề 24 (mobile 16), khối cách 24.
- Footer: padding 20, nút md cách 16, đường kẻ trên border-secondary; stretch: nút Fill.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Drawer | `Sheet` + `SheetContent side` / `Drawer` (vaul) | `Drawer side` + `DrawerContent` | Gộp; Base UI Drawer (vuốt để đóng). |
| type default · floating | (không) | `type` default · floating | |
| type inline | (không) | (chưa làm) | Bố cục trang, không phải lớp nổi. |
| size | (không) | `size` sm · md · lg | |
| breakpoint mobile | (không) | tự co `max-w-[calc(100vw-24px)]`, lề 16 dưới 768 px | |
| Drawer header | `SheetHeader` | `DrawerHeader` `divider`, `DrawerTitle` (h2), `DrawerDescription` | |
| showClose | `showCloseButton` | `showCloseButton`, `closeLabel` | Nút X đặt ở DrawerContent. |
| slot content | (không) | `DrawerBody` | Cuộn riêng. |
| Drawer footer stretch · basic | `SheetFooter` | `DrawerFooter layout` stretch · end | Các type khác ghép bằng children. |

## Khác (có lý do)

- Header, footer cao hơn Figma 1 px vì đường kẻ là border (Figma vẽ đường kẻ cao 0), như Dialog.
- Mở bằng chuột thì Base UI đặt focus vào khung, Tab tới ô đầu tiên (không ép focus vào ô).
- Sửa kèm: lớp phủ Dialog, Alert dialog thiếu mờ 70% (nay bg-overlay/70 như Figma).
- Chưa làm: Drawer header showBack, showNumber, showButton, left-icon; type inline; Bottom sheet, Action sheet (mobile).
