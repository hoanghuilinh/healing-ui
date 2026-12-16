# Toggle: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Toggle 17010:8571](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-8571) (64 biến thể: `size` xs · sm · md · lg, `iconOnly`, `pressed`, `state` default · hover · focused · disabled; `showIconLeading`, `showIconTrailing`, `iconLeading`, `iconTrailing`, `icon`, `label`, `accessibleLabel`) ngày 16/12/2026.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code 3 hàng https://claude.ai/artifact/23J5KnBCe1PcMB8Xny7bpQ: khớp kích thước, màu mọi hàng; lệch nhỏ: hàng có chữ code hẹp hơn 2 px trên 8 nút do đo chữ); code `registry/healing/ui/toggle.tsx`, trang `/docs/components/toggle`.**

Nguồn: shadcn bản Base UI (`toggle.tsx`: `variant` default · outline, `size` default · sm · lg, data-pressed), docs Base UI Toggle (thẻ button, aria-pressed, `pressed`, `defaultPressed`, `onPressedChange`, `value` cho Toggle group, data-pressed, data-disabled).

## Số đo Figma

Giống Button tertiary từng số: xs cao 32 (padding 6 × 10, bo radius-md 8), sm 36 (8 × 12, 8), md 40 (10 × 14, radius-lg 10), lg 44 (10 × 16, radius-xl 12); khe 4 (lg 6); chữ Text sm Semibold (lg Text md), khung chữ padding 2. Chỉ icon: vuông 32, 36, 40, 44, padding padding-icon-*; icon 16 (xs), 20 (từ sm).
Tắt: nền trong suốt, hover bg-primary_hover, chữ text-tertiary (hover _hover), icon fg-quaternary. Bật: nền bg-active, hover bg-secondary_hover, chữ text-primary, icon fg-secondary. Focus: nền bg-primary (bật giữ bg-active), focus-ring. Khoá: mờ 50% cả tắt và bật.

| # | Mục | shadcn | Figma | Code (Claude tự duyệt theo A13) |
|---|---|---|---|---|
| 1 | Tên | Toggle | Toggle | Giữ Toggle (shadcn, Base UI). |
| 2 | Size | sm · default · lg | xs · sm · md · lg, mặc định xs | `size` xs · sm · md · lg như Button, mặc định xs như Figma. |
| 3 | variant | default · outline | một kiểu | Không có variant: Figma chỉ có kiểu tertiary. outline của shadcn chỉ là viền: chờ Figma nếu cần. |
| 4 | Chỉ icon | icon trong children + aria-label | iconOnly + icon + accessibleLabel | Prop `icon` + `accessibleLabel` (bắt buộc) như Icon button; TypeScript chặn dùng cùng children. |
| 5 | Tooltip | không có | không có | Chỉ icon thì tự có tooltip như Icon button (`tooltip` true · chuỗi · false). |
| 6 | Icon cạnh chữ | children | showIconLeading, showIconTrailing | `iconLeading`, `iconTrailing` như Button. |
| 7 | Màu bật | bg-muted | bg-active, text-primary, icon fg-secondary | Theo Figma. |
| 8 | Focus | ring | focused | Chỉ khi dùng phím (focus-visible), như Button. |
| 9 | Khoá | opacity 50 | opacity 50 | Như Button. |
| 10 | Hành vi | Base UI Toggle | | Base UI Toggle: aria-pressed, Space, Enter; `value` để dùng trong Toggle group. |
