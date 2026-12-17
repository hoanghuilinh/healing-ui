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
| type inline | (không) | `DrawerPanel` | aside trong trang (khác vai trò ARIA với dialog); dùng chung header, body, footer. |
| size | (không) | `size` sm · md · lg | |
| breakpoint mobile | (không) | tự co `max-w-[calc(100vw-24px)]`, lề 16 dưới 768 px | |
| Drawer header | `SheetHeader` | `DrawerHeader` `divider`, `DrawerTitle` (h2), `DrawerDescription` | |
| Drawer header type left-icon | (không) | `DrawerHeader icon` (svg 24 hoặc `DrawerHeaderIcon` 48) | |
| showBack | (không) | `DrawerHeader onBack`, `backLabel` | |
| showNumber | (không) | `DrawerTitle badge` | |
| showButton | (không) | `DrawerHeader actions` | |
| showClose | `showCloseButton` | `showCloseButton`, `closeLabel` | Nút X đặt ở DrawerContent. |
| slot content | (không) | `DrawerBody` | Cuộn riêng. |
| Drawer footer stretch · basic | `SheetFooter` | `DrawerFooter layout` stretch · end | |
| Drawer footer checkbox · toggle · stepper · link-button · information | (không) | `DrawerFooterLeading` trong `DrawerFooter layout="end"` | |

## Khác (có lý do)

- Mở bằng chuột thì Base UI đặt focus vào khung, Tab tới ô đầu tiên (không ép focus vào ô).
- Sửa kèm: lớp phủ Dialog, Alert dialog thiếu mờ 70% (nay bg-overlay/70 như Figma).
- Chưa làm: Bottom sheet, Action sheet (mobile).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 4 hàng (header, header có showBack showNumber showButton, 7 kiểu footer, inline): https://claude.ai/artifact/YbYtoueJox37qBQMthGGyF

- Thêm: `DrawerHeader` icon, onBack, backLabel, actions; `DrawerHeaderIcon`; `DrawerTitle badge`; `DrawerFooterLeading`; `DrawerPanel` (type inline).
- Sửa: kẻ dưới header, kẻ trên footer vẽ phía trong: cao 68, 92, 80 như Figma (trước 69, 93, 81). Header chỉ có tiêu đề canh giữa, khe 12; có mô tả canh trên, khe 16 (như Figma).
- Sửa registry: drawer thiếu phụ thuộc @healing-icons/react, @healing/button-utility.
- Còn lại: Pagination dot group chưa có component (demo vẽ chấm bằng span); Bottom sheet, Action sheet (mobile) là set riêng.
