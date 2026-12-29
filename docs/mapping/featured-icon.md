# Featured icon: ánh xạ Figma và code

Đọc [Featured icon 1102:5338](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-5338) ngày 16/12/2026: 510 biến thể, `size` xs · sm · md · lg · xl · 2xl, `color` 12, `type` soft · modern · solid · gradient · modern-neue · halo · outline · emoji; slot `icon`, `showGradientMask`, `showBackground`, text `emoji`. shadcn không có component tương ứng. Claude tự duyệt theo A13 (không trang so sánh riêng: không có bản shadcn để so).

## Đo từ Figma

- Khung tròn 24 · 32 · 40 · 48 · 56 · 80; icon bằng nửa khung (soft, solid, modern, modern-neue, outline).
- soft: nền utility-*-100, icon utility-*-600.
- solid: nền utility-*-600, icon utility-*-50, viền gradient trắng 12% → 0 dày 2 (như Button primary), shadow-xs-skeuomorphic.
- modern: nền bg-primary, viền border-primary 1, shadow-xs-skeuomorphic, icon utility-*-600.
- modern-neue: khung bg-primary_alt viền border-primary; đĩa trong nhỏ hơn 6 (xs) hoặc 8, viền ngoài border-secondary_alt mờ 10% (code bỏ, gần như không thấy), bốn lớp bóng đen cố định (10%, 10%, 3%, trong 10%).
- gradient: vòng nền utility-*-50 viền utility-*-200, mask toả tròn (đậm tới 72%, mép 35%); đĩa trong utility-*-600 18 · 24 · 28 · 32 · 36 · 52, icon 12 · 16 · 16 · 20 · 20 · 28.
- halo: nền gradient dọc utility-*-600 → 50 mờ 10%; đĩa bg-primary như gradient (2xl 56), effect style Featured icon/halo-* (bảy lớp, màu Shadow/4 4%).
- outline: vòng ngoài bằng khung, vòng trong 18 · 24 · 30 · 36 · 42 · 60, nét 2 utility-*-600, mờ 10% và 30%.
- Màu: gray → Neutral, brand → Brand, error → Red, warning → Yellow, success → Green, bảy màu phân loại theo tên.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| size (mặc định xs) | `size` (mặc định md) | Figma ghi thường dùng md; xs là do kéo từ Assets ra. |
| color | `color` | Giống. |
| type | `type` | Giống Badge (`type`). emoji không sang code (CLAUDE.md A3: không dùng emoji làm icon). |
| icon (slot) | `children` | Icon từ @healing-icons/react. |
| showGradientMask | `gradientMask` | Chỉ tác dụng ở gradient. |
| emoji, showBackground | (chưa) | Chờ Linh: CLAUDE.md A3 cấm emoji làm icon. |
| A11y: trang trí aria-hidden; có nghĩa thì aria-label | `accessibleLabel` (role img) | Mặc định aria-hidden. |

## Khác Figma (có lý do)

- halo: biến Shadow/4 (collection 1. Brand) chưa xuất sang token; code dùng màu icon 4% cho bảy lớp bóng.
- modern-neue: bóng đen cố định viết bằng color-mix trên --color-black (Figma không gắn biến).

## Lên Stable (16/12/2026)

Trang so Figma và code 9 hàng (7 type, 6 size của 5 type, 12 màu của 3 type): https://claude.ai/artifact/5W4EJgefw7gicSr6uvLreZ. Khớp; lệch nhỏ: bóng modern-neue cỡ lớn bên Figma đậm hơn một chút. Bỏ viền border-secondary_alt mờ 10% của đĩa modern-neue (code tô nhầm màu chữ). Claude tự duyệt theo A13.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.
