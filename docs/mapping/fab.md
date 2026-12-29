# FAB: bảng ánh xạ Figma, code

Đọc [FAB 16516:718](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16516-718) (size 3 × kind 2 × extended × state 4 = 48 biến thể; property icon, label, accessibleLabel). shadcn không có; tham khảo M3 FAB.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Figma CS-148. So ảnh Figma và code khớp.

## Đo từ Figma

- sm: 40 × 40, bo Button/radius-xl (12), icon 24. md: 56, bo Button/radius-2xl (16), icon 24. lg: 96, bo FAB/radius (28; ultra-rounded 9999), icon 36.
- extended (có chữ): cao giữ nguyên; đệm ngang spacing-2xl, 3xl, 5xl (16, 20, 32); khe spacing-md, xl, 2xl (8, 12, 16); chữ Label Text sm, md Semibold, lg Display xs Semibold.
- brand: bg-brand-solid, hover bg-brand-solid_hover; viền gradient skeuomorphic 2 px; icon fg-on-brand-solid, chữ text-on-brand-solid.
- secondary: bg-brand-primary, hover bg-primary_hover; viền border-brand_subtle 1 px; icon fg-brand-primary, chữ text-brand-secondary.
- Bóng: shadow-lg cộng shadow-xs-skeuomorphic. focused: chỉ focus-ring-shadow-xs-skeuomorphic. disabled: mờ 50%.

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| FAB | `Fab` | Base UI Button |
| `icon` | `icon` | tự aria-hidden |
| `label` | `children` | |
| `extended` | có `children` | không cần prop riêng |
| `accessibleLabel` | `aria-label` | bắt buộc khi không có chữ |
| `size` | `size` | |
| `kind` | `kind` | |
| `state` | CSS (hover, focus-visible, disabled) | |

## Khác có lý do

- Bảng mapping lúc kiểm kê ghi gộp thành `hierarchy="fab"` của Icon button, Button. Code tách `Fab` vì cỡ (40, 56, 96), bo góc riêng (token FAB/radius), bóng lg và chữ Display xs không khớp thang size của Button; gộp thì Button phải có size chỉ dùng được với một hierarchy. Vẫn là role button (A1b: khác API nên tách).
- Vị trí nổi (fixed, góc) không nằm trong component: nơi dùng đặt bằng className, như M3.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Nút nổi `fixed` được vẽ lại ở mỗi tờ. Component không tự ẩn vì không biết mình có nổi hay không; mẫu trong docs có `print:hidden`.
