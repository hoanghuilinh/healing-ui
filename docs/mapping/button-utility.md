# Button utility: ánh xạ Figma, shadcn và code

Đọc [Button utility 8003:526508](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8003-526508) (`size` 4xs · 3xs · 2xs · xs, `hierarchy` secondary · tertiary · elevated, `state`; icon, accessibleLabel) ngày 17/12/2026. shadcn không có (Button size icon-xs, icon-sm). Claude tự duyệt theo A13.

## Đo từ Figma

- 4xs 20 (đệm 2), 3xs 24 (đệm 4), 2xs 28 (đệm 6), xs 32 (đệm 6, icon 20); icon 16 các cỡ còn lại. Bo 6 mọi cỡ.
- secondary: nền bg-primary, viền 1, bóng xs skeuomorphic; hover bg-primary_hover. tertiary: phẳng, hover bg-primary_hover. elevated: nền bg-primary, viền border-secondary, bóng md (hover lg).
- focused: focus-ring. disabled: mờ 50%. Tooltip lồng (đã expose) hiện chữ trùng accessibleLabel.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Button utility | Button size icon-* | `ButtonUtility` | Dựng trên IconButton. |
| size | size icon-xs, icon-sm | `size` 4xs · 3xs · 2xs · xs | Mặc định 2xs (Figma mặc định 4xs là cỡ nhỏ nhất trong Assets, thường dùng 2xs). |
| hierarchy | variant outline, ghost | `hierarchy` | |
| state | trạng thái trình duyệt | hover, focus-visible, `disabled` | |
| icon | children | `icon` | |
| accessibleLabel | sr-only | `accessibleLabel` (aria-label, chữ tooltip) | Bắt buộc. |
| Tooltip | (không) | `tooltip` | Mặc định bật. |

## Khác (có lý do)

- Tách khỏi Icon button (bảng mapping mục Trùng ghi "cần xem sâu"): thang cỡ 20, 24 dưới control, chỉ ba hierarchy, bo 6 cố định. Cùng vai trò button, nên dựng trên IconButton để chung màu, focus, tooltip.
- Mặc định size 2xs thay vì 4xs: Figma ghi "thường dùng 2xs"; 4xs dưới vùng bấm 24 px.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (3 hierarchy × 4 cỡ, hover, focused, disabled): https://claude.ai/artifact/BZ1jjucKPWbbm3Pk5SaAsZ
- Khớp từng pixel, không đổi code.
- Help icon (Figma 1054:13, icon 16 không khung): giữ ghép ButtonUtility 4xs tertiary + Popover có `openOnHover` (trước 26/12/2026 là Tooltip) để có vòng focus và vùng bấm 24.
