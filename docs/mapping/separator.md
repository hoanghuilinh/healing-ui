# Separator: bảng ánh xạ prop (A11 bước 1 đến 3), gộp Divider

Đọc set [Separator 19170:207](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19170-207) (8 biến thể, 36 chỗ dùng) và [Divider 1252:126874](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1252-126874) (19 biến thể, 25 chỗ dùng: Log in, Sign up, Modal example, Dialog, Drawer) ngày 13/12/2026.

**Trạng thái: Aligned** (Linh duyệt trang so sánh 14/12/2026, phương án A: một `Separator`, Divider là Separator có children; code `registry/healing/ui/separator.tsx`, docs `/docs/components/separator`, test `tests/separator.spec.ts`).

## API

```tsx
<Separator />                                  // role separator, ngang
<Separator orientation="vertical" decorative /> // role none, chỉ trang trí
<Separator tone="strong" />
<Separator>Or</Separator>                      // Divider type text
<Separator align="start"><h4>Billing</h4></Separator>
<Separator variant="band">Today</Separator>    // Divider background-fill
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| Separator `orientation` horizontal · vertical | VARIANT | `orientation?:` như Figma | Ngang `h-px w-full`, dọc `w-px self-stretch`; cỡ mẫu 320, 20 không thành code |
| Separator `tone` default · subtle · strong · brand | VARIANT | `tone?:` như Figma | Nền `border-secondary`, `border-tertiary`, `border-primary`, `border-brand` |
| (A11y: đường trang trí) | | `decorative?: boolean` | `role="none"`, `aria-hidden`; Base UI không có prop này |
| Divider `type` 7 giá trị | VARIANT | `children` | Chuỗi chữ: Text sm Medium `text-tertiary`; tiêu đề, Button, Icon button, Button group, Segmented control truyền vào |
| Divider `style` single-line | VARIANT | `variant="line"` (mặc định) | Hai đường hai bên, gap `spacing-md` (8) |
| Divider `style` background-fill | VARIANT | `variant="band"` | Nền `bg-secondary`, `radius-md`, đệm dọc `spacing-md` |
| Divider `type` solid-text-divider | VARIANT | `variant="band" align="start"` | Đệm `spacing-3xl` (20) và `spacing-sm` (6); vuông góc; chữ Text xs Medium viết hoa (sẵn trong component) |
| Divider `style` dual-line | VARIANT | (không có) | Ghép hai Separator quanh nội dung |
| Divider `label` | TEXT | `children` | |

## a11y

- Không children: Base UI Separator, `role="separator"`, `aria-orientation`.
- Có children: khung `div` thường (separator không được chứa nút có focus); hai đường `aria-hidden`; nội dung đọc, Tab bình thường.

## Lên Stable (17/12/2026)

Trang so Figma và code 2 hàng (ngang, dọc; 4 tone): https://claude.ai/artifact/UG3qAAGXw19dWeV1QJQCjr. Khớp từng pixel (màu và độ dày). Divider có chữ (children) không có set riêng trong Figma nên không so ảnh. Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

Divider (Separator có children) Stable, Claude tự duyệt theo A13. Trang so 8 hàng (heading, text, button, button-icon × single-line, background-fill; solid-text-divider): https://claude.ai/artifact/XTXEL3eTighH3CzB1VxaT5
- Sửa: band align="start" (solid-text-divider) sẵn đệm 20 và 6, vuông góc, chữ xs viết hoa; cao 28 như Figma (trước 32, phải tự thêm className).
- Không có: dual-line (ghép hai Separator).
