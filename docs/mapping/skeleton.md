# Skeleton: ánh xạ Figma, shadcn và code

Đọc [Skeleton 15674:50](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15674-50) (15 biến thể: `shape` line · circle · rectangle · square · pill, `size` sm · md · lg), [Skeleton text 18851:201](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18851-201) (20: `lines` 1 đến 4, `size` xs đến xl) và shadcn Skeleton bản Base UI ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Nền bg-tertiary. line 120 × 8, 200 × 12, 280 × 16 bo tròn; circle 24, 40, 56; square 24, 40, 56 bo 6, 10, 14 (theo Avatar rounded); pill 64 × 24, 96 × 40, 120 × 48 bo tròn; rectangle 120 × 80, 240 × 140, 360 × 200 bo radius-md.
- Skeleton text: rộng 320; dòng cao 16, 20, 24, 28, 30 (line-height Text xs đến xl), thanh cao 8, 10, 12, 14, 16 căn giữa dòng, bo tròn; nhiều dòng thì dòng cuối 60%.
- A11y Figma: trang trí aria-hidden; vùng chứa aria-busy=true; không nhấp nháy quá 3 lần mỗi giây; giảm chuyển động thì tắt hiệu ứng.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Skeleton | `Skeleton` (className) | `Skeleton` `shape`, `size` | Cỡ có sẵn; rộng ghi đè bằng className. |
| Skeleton text | (ghép tay) | `SkeletonText` `lines`, `size` | Phần con cùng file. |
| Skeleton pattern | (không) | (không) | Blocks, theo bảng mapping. |

## Khác (có lý do)

- square lg bo 14 px không có token radius (6, 10 là radius-sm, radius-lg): code ghi `rounded-[14px]` theo Figma.
- Thẻ là `span` (block) thay `div` như shadcn: đặt được trong đoạn văn, nút mà không sai HTML.
- Nhấp nháy dùng `animate-pulse` của Tailwind (2 giây một nhịp), chỉ khi `motion-safe`.

## Lên Stable (17/12/2026)

Trang so Figma và code: Skeleton 5 hàng https://claude.ai/artifact/Vv4aSYHkka23Sd6S4QqCyj, Skeleton text 4 hàng https://claude.ai/artifact/EDmHouhsLqu6U3VLkcE6HZ. Khớp từng px (sai khác màu tối đa 4/255), không đổi code. Trang so tắt nhấp nháy để ảnh đứng yên. Claude tự duyệt theo A13.

## Skeleton pattern (17/12/2026)

Skeleton pattern 15674:74 là Blocks (bảng mapping): trang Skeleton có mục Mẫu ghép sẵn đủ 5 type (card, profile, list-item, table-row, accordion-item), ghép từ Skeleton và SkeletonText cùng đệm, gap với component thật. Test đo cỡ khớp Figma từng type. Figma CS-127 dòng Code. Claude tự duyệt theo A13.
