# Field: bảng ánh xạ prop (A11 bước 1 đến 3)

Đọc set [Field 16465:7362](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-7362) (2 biến thể `invalid`, slot `control`, 2 chỗ dùng) và base [.Hint text 17185:2753](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17185-2753) (20 biến thể, 1.618 chỗ dùng) ngày 14/12/2026.

**Trạng thái: Aligned** (Linh duyệt trang so sánh Field và Input group 14/12/2026, 16 mục; code `registry/healing/ui/field.tsx`, docs `/docs/components/field`, test `tests/field.spec.ts`). Input group (mục 10 đến 16): [bảng riêng](input-group.md).

## API

```tsx
<Field invalid={!!error} size="md">
  <FieldLabel required>Email</FieldLabel>
  <Input type="email" required />
  <FieldDescription>Dùng để đăng nhập.</FieldDescription>
  <FieldError>{error}</FieldError>
</Field>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| Field `invalid` | VARIANT | `<Field invalid>` | Base UI Field.Root; `data-invalid`, `data-disabled` cho Label, Input đổi màu |
| Field slot `control` | SLOT | children | Input và control Base UI tự nối nhãn, gợi ý, lỗi |
| Field nested Label | INSTANCE | `FieldLabel` | Label của Healing qua Base UI Field.Label |
| Field `showHint` | BOOLEAN | có `FieldDescription` là hiện | |
| .Hint text `invalid=false` | VARIANT | `FieldDescription` | `text-tertiary`; `icon` hiện circle-info `fg-quaternary` |
| .Hint text `invalid=true` | VARIANT | `FieldError` | `text-error-primary`; icon circle-warning `fg-error-secondary` bật sẵn |
| .Hint text `size` sm · md · lg · xl | VARIANT | `size` trên Field (truyền xuống) hoặc từng phần | Text xs, sm, md, lg; cách icon 4 (sm), 6; icon 16 (sm, md) · 20 (lg, xl) |
| .Hint text `tone` warning · success | VARIANT | `FieldDescription tone` | Luôn có icon (TypeScript chặn tắt): triangle-warning, circle-check |
| .Hint text `surface` on-brand | VARIANT | `FieldDescription surface="on-brand"` | Chỉ với tone default |
| .Hint text `showIcon` | BOOLEAN | `icon` | FieldError mặc định true |
| (không có) | | `orientation` vertical · horizontal · responsive | Như shadcn |
| (không có) | | `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent` | Base UI Fieldset; FieldGroup gap 20 (`spacing-3xl`) |

## Hành vi

- Khung dọc, gap 6 (`spacing-sm`) theo Figma.
- FieldError hiện khi Field có `invalid`, khi ô không qua kiểm tra của trình duyệt hoặc `validate`, hoặc theo `match`.
- Field ngang, nhãn dài xuống dòng (22/12/2026): Checkbox, Radio, Switch canh theo chân chữ của dòng đầu (`items-baseline` và một ký tự vô hình trong ô), đúng như Figma canh trên và lùi 2 px. Nhãn một dòng không đổi. Ô và nhãn dùng cùng cỡ: `Checkbox size="md"` đi với `FieldLabel size="md"`.
- `FieldDescription aside` (thêm 14/12/2026 cho Input group mục 15): phần canh phải cùng hàng gợi ý, ví dụ bộ đếm ký tự (Figma Input `showCharacterCounter`). Nằm trong phần mô tả nên được đọc kèm; bộ đếm tự đặt `aria-live="polite"` khi gần chạm giới hạn.
- Khi FieldError đang hiện, FieldDescription được gỡ khỏi trang (dòng lỗi thay chỗ, như Figma). Không ẩn bằng CSS: aria-describedby vẫn đọc phần tử bị ẩn. `keepDescription` để giữ.

## Khác shadcn

shadcn Field là `div` tự viết, người dùng tự đặt id. Healing bọc Base UI Field, thêm tone, icon, size, on-brand cho gợi ý; không có FieldTitle (dùng Label) và FieldSeparator (dùng Separator có children).

## Lên Stable (17/12/2026)

Trang so Figma và code 2 hàng (không gợi ý, có gợi ý; mỗi hàng invalid false, true): https://claude.ai/artifact/HR9HdskNSuXWDPw1KWF5Nu. Khớp. Lệch đã biết: slot `control` trong Figma cao cố định 40 trong khi ô mẫu là Input xs (32), nên gợi ý bên Figma thấp hơn 8 px (code theo chiều cao thật của ô); icon lỗi trong ô chỉ có ở Input group. Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

.Hint text (FieldDescription, FieldError) Stable, Claude tự duyệt theo A13. Trang so 5 kiểu × 4 cỡ: https://claude.ai/artifact/3cWYLiDC8TGJQN1e2w89vr
- Sửa: icon cỡ lg, xl 20 như Figma (trước 16).
- Giữ: icon warning, success tô màu cùng tông chữ; Figma để xám (FB-84 đề xuất sửa Figma).

## Cú bấm không trượt khỏi nút (24/12/2026)

Claude tự duyệt theo A13. Kiểm tra lúc rời ô (`validationMode="onBlur"`): nhấn chuột vào nút Gửi là ô mất focus, dòng lỗi hiện ra trước lúc nhả chuột và đẩy nút xuống, trình duyệt không tính là đã bấm nút. Field giữ nguyên chiều cao (`data-held`) từ lúc nhấn tới lúc nhả chuột, chỉ khi cú bấm nằm ngoài trường đang focus. Nơi dùng không phải làm gì.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Field có cả gợi ý và lỗi: CSS ẩn gợi ý ngay trong HTML từ máy chủ. Trước đó hai dòng cùng hiện rồi một dòng biến mất.
