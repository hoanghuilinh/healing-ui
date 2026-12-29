# Social button: bảng ánh xạ Figma, code

Đọc [Social button 1256:130788](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1256-130788) (size 2 × social 7 × theme 3 × state 4 × showSupportingText), [Social button group 18277:4675](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-4675) (size, style buttons, icons, theme; slot buttons) và Social icon 1457:244804 (platform, grayscale). shadcn không có.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 17/12/2026). Lúc kiểm kê để Blocks; thành component vì dùng lại ở mọi form đăng nhập và logo, màu hãng cần một nguồn (A1b). Figma CS-147. So ảnh Figma và code khớp.

## Đo từ Figma

- md: cao 40, đệm 10 12, khe 8, logo 16, Text sm Semibold. lg: cao 44, đệm 10 16, khe 10, logo 20. Chỉ logo: vuông 40, 44, đệm 12. Bo 8.
- Nút trắng (color, gray; brand của Google, GitHub): bg-primary, viền border-primary, shadow-xs-skeuomorphic; hover bg-primary_hover, chữ text-secondary_hover; focus focus-ring-shadow-xs-skeuomorphic; disabled mờ 50%, shadow-xs.
- brand nền hãng: Apple, Figma, X nền fg-black hover gray-800, chữ trắng; Facebook 0866FF hover 0654CC chữ trắng; Dribbble EA4C89 hover E62872 chữ 0D0C22. Viền gradient border-overlay 1 px; focus focus-ring.
- Logo: color là màu hãng; brand trên nền hãng dùng bản một màu trắng (Figma cũng màu cho Figma); gray dùng bản một màu fg-quaternary.
- Nhóm: buttons dọc khe 10 (md), 12 (lg), rộng 320; icons ngang khe 12, nút chia đều (Fill).

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| Social button | `SocialButton` | Base UI Button |
| `social` | `social` | x là platform x-twitter của Social icon |
| `theme` | `theme` | |
| `size` | `size` | |
| `showSupportingText` false | `iconOnly` | |
| accessibleLabel | children (chữ), `aria-label` | mặc định "Sign in with <hãng>" |
| `state` | CSS (hover, focus-visible, disabled) | |
| Social icon | `SocialLogo` | `variant` color, mono; dữ liệu trong social-logos.tsx |
| Social button group | `SocialButtonGroup` | role group, tên "Sign in options" |
| group `style` | `layout` | |
| group `size` | `size` | khe |
| group `theme` | `theme` ở từng nút | |

## Khác có lý do

- Logo GitHub, Apple, X bản màu là đen cố định trong Figma; code dùng fg-primary để vẫn thấy trong chế độ tối (cùng màu ở chế độ sáng).
- Bo góc (23/12/2026): token của nút (`--button-radius-md`, Figma `Button/radius-md`), nên mode ultra-rounded đổi được như Button.
