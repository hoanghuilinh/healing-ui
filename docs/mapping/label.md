# Label: bảng ánh xạ prop (A11 bước 1 đến 3)

Đọc base [.Label 17224:2793](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17224-2793) ngày 13/12/2026 (base, không publish; dùng trong Input, Select, Textarea, Checkbox, Toggle).

**Trạng thái: Aligned** (Linh duyệt trang so sánh 13/12/2026; code `registry/healing/ui/label.tsx`, docs `/docs/components/label`, test `tests/label.spec.ts`).

## API

```tsx
<Label htmlFor="email" required>Email</Label>
<Label htmlFor="company" subtext="(Optional)">Company</Label>
<Label htmlFor="key" badge={<Badge type="outline-pill" color="gray">Beta</Badge>}>API key</Label>
<Label htmlFor="x" surface="on-brand">Email</Label>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `Size` sm · md · lg | VARIANT | `size?:` sm (mặc định) · md · lg | Text sm, md, lg Medium; cao 20, 24, 28 |
| `Required` | BOOLEAN | `required?: boolean` | Dấu `*` aria-hidden; trường thật dùng `required` trên input. Không đi cùng `subtext` (TypeScript chặn) |
| `Subtext` + text | BOOLEAN + TEXT | `subtext?: ReactNode` | Chữ thường, `text-tertiary` |
| `Badge` | BOOLEAN + INSTANCE | `badge?: ReactNode` | Đặt sau nhãn và chữ phụ. Duyệt ghi "Badge là children cuối"; code làm prop để dấu `*` luôn sát chữ |
| `Help icon` | BOOLEAN | (không có) | Help icon và tooltip đặt ngoài label (FB-55), để trình đọc không gộp tên |
| `State` disabled | VARIANT | tự đổi qua control đứng trước (`peer-disabled`, `peer-data-disabled`) hoặc khung `data-disabled` | `text-disabled` |
| `Surface` on-brand | VARIANT | `surface?:` default · on-brand | `text-secondary-on-brand`, chữ phụ `text-tertiary-on-brand` |

## Giải phẫu

| Size | Chữ | Gap nhãn và chữ phụ, Badge | Gap chữ và `*` |
|---|---|---|---|
| sm | Text sm | spacing-xs (4) | spacing-xxs (2) |
| md | Text md | spacing-sm (6) | spacing-xxs |
| lg | Text lg | spacing-sm | spacing-xxs |

- `*`: `text-error-required`; trong khung `data-invalid` đổi sang `text-error-primary`.
- Nhãn của lựa chọn: Checkbox, Radio, Switch đứng trước Label đã có sẵn class `peer` nên nhãn tự đổi màu khi khoá (như shadcn); thẻ `input` của trình duyệt thì tự thêm class `peer`.

## Khác shadcn

shadcn Label bọc Radix Label, không có size, required, subtext. Healing dùng thẻ `label` gốc (Base UI không có Label riêng; Field.Label dùng khi có Field) và thêm các prop trên.

## Lên Stable (17/12/2026)

Trang so Figma và code 5 hàng (3 size; dấu *; chữ phụ; lỗi; khoá): https://claude.ai/artifact/83c1CeZquFk6SMNhprNGaH. Khớp. surface on-brand không so ảnh (khung so nền trắng); Help icon, Link đặt cạnh Label nên không so. Claude tự duyệt theo A13.
