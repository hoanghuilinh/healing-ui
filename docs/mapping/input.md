# Input: bảng ánh xạ prop (A11 bước 1 đến 3)

Đọc set [Input 1090:57817](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1090-57817) ngày 14/12/2026 (360 biến thể, `type` 9 giá trị).

**Trạng thái: Aligned** (Linh duyệt trang so sánh 14/12/2026, 14 mục; code `registry/healing/ui/input.tsx`, docs `/docs/components/input`, test `tests/input.spec.ts`).

## API

```tsx
<Input id="email" type="email" placeholder="olivia@untitledui.com" />
<Input size="sm" />
<Input aria-invalid aria-describedby="email-error" />
<Input readOnly defaultValue="..." />
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `type` default | VARIANT | `Input` | Một thẻ `input` (Base UI Input, nối sẵn với Field của Base UI) |
| `type` 8 giá trị còn lại | VARIANT | Input group (sắp làm) | Icon, tiền tố, hậu tố, nút, mã vùng, tiền tệ |
| `size` xs · sm · md · lg | VARIANT | `size?:` như Figma, mặc định md | Cao 32, 36, 40, 44; chữ Text sm (xs, sm), Text md (md, lg) |
| `state` hover, focused | VARIANT | trạng thái thật (`:hover`, `:focus`) | Focus hiện cả khi bấm chuột |
| `state` disabled | VARIANT | `disabled` | Mờ 50%, `cursor-not-allowed` |
| `destructive` | BOOLEAN | `aria-invalid` hoặc Field cha `data-invalid` | Viền `border-error`, focus bóng `focus-ring-error`; không icon |
| (không có) | | `readOnly` | Nền `bg-secondary`, không bóng xs |
| `showLabel`, `showHint` | BOOLEAN | (không có) | Dùng Label; chữ gợi ý, lỗi là FieldDescription, FieldError |
| (thuộc tính size của thẻ input) | | `htmlSize?: number` | Prop `size` đã dùng cho cỡ Figma |

## Giải phẫu

| Size | Cao | Đệm ngang | Đệm dọc | Chữ |
|---|---|---|---|---|
| xs | 32 | spacing-md (8) | spacing-sm (6) | Text sm |
| sm | 36 | spacing-xl (12) | spacing-md (8) | Text sm |
| md | 40 | spacing-xl | spacing-md | Text md |
| lg | 44 | spacing-xl | spacing-lg (10) | Text md |

- Nền `bg-primary`, viền 1px `border-control` (inset-ring), `radius-md`, bóng `shadow-xs`. Hover viền `border-control-hover`; đang lỗi thì hover `border-error-hover` (16/12/2026, cùng Textarea).
- Focus: viền 2px `border-brand` và bóng `focus-ring-shadow-xs`. Placeholder `text-placeholder`, chữ `text-primary`.
- Không style ô chọn file (`file:`).

## Khác shadcn

shadcn Input là thẻ `input` cao 36, ring 3px mờ khi focus-visible. Healing dùng Base UI Input, thêm `size` theo Figma, viền 2px brand khi focus (cả chuột), nền riêng khi chỉ đọc.

## Lên Stable (17/12/2026)

Trang so Figma và code 7 hàng (4 size; có giá trị; hover; focus; lỗi; khoá; chỉ đọc), type default, tắt nhãn: https://claude.ai/artifact/Cd8AsHMMP61Y3TTMUoiq3s. Khớp. Hàng lỗi: Figma có icon circle-warning cuối ô, Input trơn không có (đã chốt ở bảng trên; icon lỗi ở Input group). Claude tự duyệt theo A13.
